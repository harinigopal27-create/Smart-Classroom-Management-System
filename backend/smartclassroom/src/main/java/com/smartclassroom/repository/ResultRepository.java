package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Result;

public interface ResultRepository extends JpaRepository<Result, Long> {

}