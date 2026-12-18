package com.smartclassroom.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.smartclassroom.model.Leave;
import com.smartclassroom.repository.LeaveRepository;

@Service
public class LeaveService {

    private final LeaveRepository leaveRepository;

    public LeaveService(LeaveRepository leaveRepository) {
        this.leaveRepository = leaveRepository;
    }

    // ============================
    // Get All Leaves (FIXED ORDER)
    // ============================

    public List<Leave> getAllLeaves() {

        return leaveRepository.findAll(
                Sort.by(Sort.Direction.ASC, "id")
        );

    }

    // ============================
    // Add Leave
    // ============================

    public Leave addLeave(Leave leave) {
        return leaveRepository.save(leave);
    }

    // ============================
    // Get Leave By ID
    // ============================

    public Leave getLeaveById(Long id) {
        return leaveRepository.findById(id).orElse(null);
    }

    // ============================
    // Update Leave
    // ============================

    public Leave updateLeave(Long id, Leave leave) {

        Leave existing = leaveRepository.findById(id).orElse(null);

        if (existing != null) {

            existing.setName(leave.getName());
            existing.setDepartment(leave.getDepartment());
            existing.setLeaveType(leave.getLeaveType());
            existing.setFromDate(leave.getFromDate());
            existing.setToDate(leave.getToDate());
            existing.setReason(leave.getReason());
            existing.setStatus(leave.getStatus());

            return leaveRepository.save(existing);
        }

        return null;
    }

    // ============================
    // Delete Leave
    // ============================

    public void deleteLeave(Long id) {
        leaveRepository.deleteById(id);
    }

}
