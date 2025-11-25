package com.jobaplicationtrack.JobRepository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jobaplicationtrack.model.Company;

public interface JobRepo extends JpaRepository<Company, Long> {
      
}
