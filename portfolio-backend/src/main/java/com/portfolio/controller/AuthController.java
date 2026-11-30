package com.portfolio.controller;

import com.portfolio.dto.AdminAccountUpdateRequest;
import com.portfolio.dto.EmailLoginRequest;
import com.portfolio.dto.OtpSendRequest;
import com.portfolio.dto.OtpVerifyRequest;
import com.portfolio.dto.SignupRequest;
import com.portfolio.entity.AdminLoginAudit;
import com.portfolio.entity.AdminOtp;
import com.portfolio.entity.AdminUser;
import com.portfolio.entity.City;
import com.portfolio.repository.AdminLoginAuditRepository;
import com.portfolio.repository.AdminOtpRepository;
import com.portfolio.repository.AdminUserRepository;
import com.portfolio.repository.CityRepository;
import com.portfolio.repository.CountryRepository;
import com.portfolio.repository.StateRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private static final int OTP_EXPIRY_MINUTES = 5;
    private static final int AUDIT_MOBILE_MAX_LENGTH = 15;

    private final AdminUserRepository adminUserRepository;
    private final AdminOtpRepository adminOtpRepository;
    private final AdminLoginAuditRepository adminLoginAuditRepository;
    private final StateRepository stateRepository;
    private final CityRepository cityRepository;
    private final CountryRepository countryRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@Valid @RequestBody SignupRequest req) {
        if (!req.getPassword().equals(req.getConfirmPassword())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Passwords do not match"));
        }
        if (adminUserRepository.existsByEmail(req.getEmail().toLowerCase().trim())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "Email already registered"));
        }
        if (adminUserRepository.existsByMobileNo(req.getMobileNo().trim())) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "Mobile number already registered"));
        }
        var state = stateRepository.findById(req.getStateId()).orElse(null);
        if (state == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid state"));
        }
        if (!state.getCountryId().equals(req.getCountryId())) {
            return ResponseEntity.badRequest().body(Map.of("message", "State does not belong to selected country"));
        }
        City city = cityRepository.findById(req.getCityId()).orElse(null);
        if (city == null || !city.getStateId().equals(req.getStateId())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid city"));
        }
        AdminUser user = new AdminUser();
        user.setName(req.getName().trim());
        user.setEmail(req.getEmail().toLowerCase().trim());
        user.setMobileNo(req.getMobileNo().trim());
        user.setPasswordHash(passwordEncoder.encode(req.getPassword()));
        user.setCountryId(req.getCountryId());
        user.setStateId(req.getStateId());
        user.setCityId(req.getCityId());
        user.setIsActive(true);
        AdminUser saved = adminUserRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Account created. Please login.", "user", userMap(saved)));
    }

    @PostMapping("/login/email")
    public ResponseEntity<?> loginEmail(@Valid @RequestBody EmailLoginRequest req, HttpServletRequest http) {
        String email = req.getEmail().toLowerCase().trim();
        String ip = ip(http);
        return adminUserRepository.findByEmailAndIsActiveTrue(email)
            .map(user -> {
                if (!passwordEncoder.matches(req.getPassword(), user.getPasswordHash())) {
                    audit(user.getMobileNo(), false, "Invalid password", ip);
                    return badCreds();
                }
                user.setLastLoginAt(LocalDateTime.now());
                adminUserRepository.save(user);
                audit(user.getMobileNo(), true, "Email login successful", ip);
                return ResponseEntity.ok(Map.of("message", "Login successful", "user", userMap(user)));
            })
            .orElseGet(() -> { audit(email, false, "Email not found", ip); return badCreds(); });
    }

    @PostMapping("/login/otp/send")
    public ResponseEntity<?> sendOtp(@Valid @RequestBody OtpSendRequest req) {
        String mobile = req.getMobileNo().trim();
        if (!adminUserRepository.existsByMobileNo(mobile)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "Mobile number not registered"));
        }
        adminOtpRepository.markAllUsedForMobile(mobile);
        String otp = generateOtp();
        AdminOtp record = new AdminOtp();
        record.setMobileNo(mobile);
        record.setOtp(otp);
        record.setExpiresAt(LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES));
        record.setIsUsed(false);
        adminOtpRepository.save(record);
        log.info("OTP for {}: {}", mobile, otp);
        Map<String, Object> res = new HashMap<>();
        res.put("message", "OTP sent. Valid for " + OTP_EXPIRY_MINUTES + " minutes.");
        res.put("devOtp", otp);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/login/otp/verify")
    public ResponseEntity<?> verifyOtp(@Valid @RequestBody OtpVerifyRequest req, HttpServletRequest http) {
        String mobile = req.getMobileNo().trim();
        String ip = ip(http);
        AdminOtp record = adminOtpRepository
            .findTopByMobileNoAndIsUsedFalseOrderByCreatedAtDesc(mobile).orElse(null);
        if (record == null || !record.getOtp().equals(req.getOtp())) {
            audit(mobile, false, "Invalid OTP", ip);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "Invalid OTP"));
        }
        if (record.getExpiresAt().isBefore(LocalDateTime.now())) {
            audit(mobile, false, "OTP expired", ip);
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("message", "OTP expired. Request a new one."));
        }
        record.setIsUsed(true);
        adminOtpRepository.save(record);
        return adminUserRepository.findByMobileNoAndIsActiveTrue(mobile)
            .map(user -> {
                user.setLastLoginAt(LocalDateTime.now());
                adminUserRepository.save(user);
                audit(mobile, true, "OTP login successful", ip);
                return ResponseEntity.ok(Map.of("message", "Login successful", "user", userMap(user)));
            })
            .orElseGet(this::badCreds);
    }

    @GetMapping("/admin/{id}")
    public ResponseEntity<?> getAdminUser(@PathVariable Long id) {
        return adminUserRepository.findById(id)
            .<ResponseEntity<?>>map(user -> ResponseEntity.ok(Map.of("user", userMap(user))))
            .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "User not found")));
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<?> updateAdminUser(@PathVariable Long id, @Valid @RequestBody AdminAccountUpdateRequest req) {
        AdminUser user = adminUserRepository.findById(id).orElse(null);
        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "User not found"));
        }

        String normalizedEmail = req.getEmail().toLowerCase().trim();
        String normalizedMobile = req.getMobileNo().trim();
        if (adminUserRepository.existsByEmailAndIdNot(normalizedEmail, id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "Email already registered"));
        }
        if (adminUserRepository.existsByMobileNoAndIdNot(normalizedMobile, id)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("message", "Mobile number already registered"));
        }

        var state = stateRepository.findById(req.getStateId()).orElse(null);
        if (state == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid state"));
        }
        if (!state.getCountryId().equals(req.getCountryId())) {
            return ResponseEntity.badRequest().body(Map.of("message", "State does not belong to selected country"));
        }
        City city = cityRepository.findById(req.getCityId()).orElse(null);
        if (city == null || !city.getStateId().equals(req.getStateId())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid city"));
        }

        user.setName(req.getName().trim());
        user.setEmail(normalizedEmail);
        user.setMobileNo(normalizedMobile);
        user.setCountryId(req.getCountryId());
        user.setStateId(req.getStateId());
        user.setCityId(req.getCityId());

        AdminUser saved = adminUserRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Account updated successfully", "user", userMap(saved)));
    }

    private Map<String, Object> userMap(AdminUser u) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", u.getId()); m.put("name", u.getName()); m.put("email", u.getEmail());
        m.put("mobileNo", u.getMobileNo()); m.put("countryId", u.getCountryId());
        m.put("stateId", u.getStateId()); m.put("cityId", u.getCityId()); m.put("lastLoginAt", u.getLastLoginAt());
        m.put("countryName", locationName(u.getCountryId(), countryRepository::findById, c -> c.getName()));
        m.put("stateName", locationName(u.getStateId(), stateRepository::findById, s -> s.getName()));
        m.put("cityName", locationName(u.getCityId(), cityRepository::findById, c -> c.getName()));
        return m;
    }

    private <T> String locationName(Long id, Function<Long, java.util.Optional<T>> finder, Function<T, String> extractor) {
        if (id == null) return null;
        return finder.apply(id).map(extractor).orElse(null);
    }

    private ResponseEntity<Map<String, Object>> badCreds() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
            .body(Map.<String, Object>of("message", "Invalid credentials"));
    }

    private void audit(String id, boolean ok, String msg, String ip) {
        AdminLoginAudit a = new AdminLoginAudit();
        a.setMobileNo(normalizeAuditMobile(id));
        a.setSuccess(ok);
        a.setMessage(msg);
        a.setIpAddress(ip);
        adminLoginAuditRepository.save(a);
    }

    private String normalizeAuditMobile(String identifier) {
        if (identifier == null || identifier.isBlank()) {
            return "UNKNOWN";
        }
        String normalized = identifier.trim();
        if (normalized.length() <= AUDIT_MOBILE_MAX_LENGTH) {
            return normalized;
        }
        log.warn("Audit identifier exceeds {} chars. Truncating value before persisting.", AUDIT_MOBILE_MAX_LENGTH);
        return normalized.substring(0, AUDIT_MOBILE_MAX_LENGTH);
    }

    private String ip(HttpServletRequest r) {
        String f = r.getHeader("X-Forwarded-For");
        return (f != null && !f.isBlank()) ? f.split(",")[0].trim() : r.getRemoteAddr();
    }

    private String generateOtp() {
        return String.valueOf(100000 + new SecureRandom().nextInt(900000));
    }
}