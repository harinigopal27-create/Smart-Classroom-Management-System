package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Student;
import com.smartclassroom.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {

        this.studentRepository = studentRepository;

    }

    // ============================
    // Get All Students
    // ============================

    public List<Student> getAllStudents() {

        return studentRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Student
    // ============================

    public Student addStudent(Student student) {

        return studentRepository.save(student);

    }

    // ============================
    // Get Student By ID
    // ============================

    public Student getStudentById(Long id) {

        return studentRepository.findById(id)
                .orElse(null);

    }

    // ============================
    // Update Student
    // ============================

    public Student updateStudent(Long id, Student student) {

        Student existingStudent = studentRepository
                .findById(id)
                .orElse(null);

        if (existingStudent != null) {

            existingStudent.setName(student.getName());

            existingStudent.setRollNo(student.getRollNo());

            existingStudent.setAge(student.getAge());

            existingStudent.setYear(student.getYear());

            existingStudent.setDepartment(student.getDepartment());

            existingStudent.setPhone(student.getPhone());

            existingStudent.setEmail(student.getEmail());

            return studentRepository.save(existingStudent);

        }

        return null;

    }

    // ============================
    // Delete Student
    // ============================

    public void deleteStudent(Long id) {

        studentRepository.deleteById(id);

    }

}