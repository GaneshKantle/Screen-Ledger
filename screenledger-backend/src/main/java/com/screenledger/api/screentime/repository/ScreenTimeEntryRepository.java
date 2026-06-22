package com.screenledger.api.screentime.repository;

import com.screenledger.api.screentime.entity.ScreenTimeEntry;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ScreenTimeEntryRepository extends JpaRepository<ScreenTimeEntry, UUID> {

    List<ScreenTimeEntry> findAllByDeviceOwnerIdOrderByEntryDateDescCreatedAtDesc(UUID ownerId);

    Optional<ScreenTimeEntry> findByIdAndDeviceOwnerId(UUID entryId, UUID ownerId);

    boolean existsByDeviceIdAndEntryDate(UUID deviceId, LocalDate entryDate);

    boolean existsByDeviceIdAndEntryDateAndIdNot(UUID deviceId, LocalDate entryDate, UUID entryId);
}

