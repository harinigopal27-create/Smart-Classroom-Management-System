
package com.smartclassroom.controller;

import com.smartclassroom.model.MaintenanceRequest;
import com.smartclassroom.service.MaintenanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/maintenance")
@CrossOrigin(origins = "*")
public class MaintenanceController {

    private final MaintenanceService service;

    public MaintenanceController(MaintenanceService service) {
        this.service = service;
    }

    @GetMapping
    public List<MaintenanceRequest> getAllRequests() {
        return service.getAllRequests();
    }

    @PostMapping
    public MaintenanceRequest addRequest(
            @RequestBody MaintenanceRequest request) {
        return service.addRequest(request);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MaintenanceRequest> getRequestById(
            @PathVariable Long id) {
        return service.getRequestById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<MaintenanceRequest> updateRequest(
            @PathVariable Long id,
            @RequestBody MaintenanceRequest request) {
        return service.updateRequest(id, request)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRequest(
            @PathVariable Long id) {
        return service.deleteRequest(id)
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}
