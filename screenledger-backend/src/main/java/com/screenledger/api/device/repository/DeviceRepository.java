package com.screenledger.api.device.repository;

import com.screenledger.api.device.entity.Device;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeviceRepository extends JpaRepository<Device, UUID> {

    List<Device> findAllByOwnerIdOrderByCreatedAtDesc(UUID ownerId);

    Optional<Device> findByIdAndOwnerId(UUID deviceId, UUID ownerId);

    long countByOwnerId(UUID ownerId);
}

