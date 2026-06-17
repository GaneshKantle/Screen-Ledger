package com.screenledger.api.device.dto;

import com.screenledger.api.device.entity.DeviceType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CreateDeviceRequest(
        @NotBlank(message = "Device name is required")
        @Size(max = 150, message = "Device name must be at most 150 characters")
        String deviceName,

        @NotNull(message = "Device type is required")
        DeviceType deviceType
) {
}

