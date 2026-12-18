package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Timetable;

public interface TimetableRepository extends JpaRepository<Timetable, Long> {

}