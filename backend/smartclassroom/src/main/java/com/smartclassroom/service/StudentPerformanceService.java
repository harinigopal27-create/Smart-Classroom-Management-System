
package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.StudentPerformance;
import com.smartclassroom.repository.StudentPerformanceRepository;

@Service
public class StudentPerformanceService {

    private final StudentPerformanceRepository performanceRepository;

    public StudentPerformanceService(
            StudentPerformanceRepository performanceRepository) {

        this.performanceRepository = performanceRepository;
    }

    // Get All Performance Records
    public List<StudentPerformance> getAllPerformance() {

        return performanceRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );
    }

    // Add Performance Record
    public StudentPerformance addPerformance(
            StudentPerformance performance) {

        performance.setId(null);

        return performanceRepository.save(performance);
    }

    // Get Performance By ID
    public StudentPerformance getPerformanceById(Long id) {

        return performanceRepository.findById(id).orElse(null);
    }

    // Update Performance
    public StudentPerformance updatePerformance(
            Long id,
            StudentPerformance performance) {

        StudentPerformance existing =
                performanceRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setStudentId(performance.getStudentId());
            existing.setStudentName(performance.getStudentName());
            existing.setRollNo(performance.getRollNo());
            existing.setDepartment(performance.getDepartment());
            existing.setAverageMarks(performance.getAverageMarks());
            existing.setAttendancePercentage(
                    performance.getAttendancePercentage()
            );
            existing.setGrade(performance.getGrade());
            existing.setPerformanceCategory(
                    performance.getPerformanceCategory()
            );

            return performanceRepository.save(existing);
        }

        return null;
    }

    // Delete Performance
    public void deletePerformance(Long id) {

        performanceRepository.deleteById(id);
    }

    // Search By Department
    public List<StudentPerformance> getByDepartment(
            String department) {

        return performanceRepository
                .findByDepartmentIgnoreCase(department);
    }

    // Search By Performance Category
    public List<StudentPerformance> getByCategory(
            String category) {

        return performanceRepository
                .findByPerformanceCategoryIgnoreCase(category);
    }

    // Search By Student ID
    public List<StudentPerformance> getByStudentId(
            Long studentId) {

        return performanceRepository.findByStudentId(studentId);
    }
}
