package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Teacher;
import com.smartclassroom.repository.TeacherRepository;

@Service
public class TeacherService {

    private final TeacherRepository teacherRepository;

    public TeacherService(TeacherRepository teacherRepository) {
        this.teacherRepository = teacherRepository;
    }

    // ============================
    // Get All Teachers
    // ============================

    public List<Teacher> getAllTeachers() {

        return teacherRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Teacher
    // ============================

    public Teacher addTeacher(Teacher teacher) {

        List<Teacher> teachers = teacherRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

        long nextId = 1;

        for (Teacher t : teachers) {

            if (!t.getId().equals(nextId)) {
                break;
            }

            nextId++;

        }

        teacher.setId(nextId);

        return teacherRepository.save(teacher);

    }

    // ============================
    // Get Teacher By ID
    // ============================

    public Teacher getTeacherById(Long id) {

        return teacherRepository.findById(id)
                .orElse(null);

    }

    // ============================
    // Update Teacher
    // ============================

    public Teacher updateTeacher(Long id, Teacher teacher) {

        Teacher existingTeacher = teacherRepository
                .findById(id)
                .orElse(null);

        if (existingTeacher != null) {

            existingTeacher.setName(teacher.getName());
            existingTeacher.setAge(teacher.getAge());
            existingTeacher.setPhone(teacher.getPhone());
            existingTeacher.setEmail(teacher.getEmail());
            existingTeacher.setSubject(teacher.getSubject());
            existingTeacher.setDepartment(teacher.getDepartment()); // Fixed
            existingTeacher.setQualification(teacher.getQualification());
            existingTeacher.setExperience(teacher.getExperience());

            return teacherRepository.save(existingTeacher);

        }

        return null;

    }

    // ============================
    // Delete Teacher
    // ============================

    public void deleteTeacher(Long id) {

        teacherRepository.deleteById(id);

    }

}