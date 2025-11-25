package com.jobaplicationtrack.Controller;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.jobaplicationtrack.Service.JobService;
import com.jobaplicationtrack.model.Company;

@CrossOrigin(origins = "http://localhost:5173")  // Allow React frontend
@RestController
public class JobController {

    private final JobService service;

    public JobController(JobService service) {
        this.service = service;
    }

    // Create a new company
    @PostMapping("/addcompany")
    public ResponseEntity<Company> addCompany(@Validated @RequestBody Company company) {
        Company savedCompany = service.saveCompany(company);
        return new ResponseEntity<>(savedCompany, HttpStatus.CREATED);
    }
    
    @GetMapping("/getAllCompanies")
    public ResponseEntity<?> getAllCompanies(){
        return new ResponseEntity<>(service.getAllCompanies(), HttpStatus.ACCEPTED);
    }
    
    @PutMapping("/updatecompany/{id}")
    public ResponseEntity<Company> updateCompany(@PathVariable Long id, @RequestBody Company company){
        Company c = service.updateCompany(id, company);
        return new ResponseEntity<>(c, HttpStatus.CREATED);
    }
    
    @DeleteMapping("/deletecompany/{id}")
    public void deleteCompany(@PathVariable Long id){
         service.deleteCompany(id);
    }
    
    @GetMapping("/getcompanybyid/{id}")
    public Optional<Company> getCompany(@PathVariable Long id) {
        return service.getCompanyById(id);
    }
}
