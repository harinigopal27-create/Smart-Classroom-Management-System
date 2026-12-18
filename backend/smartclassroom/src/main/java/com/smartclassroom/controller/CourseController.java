package com.smartclassroom.controller;


import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Course;
import com.smartclassroom.service.CourseService;



@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {



    private final CourseService courseService;



    public CourseController(CourseService courseService){

        this.courseService = courseService;

    }






    // GET ALL COURSES

    @GetMapping
    public List<Course> getAllCourses(){

        return courseService.getAllCourses();

    }








    // ADD COURSE

    @PostMapping
    public Course addCourse(
            @RequestBody Course course){


        return courseService.addCourse(course);

    }








    // GET COURSE BY ID

    @GetMapping("/{id}")
    public Course getCourseById(
            @PathVariable Long id){


        return courseService.getCourseById(id);

    }








    // UPDATE COURSE

    @PutMapping("/{id}")
    public Course updateCourse(
            @PathVariable Long id,
            @RequestBody Course course){


        return courseService.updateCourse(id, course);

    }








    // DELETE COURSE

    @DeleteMapping("/{id}")
    public String deleteCourse(
            @PathVariable Long id){


        courseService.deleteCourse(id);


        return "Course deleted successfully";

    }


}