package com.portfolio.controller;

import com.portfolio.entity.Profile;
import com.portfolio.repository.ProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
public class ProfileController {

    private static final Path RESUME_UPLOAD_DIR = Paths.get("uploads", "resumes");
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(".pdf", ".doc", ".docx");

    private final ProfileRepository profileRepository;

    @GetMapping
    public ResponseEntity<List<Profile>> getAll() {
        return ResponseEntity.ok(profileRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Profile> getById(@PathVariable Long id) {
        return profileRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Profile> create(@RequestBody Profile profile) {
        return ResponseEntity.ok(profileRepository.save(profile));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Profile> update(@PathVariable Long id, @RequestBody Profile profile) {
        return profileRepository.findById(id)
            .map(existing -> {
                profile.setId(id);
                return ResponseEntity.ok(profileRepository.save(profile));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping(value = "/{id}/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadResume(@PathVariable Long id, @RequestParam("file") MultipartFile file) throws IOException {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Resume file is required"));
        }

        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename() == null ? "" : file.getOriginalFilename());
        String extension = getFileExtension(originalFilename);
        if (!ALLOWED_EXTENSIONS.contains(extension.toLowerCase())) {
            return ResponseEntity.badRequest().body(Map.of("message", "Only PDF, DOC and DOCX files are allowed"));
        }

        return profileRepository.findById(id)
            .map(profile -> {
                try {
                    Files.createDirectories(RESUME_UPLOAD_DIR);
                    deleteExistingResumeFile(profile.getResumeUrl());

                    String fileName = id + "-" + System.currentTimeMillis() + extension;
                    Path filePath = RESUME_UPLOAD_DIR.resolve(fileName).normalize();
                    Files.copy(file.getInputStream(), filePath);

                    String resumeUrl = ServletUriComponentsBuilder.fromCurrentContextPath()
                        .path("/uploads/resumes/")
                        .path(fileName)
                        .toUriString();

                    profile.setResumeUrl(resumeUrl);
                    return ResponseEntity.ok(profileRepository.save(profile));
                } catch (IOException e) {
                    return ResponseEntity.internalServerError().body(Map.of("message", "Failed to upload resume"));
                }
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return profileRepository.findById(id)
            .map(profile -> {
                try {
                    deleteExistingResumeFile(profile.getResumeUrl());
                } catch (IOException e) {
                    return ResponseEntity.internalServerError().<Void>build();
                }
                profileRepository.deleteById(id);
                return ResponseEntity.ok().<Void>build();
            })
            .orElse(ResponseEntity.notFound().build());
    }

    private String getFileExtension(String fileName) {
        int dotIndex = fileName.lastIndexOf('.');
        if (dotIndex < 0) {
            return "";
        }
        return fileName.substring(dotIndex);
    }

    private void deleteExistingResumeFile(String resumeUrl) throws IOException {
        if (!StringUtils.hasText(resumeUrl)) {
            return;
        }
        String marker = "/uploads/resumes/";
        int markerIndex = resumeUrl.indexOf(marker);
        if (markerIndex < 0) {
            return;
        }
        String fileName = resumeUrl.substring(markerIndex + marker.length());
        if (fileName.contains("/") || fileName.contains("\\")) {
            return;
        }
        Files.deleteIfExists(RESUME_UPLOAD_DIR.resolve(fileName));
    }
}
