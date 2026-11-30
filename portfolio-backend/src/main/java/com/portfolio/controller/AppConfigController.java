package com.portfolio.controller;

import com.portfolio.repository.AppConfigRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/config")
@RequiredArgsConstructor
public class AppConfigController {

    private static final String SESSION_TIMEOUT_KEY = "session_timeout_minutes";
    private static final int DEFAULT_SESSION_TIMEOUT_MINUTES = 2;

    private final AppConfigRepository appConfigRepository;

    @GetMapping("/session-timeout")
    public ResponseEntity<?> getSessionTimeout() {
        int timeoutMinutes = appConfigRepository.findByConfigKey(SESSION_TIMEOUT_KEY)
            .map(cfg -> {
                try {
                    return Integer.parseInt(cfg.getConfigValue());
                } catch (NumberFormatException e) {
                    return DEFAULT_SESSION_TIMEOUT_MINUTES;
                }
            })
            .orElse(DEFAULT_SESSION_TIMEOUT_MINUTES);

        return ResponseEntity.ok(Map.of(
            "key", SESSION_TIMEOUT_KEY,
            "timeoutMinutes", timeoutMinutes,
            "timeoutMilliseconds", (long) timeoutMinutes * 60 * 1000
        ));
    }

    @PutMapping("/session-timeout")
    public ResponseEntity<?> updateSessionTimeout(@RequestBody Map<String, Object> body) {
        Object val = body.get("timeoutMinutes");
        if (val == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "timeoutMinutes is required"));
        }
        int minutes;
        try {
            minutes = Integer.parseInt(val.toString());
            if (minutes < 1) {
                return ResponseEntity.badRequest().body(Map.of("message", "Timeout must be at least 1 minute"));
            }
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body(Map.of("message", "timeoutMinutes must be a valid integer"));
        }

        var config = appConfigRepository.findByConfigKey(SESSION_TIMEOUT_KEY).orElseGet(() -> {
            var c = new com.portfolio.entity.AppConfig();
            c.setConfigKey(SESSION_TIMEOUT_KEY);
            c.setDescription("Admin dashboard session timeout in minutes.");
            return c;
        });
        config.setConfigValue(String.valueOf(minutes));
        appConfigRepository.save(config);

        return ResponseEntity.ok(Map.of(
            "message", "Session timeout updated to " + minutes + " minute(s)",
            "timeoutMinutes", minutes
        ));
    }
}
