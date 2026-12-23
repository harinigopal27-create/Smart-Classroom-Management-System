
package com.smartclassroom.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.StudentPerformance;

public interface StudentPerformanceRepository
        extends JpaRepository<StudentPerformance, Long> {

    List<StudentPerformance> findByDepartmentIgnoreCase(String department);

    List<StudentPerformance> findByPerformanceCategoryIgnoreCase(String performanceCategory);

    List<StudentPerformance> findByStudentId(Long studentId);

}
