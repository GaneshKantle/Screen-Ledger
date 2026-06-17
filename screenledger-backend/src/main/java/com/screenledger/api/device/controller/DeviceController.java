package com.screenledger.api.device.controller;

import com.screenledger.api.device.dto.CreateDeviceRequest;
import com.screenledger.api.device.dto.DeviceResponse;
import com.screenledger.api.device.dto.UpdateDeviceRequest;
import com.screenledger.api.device.service.DeviceService;
import com.screenledger.api.security.user.AppUserDetails;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/devices")
@Tag(name = "Devices", description = "Authenticated user device management operations")
@SecurityRequirement(name = "bearerAuth")
public class DeviceController {

    private final DeviceService deviceService;

    public DeviceController(DeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @GetMapping
    @Operation(summary = "List devices for the authenticated user")
    public ResponseEntity<List<DeviceResponse>> getCurrentUserDevices(
            @AuthenticationPrincipal AppUserDetails currentUser
    ) {
        return ResponseEntity.ok(deviceService.getCurrentUserDevices(currentUser.getId()));
    }

    @GetMapping("/summary")
    @Operation(summary = "Get device summary counts for the authenticated user")
    public ResponseEntity<Map<String, Long>> getCurrentUserDeviceSummary(
            @AuthenticationPrincipal AppUserDetails currentUser
    ) {
        return ResponseEntity.ok(Map.of("count", deviceService.getCurrentUserDeviceCount(currentUser.getId())));
    }

    @PostMapping
    @Operation(summary = "Create a device for the authenticated user")
    public ResponseEntity<DeviceResponse> createCurrentUserDevice(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @Valid @RequestBody CreateDeviceRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(deviceService.createCurrentUserDevice(currentUser.getId(), request));
    }

    @PutMapping("/{deviceId}")
    @Operation(summary = "Update a device owned by the authenticated user")
    public ResponseEntity<DeviceResponse> updateCurrentUserDevice(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @PathVariable UUID deviceId,
            @Valid @RequestBody UpdateDeviceRequest request
    ) {
        return ResponseEntity.ok(deviceService.updateCurrentUserDevice(currentUser.getId(), deviceId, request));
    }

    @DeleteMapping("/{deviceId}")
    @Operation(summary = "Delete a device owned by the authenticated user")
    public ResponseEntity<Void> deleteCurrentUserDevice(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @PathVariable UUID deviceId
    ) {
        deviceService.deleteCurrentUserDevice(currentUser.getId(), deviceId);
        return ResponseEntity.noContent().build();
    }
}

