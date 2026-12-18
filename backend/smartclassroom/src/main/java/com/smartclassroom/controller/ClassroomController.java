package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Classroom;
import com.smartclassroom.service.ClassroomService;

@RestController
@RequestMapping("/api/classrooms")
@CrossOrigin(origins = "*")
public class ClassroomController {

    private final ClassroomService classroomService;

    public ClassroomController(ClassroomService classroomService) {
        this.classroomService = classroomService;
    }

    @GetMapping
    public List<Classroom> getAllClassrooms() {
        return classroomService.getAllClassrooms();
    }

    @PostMapping
    public Classroom addClassroom(@RequestBody Classroom classroom) {
        return classroomService.addClassroom(classroom);
    }

    @GetMapping("/{id}")
    public Classroom getClassroom(@PathVariable Long id) {
        return classroomService.getClassroomById(id);
    }

    @PutMapping("/{id}")
    public Classroom updateClassroom(
            @PathVariable Long id,
            @RequestBody Classroom classroom) {

        return classroomService.updateClassroom(id, classroom);
    }

    @DeleteMapping("/{id}")
    public String deleteClassroom(@PathVariable Long id) {

        classroomService.deleteClassroom(id);

        return "Classroom deleted successfully";
    }
}