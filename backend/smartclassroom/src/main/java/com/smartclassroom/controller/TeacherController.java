package com.smartclassroom.controller;


import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Teacher;
import com.smartclassroom.service.TeacherService;



@RestController
@RequestMapping("/api/teachers")
@CrossOrigin(origins = "*")
public class TeacherController {



    private final TeacherService teacherService;



    public TeacherController(TeacherService teacherService){

        this.teacherService = teacherService;

    }








    // GET ALL TEACHERS

    @GetMapping
    public List<Teacher> getAllTeachers(){

        return teacherService.getAllTeachers();

    }








    // ADD TEACHER

    @PostMapping
    public Teacher addTeacher(
            @RequestBody Teacher teacher){

        return teacherService.addTeacher(teacher);

    }








    // GET TEACHER BY ID

    @GetMapping("/{id}")
    public Teacher getTeacherById(
            @PathVariable Long id){

        return teacherService.getTeacherById(id);

    }








    // UPDATE TEACHER

    @PutMapping("/{id}")
    public Teacher updateTeacher(
            @PathVariable Long id,
            @RequestBody Teacher teacher){


        return teacherService.updateTeacher(id, teacher);

    }








    // DELETE TEACHER

    @DeleteMapping("/{id}")
    public String deleteTeacher(
            @PathVariable Long id){


        teacherService.deleteTeacher(id);


        return "Teacher deleted successfully";

    }



}