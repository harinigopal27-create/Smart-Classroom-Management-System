package com.smartclassroom.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.smartclassroom.model.Course;



public interface CourseRepository extends JpaRepository<Course, Long> {


}