package com.smartclassroom.controller;


import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Student;
import com.smartclassroom.service.StudentService;



@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {



    private final StudentService studentService;



    public StudentController(StudentService studentService){

        this.studentService = studentService;

    }






    // GET ALL STUDENTS

    @GetMapping
    public List<Student> getAllStudents(){

        return studentService.getAllStudents();

    }








    // ADD STUDENT

    @PostMapping
    public Student addStudent(
            @RequestBody Student student){

        return studentService.addStudent(student);

    }









    // GET STUDENT BY ID

    @GetMapping("/{id}")
    public Student getStudentById(
            @PathVariable Long id){

        return studentService.getStudentById(id);

    }









    // UPDATE STUDENT

    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable Long id,
            @RequestBody Student student){


        return studentService.updateStudent(id, student);

    }









    // DELETE STUDENT

    @DeleteMapping("/{id}")
    public String deleteStudent(
            @PathVariable Long id){


        studentService.deleteStudent(id);


        return "Student deleted successfully";

    }



}