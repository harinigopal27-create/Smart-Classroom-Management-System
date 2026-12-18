package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Classroom;
import com.smartclassroom.repository.ClassroomRepository;

@Service
public class ClassroomService {

    private final ClassroomRepository classroomRepository;

    public ClassroomService(ClassroomRepository classroomRepository) {
        this.classroomRepository = classroomRepository;
    }

    // ============================
    // Get All Classrooms (FIXED ORDER)
    // ============================

    public List<Classroom> getAllClassrooms() {

        return classroomRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Classroom
    // ============================

    public Classroom addClassroom(Classroom classroom) {
        return classroomRepository.save(classroom);
    }

    // ============================
    // Get Classroom By ID
    // ============================

    public Classroom getClassroomById(Long id) {
        return classroomRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Classroom
    // ============================

    public Classroom updateClassroom(Long id, Classroom classroom) {

        Classroom existing = classroomRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setRoomNo(classroom.getRoomNo());
            existing.setBlock(classroom.getBlock());
            existing.setFloor(classroom.getFloor());
            existing.setDepartment(classroom.getDepartment());
            existing.setCapacity(classroom.getCapacity());
            existing.setType(classroom.getType());
            existing.setStatus(classroom.getStatus());

            return classroomRepository.save(existing);
        }

        return null;
    }

    // ============================
    // Delete Classroom
    // ============================

    public void deleteClassroom(Long id) {
        classroomRepository.deleteById(id);
    }

}