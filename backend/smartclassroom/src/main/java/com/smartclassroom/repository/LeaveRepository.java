package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Leave;

public interface LeaveRepository extends JpaRepository<Leave, Long> {

}
