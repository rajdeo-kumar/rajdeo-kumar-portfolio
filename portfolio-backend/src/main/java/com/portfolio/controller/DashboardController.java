package com.portfolio.controller;

import com.portfolio.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final ProfileRepository profileRepository;
    private final SkillRepository skillRepository;
    private final ProjectRepository projectRepository;
    private final ExperienceRepository experienceRepository;
    private final EducationRepository educationRepository;
    private final CertificationRepository certificationRepository;
    private final ContactMessageRepository contactMessageRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = Map.of(
            "totalSkills", skillRepository.count(),
            "totalProjects", projectRepository.count(),
            "totalExperiences", experienceRepository.count(),
            "totalEducation", educationRepository.count(),
            "totalCertifications", certificationRepository.count(),
            "totalMessages", contactMessageRepository.count(),
            "unreadMessages", contactMessageRepository.countByIsReadFalse(),
            "featuredProjects", projectRepository.findByFeaturedTrueOrderBySortOrderAsc().size()
        );
        return ResponseEntity.ok(stats);
    }
}
