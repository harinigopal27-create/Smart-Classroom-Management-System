package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Exam;
import com.smartclassroom.repository.ExamRepository;

@Service
public class ExamService {

    private final ExamRepository examRepository;

    public ExamService(ExamRepository examRepository) {
        this.examRepository = examRepository;
    }

    // ============================
    // Get All Exams (FIXED ORDER)
    // ============================

    public List<Exam> getAllExams() {

        return examRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Exam
    // ============================

    public Exam addExam(Exam exam) {
        return examRepository.save(exam);
    }

    // ============================
    // Get Exam By ID
    // ============================

    public Exam getExamById(Long id) {
        return examRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Exam
    // ============================

    public Exam updateExam(Long id, Exam exam) {

        Exam existingExam = examRepository.findById(id).orElse(null);

        if (existingExam != null) {

            existingExam.setExamName(exam.getExamName());
            existingExam.setCourse(exam.getCourse());
            existingExam.setExamDate(exam.getExamDate());
            existingExam.setExamTime(exam.getExamTime());
            existingExam.setRoom(exam.getRoom());
            existingExam.setTotalMarks(exam.getTotalMarks());

            return examRepository.save(existingExam);
        }

        return null;
    }

    // ============================
    // Delete Exam
    // ============================

    public void deleteExam(Long id) {
        examRepository.deleteById(id);
    }
}