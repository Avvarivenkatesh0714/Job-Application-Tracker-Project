package com.jobaplicationtrack.model;

import java.time.LocalDate;

import jakarta.persistence.*;

@Entity
@Table(name = "company")
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String companyName;

    private String role;

    private LocalDate appliedDate;

    @Enumerated(EnumType.STRING) // store enum as text instead of ordinal
    private ApplicationStatus status;

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public LocalDate getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDate appliedDate) { this.appliedDate = appliedDate; }

    public ApplicationStatus getStatus() { return status; }
    public void setStatus(ApplicationStatus status) { this.status = status; }

    public Company() {}

    public Company(Long id, String companyName, String role, LocalDate appliedDate, ApplicationStatus status) {
        this.id = id;
        this.companyName = companyName;
        this.role = role;
        this.appliedDate = appliedDate;
        this.status = status;
    }
}
