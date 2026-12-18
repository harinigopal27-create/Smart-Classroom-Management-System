package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Attendance;
import com.smartclassroom.repository.AttendanceRepository;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }

    // ============================
    // Get All Attendance (FIXED ORDER)
    // ============================

    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Attendance
    // ============================

    public Attendance addAttendance(Attendance attendance) {

        return attendanceRepository.save(attendance);

    }

    // ============================
    // Get Attendance By ID
    // ============================

    public Attendance getAttendanceById(Long id) {

        return attendanceRepository.findById(id)
                .orElse(null);

    }

    // ============================
    // Update Attendance
    // ============================

    public Attendance updateAttendance(Long id, Attendance attendance) {

        Attendance existingAttendance =
                attendanceRepository.findById(id).orElse(null);

        if (existingAttendance != null) {

            existingAttendance.setStudentName(attendance.getStudentName());
            existingAttendance.setRollNo(attendance.getRollNo());
            existingAttendance.setDepartment(attendance.getDepartment());
            existingAttendance.setAttendanceDate(attendance.getAttendanceDate());
            existingAttendance.setStatus(attendance.getStatus());

            return attendanceRepository.save(existingAttendance);

        }

        return null;

    }

    // ============================
    // Delete Attendance
    // ============================

    public void deleteAttendance(Long id) {

        attendanceRepository.deleteById(id);

    }

}