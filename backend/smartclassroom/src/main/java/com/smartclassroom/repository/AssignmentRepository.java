package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Assignment;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

}