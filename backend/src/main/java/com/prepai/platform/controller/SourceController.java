package com.prepai.platform.controller;

import com.prepai.platform.entity.Source;
import com.prepai.platform.repository.SourceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/sources")
public class SourceController {

    private final SourceRepository sourceRepository;

    public SourceController(SourceRepository sourceRepository) {
        this.sourceRepository = sourceRepository;
    }

    @GetMapping
    public ResponseEntity<List<Source>> getAllSources(@RequestParam(required = false) String subjectId) {
        List<Source> sources = sourceRepository.findAll().stream()
                .filter(s -> s.matchesSubject(subjectId))
                .sorted(Comparator.comparing(Source::getId))
                .collect(Collectors.toList());
        return ResponseEntity.ok(sources);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Source> getSourceById(@PathVariable String id) {
        return sourceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
