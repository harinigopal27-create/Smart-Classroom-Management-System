package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Notification;
import com.smartclassroom.repository.NotificationRepository;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    // ============================
    // Get All Notifications (FIXED ORDER)
    // ============================

    public List<Notification> getAllNotifications() {

        return notificationRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Notification
    // ============================

    public Notification addNotification(Notification notification) {
        return notificationRepository.save(notification);
    }

    // ============================
    // Get Notification By ID
    // ============================

    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Notification
    // ============================

    public Notification updateNotification(Long id, Notification notification) {

        Notification existing = notificationRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setTitle(notification.getTitle());
            existing.setMessage(notification.getMessage());
            existing.setDepartment(notification.getDepartment());
            existing.setNotificationDate(notification.getNotificationDate());
            existing.setPriority(notification.getPriority());

            return notificationRepository.save(existing);
        }

        return null;
    }

    // ============================
    // Delete Notification
    // ============================

    public void deleteNotification(Long id) {
        notificationRepository.deleteById(id);
    }

}