package com.smartclassroom.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.smartclassroom.model.Exam;
import com.smartclassroom.service.ExamService;

@RestController
@RequestMapping("/api/exams")
@CrossOrigin(origins = "*")
public class ExamController {

    private final ExamService examService;

    public ExamController(ExamService examService) {
        this.examService = examService;
    }

    // GET ALL EXAMS

    @GetMapping
    public List<Exam> getAllExams() {
        return examService.getAllExams();
    }

    // ADD EXAM

    @PostMapping
    public Exam addExam(@RequestBody Exam exam) {
        return examService.addExam(exam);
    }

    // GET EXAM BY ID

    @GetMapping("/{id}")
    public Exam getExamById(@PathVariable Long id) {
        return examService.getExamById(id);
    }

    // UPDATE EXAM

    @PutMapping("/{id}")
    public Exam updateExam(
            @PathVariable Long id,
            @RequestBody Exam exam) {

        return examService.updateExam(id, exam);
    }

    // DELETE EXAM

    @DeleteMapping("/{id}")
    public String deleteExam(@PathVariable Long id) {

        examService.deleteExam(id);

        return "Exam deleted successfully";
    }

}
