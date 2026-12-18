package com.smartclassroom.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.smartclassroom.model.Student;



public interface StudentRepository extends JpaRepository<Student, Long> {


}