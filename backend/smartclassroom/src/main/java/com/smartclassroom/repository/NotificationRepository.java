package com.smartclassroom.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.smartclassroom.model.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

}