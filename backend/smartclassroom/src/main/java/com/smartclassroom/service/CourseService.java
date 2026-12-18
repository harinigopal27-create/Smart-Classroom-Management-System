package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Course;
import com.smartclassroom.repository.CourseRepository;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // ============================
    // Get All Courses (FIXED ORDER)
    // ============================

    public List<Course> getAllCourses() {

        return courseRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Course
    // ============================

    public Course addCourse(Course course) {

        return courseRepository.save(course);

    }

    // ============================
    // Get Course By ID
    // ============================

    public Course getCourseById(Long id) {

        return courseRepository.findById(id)
                .orElse(null);

    }

    // ============================
    // Update Course
    // ============================

    public Course updateCourse(Long id, Course course) {

        Course existingCourse = courseRepository
                .findById(id)
                .orElse(null);

        if (existingCourse != null) {

            existingCourse.setCourseCode(course.getCourseCode());
            existingCourse.setCourseName(course.getCourseName());
            existingCourse.setDepartment(course.getDepartment());
            existingCourse.setFaculty(course.getFaculty());
            existingCourse.setDuration(course.getDuration());
            existingCourse.setCredits(course.getCredits());

            return courseRepository.save(existingCourse);

        }

        return null;

    }

    // ============================
    // Delete Course
    // ============================

    public void deleteCourse(Long id) {

        courseRepository.deleteById(id);

    }

}