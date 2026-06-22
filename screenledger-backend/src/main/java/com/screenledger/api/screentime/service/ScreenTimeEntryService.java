package com.screenledger.api.screentime.service;

import com.screenledger.api.common.exception.DuplicateResourceException;
import com.screenledger.api.common.exception.ResourceNotFoundException;
import com.screenledger.api.device.entity.Device;
import com.screenledger.api.device.service.DeviceService;
import com.screenledger.api.screentime.dto.CreateScreenTimeEntryRequest;
import com.screenledger.api.screentime.dto.DailyScreenTimeHistoryResponse;
import com.screenledger.api.screentime.dto.ScreenTimeEntryResponse;
import com.screenledger.api.screentime.dto.UpdateScreenTimeEntryRequest;
import com.screenledger.api.screentime.entity.ScreenTimeEntry;
import com.screenledger.api.screentime.mapper.ScreenTimeEntryMapper;
import com.screenledger.api.screentime.repository.ScreenTimeEntryRepository;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ScreenTimeEntryService {

    private final ScreenTimeEntryRepository screenTimeEntryRepository;
    private final ScreenTimeEntryMapper screenTimeEntryMapper;
    private final DeviceService deviceService;

    public ScreenTimeEntryService(
            ScreenTimeEntryRepository screenTimeEntryRepository,
            ScreenTimeEntryMapper screenTimeEntryMapper,
            DeviceService deviceService
    ) {
        this.screenTimeEntryRepository = screenTimeEntryRepository;
        this.screenTimeEntryMapper = screenTimeEntryMapper;
        this.deviceService = deviceService;
    }

    @Transactional(readOnly = true)
    public List<ScreenTimeEntryResponse> getCurrentUserEntries(UUID userId) {
        return screenTimeEntryRepository.findAllByDeviceOwnerIdOrderByEntryDateDescCreatedAtDesc(userId)
                .stream()
                .map(screenTimeEntryMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DailyScreenTimeHistoryResponse> getCurrentUserEntryHistory(UUID userId) {
        List<ScreenTimeEntryResponse> responses = getCurrentUserEntries(userId);
        Map<LocalDate, List<ScreenTimeEntryResponse>> entriesByDate = new LinkedHashMap<>();

        for (ScreenTimeEntryResponse response : responses) {
            entriesByDate.computeIfAbsent(response.date(), ignored -> new java.util.ArrayList<>())
                    .add(response);
        }

        return entriesByDate.entrySet()
                .stream()
                .map(entry -> screenTimeEntryMapper.toDailyHistory(entry.getKey(), entry.getValue()))
                .toList();
    }

    @Transactional
    public ScreenTimeEntryResponse createCurrentUserEntry(UUID userId, CreateScreenTimeEntryRequest request) {
        LocalDate resolvedDate = request.date() != null ? request.date() : LocalDate.now();
        Device device = deviceService.getCurrentUserDeviceEntity(userId, request.deviceId());

        ensureUniqueEntry(device.getId(), resolvedDate, null);

        ScreenTimeEntry entry = new ScreenTimeEntry();
        entry.setDevice(device);
        applyEntryChanges(entry, resolvedDate, request.hours(), request.minutes());

        return screenTimeEntryMapper.toResponse(screenTimeEntryRepository.save(entry));
    }

    @Transactional
    public ScreenTimeEntryResponse updateCurrentUserEntry(
            UUID userId,
            UUID entryId,
            UpdateScreenTimeEntryRequest request
    ) {
        ScreenTimeEntry entry = getCurrentUserEntryEntity(userId, entryId);
        Device device = deviceService.getCurrentUserDeviceEntity(userId, request.deviceId());
        LocalDate resolvedDate = request.date() != null ? request.date() : entry.getEntryDate();

        ensureUniqueEntry(device.getId(), resolvedDate, entry.getId());

        entry.setDevice(device);
        applyEntryChanges(entry, resolvedDate, request.hours(), request.minutes());

        return screenTimeEntryMapper.toResponse(screenTimeEntryRepository.save(entry));
    }

    @Transactional
    public void deleteCurrentUserEntry(UUID userId, UUID entryId) {
        ScreenTimeEntry entry = getCurrentUserEntryEntity(userId, entryId);
        screenTimeEntryRepository.delete(entry);
    }

    @Transactional(readOnly = true)
    public ScreenTimeEntry getCurrentUserEntryEntity(UUID userId, UUID entryId) {
        return screenTimeEntryRepository.findByIdAndDeviceOwnerId(entryId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Screen time entry not found"));
    }

    private void ensureUniqueEntry(UUID deviceId, LocalDate date, UUID existingEntryId) {
        boolean duplicateExists = existingEntryId == null
                ? screenTimeEntryRepository.existsByDeviceIdAndEntryDate(deviceId, date)
                : screenTimeEntryRepository.existsByDeviceIdAndEntryDateAndIdNot(deviceId, date, existingEntryId);

        if (duplicateExists) {
            throw new DuplicateResourceException(
                    "A screen time entry already exists for this device on " + date
            );
        }
    }

    private void applyEntryChanges(ScreenTimeEntry entry, LocalDate date, int hours, int minutes) {
        int totalMinutes = (hours * 60) + minutes;

        if (totalMinutes <= 0) {
            throw new IllegalArgumentException("Screen time must be greater than zero");
        }

        entry.setEntryDate(date);
        entry.setTotalMinutes(totalMinutes);
    }
}

