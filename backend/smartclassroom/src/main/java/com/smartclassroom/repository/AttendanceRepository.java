package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Attendance;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

}