
package com.smartclassroom.repository;

import com.smartclassroom.model.MaintenanceRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MaintenanceRepository
        extends JpaRepository<MaintenanceRequest, Long> {
}
