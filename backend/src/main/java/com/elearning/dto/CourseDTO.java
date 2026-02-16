package com.elearning.dto;

import lombok.Data;

@Data
public class CourseDTO {
    private String title;
    private String description;
    private Double price;
    private String imageUrl;
    private String category;
}
