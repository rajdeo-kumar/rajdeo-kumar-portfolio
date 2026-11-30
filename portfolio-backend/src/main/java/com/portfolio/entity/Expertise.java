package com.portfolio.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "expertise")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Expertise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "experience_years", nullable = false)
    private String experienceYears;

    @Column(name = "highlights", columnDefinition = "TEXT", nullable = false)
    private String highlights;

    @Column(name = "sort_order")
    private Integer sortOrder = 0;
}

