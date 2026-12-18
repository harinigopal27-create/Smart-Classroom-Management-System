package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Assignment;
import com.smartclassroom.repository.AssignmentRepository;

@Service
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;

    public AssignmentService(AssignmentRepository assignmentRepository) {
        this.assignmentRepository = assignmentRepository;
    }

    // ============================
    // Get All Assignments (FIXED ORDER)
    // ============================

    public List<Assignment> getAllAssignments() {

        return assignmentRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Assignment
    // ============================

    public Assignment addAssignment(Assignment assignment) {

        return assignmentRepository.save(assignment);

    }

    // ============================
    // Get Assignment By ID
    // ============================

    public Assignment getAssignmentById(Long id) {

        return assignmentRepository.findById(id)
                .orElse(null);

    }

    // ============================
    // Update Assignment
    // ============================

    public Assignment updateAssignment(Long id, Assignment assignment) {

        Assignment existingAssignment =
                assignmentRepository.findById(id).orElse(null);

        if (existingAssignment != null) {

            existingAssignment.setStudentName(assignment.getStudentName());
            existingAssignment.setDepartment(assignment.getDepartment());

            existingAssignment.setAssignment1(assignment.getAssignment1());
            existingAssignment.setStatus1(assignment.getStatus1());

            existingAssignment.setAssignment2(assignment.getAssignment2());
            existingAssignment.setStatus2(assignment.getStatus2());

            existingAssignment.setAssignment3(assignment.getAssignment3());
            existingAssignment.setStatus3(assignment.getStatus3());

            return assignmentRepository.save(existingAssignment);

        }

        return null;

    }

    // ============================
    // Delete Assignment
    // ============================

    public void deleteAssignment(Long id) {

        assignmentRepository.deleteById(id);

    }

}