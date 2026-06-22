package com.screenledger.api.screentime.dto;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record ScreenTimeEntryResponse(
        UUID id,
        LocalDate date,
        int totalMinutes,
        int hours,
        int minutes,
        UUID deviceId,
        String deviceName,
        String deviceType,
        Instant createdAt,
        Instant updatedAt
) {
}

