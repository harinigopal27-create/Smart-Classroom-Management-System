package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Result;
import com.smartclassroom.repository.ResultRepository;

@Service
public class ResultService {

    private final ResultRepository resultRepository;

    public ResultService(ResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    // ============================
    // Get All Results (FIXED ORDER)
    // ============================

    public List<Result> getAllResults() {

        return resultRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Result
    // ============================

    public Result addResult(Result result) {

        calculateGrade(result);

        return resultRepository.save(result);
    }

    // ============================
    // Get Result By ID
    // ============================

    public Result getResultById(Long id) {
        return resultRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Result
    // ============================

    public Result updateResult(Long id, Result result) {

        Result existing = resultRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setStudentName(result.getStudentName());
            existing.setDepartment(result.getDepartment());
            existing.setCourse(result.getCourse());
            existing.setExamName(result.getExamName());
            existing.setMarks(result.getMarks());

            calculateGrade(existing);

            return resultRepository.save(existing);
        }

        return null;
    }

    // ============================
    // Delete Result
    // ============================

    public void deleteResult(Long id) {
        resultRepository.deleteById(id);
    }

    // ============================
    // Auto Grade Calculation
    // ============================

    private void calculateGrade(Result result) {

        int marks = result.getMarks();

        if (marks >= 90) {

            result.setGrade("A+");
            result.setStatus("Pass");

        } else if (marks >= 80) {

            result.setGrade("A");
            result.setStatus("Pass");

        } else if (marks >= 70) {

            result.setGrade("B");
            result.setStatus("Pass");

        } else if (marks >= 60) {

            result.setGrade("C");
            result.setStatus("Pass");

        } else if (marks >= 50) {

            result.setGrade("D");
            result.setStatus("Pass");

        } else {

            result.setGrade("F");
            result.setStatus("Fail");

        }
    }

}