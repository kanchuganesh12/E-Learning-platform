package com.elearning.service;

import com.elearning.model.Lesson;
import com.elearning.model.Progress;
import com.elearning.model.User;
import com.elearning.repository.LessonRepository;
import com.elearning.repository.ProgressRepository;
import com.elearning.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProgressService {

    @Autowired
    private ProgressRepository progressRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private LessonRepository lessonRepository;

    public Progress markLessonComplete(String username, Long lessonId) {
        if (progressRepository.existsByUserUsernameAndLessonId(username, lessonId)) {
            return progressRepository.findByUserUsernameAndLessonId(username, lessonId).get();
        }

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() -> new RuntimeException("Lesson not found"));

        Progress progress = new Progress();
        progress.setUser(user);
        progress.setLesson(lesson);
        progress.setCompletedAt(LocalDateTime.now());

        return progressRepository.save(progress);
    }

    public List<Long> getCompletedLessonIds(String username, Long courseId) {
        return progressRepository.findByUserUsernameAndLessonCourseId(username, courseId)
                .stream()
                .map(p -> p.getLesson().getId())
                .collect(Collectors.toList());
    }
}
