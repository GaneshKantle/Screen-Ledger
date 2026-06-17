package com.screenledger.api.device.dto;

import java.time.Instant;
import java.util.UUID;

public record DeviceResponse(
        UUID id,
        String deviceName,
        String deviceType,
        Instant createdAt,
        Instant updatedAt
) {
}

