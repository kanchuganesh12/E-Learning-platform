package com.elearning.dto;

import lombok.Data;

@Data
public class LessonDTO {
    private String title;
    private String content;
    private String videoUrl;
    private Integer orderIndex;
    private Long courseId;
}
