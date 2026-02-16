package com.elearning.controller;

import com.elearning.model.Progress;
import com.elearning.service.ProgressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/progress")
public class ProgressController {

    @Autowired
    private ProgressService progressService;

    @PostMapping("/{lessonId}/complete")
    public ResponseEntity<?> markComplete(@PathVariable Long lessonId, Authentication authentication) {
        progressService.markLessonComplete(authentication.getName(), lessonId);
        java.util.Map<String, String> response = new java.util.HashMap<>();
        response.put("status", "success");
        response.put("message", "Lesson marked as complete");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Long>> getCourseProgress(@PathVariable Long courseId, Authentication authentication) {
        return ResponseEntity.ok(progressService.getCompletedLessonIds(authentication.getName(), courseId));
    }
}
