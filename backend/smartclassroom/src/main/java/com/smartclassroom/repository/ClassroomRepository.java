package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Classroom;

public interface ClassroomRepository extends JpaRepository<Classroom, Long> {

}
