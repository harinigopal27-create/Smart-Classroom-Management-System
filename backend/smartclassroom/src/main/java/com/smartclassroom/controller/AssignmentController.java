package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Assignment;
import com.smartclassroom.service.AssignmentService;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "*")
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    // GET ALL ASSIGNMENTS

    @GetMapping
    public List<Assignment> getAllAssignments() {
        return assignmentService.getAllAssignments();
    }

    // ADD ASSIGNMENT

    @PostMapping
    public Assignment addAssignment(@RequestBody Assignment assignment) {
        return assignmentService.addAssignment(assignment);
    }

    // GET ASSIGNMENT BY ID

    @GetMapping("/{id}")
    public Assignment getAssignmentById(@PathVariable Long id) {
        return assignmentService.getAssignmentById(id);
    }

    // UPDATE ASSIGNMENT

    @PutMapping("/{id}")
    public Assignment updateAssignment(
            @PathVariable Long id,
            @RequestBody Assignment assignment) {

        return assignmentService.updateAssignment(id, assignment);
    }

    // DELETE ASSIGNMENT

    @DeleteMapping("/{id}")
    public String deleteAssignment(@PathVariable Long id) {

        assignmentService.deleteAssignment(id);

        return "Assignment deleted successfully";
    }
}
