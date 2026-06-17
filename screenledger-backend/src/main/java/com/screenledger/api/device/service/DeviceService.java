package com.screenledger.api.device.service;

import com.screenledger.api.common.exception.ResourceNotFoundException;
import com.screenledger.api.device.dto.CreateDeviceRequest;
import com.screenledger.api.device.dto.DeviceResponse;
import com.screenledger.api.device.dto.UpdateDeviceRequest;
import com.screenledger.api.device.entity.Device;
import com.screenledger.api.device.mapper.DeviceMapper;
import com.screenledger.api.device.repository.DeviceRepository;
import com.screenledger.api.user.entity.User;
import com.screenledger.api.user.service.UserService;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DeviceService {

    private final DeviceRepository deviceRepository;
    private final DeviceMapper deviceMapper;
    private final UserService userService;

    public DeviceService(
            DeviceRepository deviceRepository,
            DeviceMapper deviceMapper,
            UserService userService
    ) {
        this.deviceRepository = deviceRepository;
        this.deviceMapper = deviceMapper;
        this.userService = userService;
    }

    @Transactional(readOnly = true)
    public List<DeviceResponse> getCurrentUserDevices(UUID userId) {
        return deviceRepository.findAllByOwnerIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(deviceMapper::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public long getCurrentUserDeviceCount(UUID userId) {
        return deviceRepository.countByOwnerId(userId);
    }

    @Transactional
    public DeviceResponse createCurrentUserDevice(UUID userId, CreateDeviceRequest request) {
        User owner = userService.getUserEntity(userId);

        Device device = new Device();
        device.setOwner(owner);
        applyDeviceChanges(device, request.deviceName(), request.deviceType());

        return deviceMapper.toResponse(deviceRepository.save(device));
    }

    @Transactional
    public DeviceResponse updateCurrentUserDevice(UUID userId, UUID deviceId, UpdateDeviceRequest request) {
        Device device = getCurrentUserDeviceEntity(userId, deviceId);
        applyDeviceChanges(device, request.deviceName(), request.deviceType());
        return deviceMapper.toResponse(deviceRepository.save(device));
    }

    @Transactional
    public void deleteCurrentUserDevice(UUID userId, UUID deviceId) {
        Device device = getCurrentUserDeviceEntity(userId, deviceId);
        deviceRepository.delete(device);
    }

    @Transactional(readOnly = true)
    public Device getCurrentUserDeviceEntity(UUID userId, UUID deviceId) {
        return deviceRepository.findByIdAndOwnerId(deviceId, userId)
                .orElseThrow(() -> new ResourceNotFoundException("Device not found"));
    }

    private void applyDeviceChanges(Device device, String deviceName, com.screenledger.api.device.entity.DeviceType deviceType) {
        device.setDeviceName(deviceName.trim());
        device.setDeviceType(deviceType);
    }
}

