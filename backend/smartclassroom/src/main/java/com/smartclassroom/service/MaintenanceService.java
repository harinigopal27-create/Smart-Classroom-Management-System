
package com.smartclassroom.service;

import com.smartclassroom.model.MaintenanceRequest;
import com.smartclassroom.repository.MaintenanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MaintenanceService {

    private final MaintenanceRepository repository;

    public MaintenanceService(MaintenanceRepository repository) {
        this.repository = repository;
    }

    public List<MaintenanceRequest> getAllRequests() {
        return repository.findAll();
    }

    public MaintenanceRequest addRequest(MaintenanceRequest request) {
        return repository.save(request);
    }

    public Optional<MaintenanceRequest> getRequestById(Long id) {
        return repository.findById(id);
    }

    public Optional<MaintenanceRequest> updateRequest(
            Long id, MaintenanceRequest updatedRequest) {

        return repository.findById(id).map(request -> {
            request.setRequesterName(updatedRequest.getRequesterName());
            request.setRole(updatedRequest.getRole());
            request.setDepartment(updatedRequest.getDepartment());
            request.setClassroom(updatedRequest.getClassroom());
            request.setIssueType(updatedRequest.getIssueType());
            request.setDescription(updatedRequest.getDescription());
            request.setStatus(updatedRequest.getStatus());

            return repository.save(request);
        });
    }

    public boolean deleteRequest(Long id) {
        if (!repository.existsById(id)) {
            return false;
        }

        repository.deleteById(id);
        return true;
    }
}
