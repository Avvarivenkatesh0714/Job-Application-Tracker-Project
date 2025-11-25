package com.jobaplicationtrack.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.jobaplicationtrack.JobRepository.JobRepo;
import com.jobaplicationtrack.model.Company;

@Service
public class JobService {

    private final JobRepo repo;

    public JobService(JobRepo repo) {
        this.repo = repo;
    }

    // Create or Save
    public Company saveCompany(Company company) {
        return repo.save(company);
    }

    // Read All
    public List<Company> getAllCompanies() {
        return repo.findAll();
    }

    // Read by ID
    public Optional<Company> getCompanyById(Long id) {
        return repo.findById(id);
    }

    // Update
    public Company updateCompany(Long id, Company companyDetails) {
        return repo.findById(id).map(company -> {
            company.setCompanyName(companyDetails.getCompanyName());
            company.setRole(companyDetails.getRole());
            company.setAppliedDate(companyDetails.getAppliedDate());
            company.setStatus(companyDetails.getStatus());
            return repo.save(company);
        }).orElseThrow(() -> new RuntimeException("Company not found with id " + id));
    }

    // Delete
    public void deleteCompany(Long id) {
        repo.deleteById(id);
    }
}
