package com.portfolio.controller;

import com.portfolio.entity.Expertise;
import com.portfolio.repository.ExpertiseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expertise")
@RequiredArgsConstructor
public class ExpertiseController {

    private final ExpertiseRepository expertiseRepository;

    @GetMapping
    public ResponseEntity<List<Expertise>> getAll() {
        return ResponseEntity.ok(expertiseRepository.findAllByOrderBySortOrderAscIdAsc());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expertise> getById(@PathVariable Long id) {
        return expertiseRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Expertise> create(@RequestBody Expertise expertise) {
        return ResponseEntity.ok(expertiseRepository.save(expertise));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expertise> update(@PathVariable Long id, @RequestBody Expertise expertise) {
        return expertiseRepository.findById(id)
            .map(existing -> {
                expertise.setId(id);
                return ResponseEntity.ok(expertiseRepository.save(expertise));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (expertiseRepository.existsById(id)) {
            expertiseRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}

