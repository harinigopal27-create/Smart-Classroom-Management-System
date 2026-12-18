package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Exam;

public interface ExamRepository extends JpaRepository<Exam, Long> {

}