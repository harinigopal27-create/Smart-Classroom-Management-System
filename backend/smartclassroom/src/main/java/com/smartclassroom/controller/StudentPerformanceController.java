
package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.StudentPerformance;
import com.smartclassroom.service.StudentPerformanceService;

@RestController
@RequestMapping("/api/performance")
@CrossOrigin(origins = "*")
public class StudentPerformanceController {

    private final StudentPerformanceService performanceService;

    public StudentPerformanceController(
            StudentPerformanceService performanceService) {

        this.performanceService = performanceService;
    }

    // Get All Performance Records
    @GetMapping
    public List<StudentPerformance> getAllPerformance() {

        return performanceService.getAllPerformance();
    }

    // Add Performance
    @PostMapping
    public StudentPerformance addPerformance(
            @RequestBody StudentPerformance performance) {

        return performanceService.addPerformance(performance);
    }

    // Get Performance By ID
    @GetMapping("/{id}")
    public StudentPerformance getPerformance(
            @PathVariable Long id) {

        return performanceService.getPerformanceById(id);
    }

    // Update Performance
    @PutMapping("/{id}")
    public StudentPerformance updatePerformance(
            @PathVariable Long id,
            @RequestBody StudentPerformance performance) {

        return performanceService.updatePerformance(id, performance);
    }

    // Delete Performance
    @DeleteMapping("/{id}")
    public String deletePerformance(@PathVariable Long id) {

        performanceService.deletePerformance(id);

        return "Student Performance Deleted Successfully";
    }

    // Filter By Department
    @GetMapping("/department/{department}")
    public List<StudentPerformance> getByDepartment(
            @PathVariable String department) {

        return performanceService.getByDepartment(department);
    }

    // Filter By Performance Category
    @GetMapping("/category/{category}")
    public List<StudentPerformance> getByCategory(
            @PathVariable String category) {

        return performanceService.getByCategory(category);
    }

    // Search By Student ID
    @GetMapping("/student/{studentId}")
    public List<StudentPerformance> getByStudentId(
            @PathVariable Long studentId) {

        return performanceService.getByStudentId(studentId);
    }
}
