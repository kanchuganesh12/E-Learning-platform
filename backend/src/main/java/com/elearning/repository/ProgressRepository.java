package com.elearning.repository;

import com.elearning.model.Progress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProgressRepository extends JpaRepository<Progress, Long> {
    List<Progress> findByUserUsernameAndLessonCourseId(String username, Long courseId);

    Optional<Progress> findByUserUsernameAndLessonId(String username, Long lessonId);

    boolean existsByUserUsernameAndLessonId(String username, Long lessonId);
}
