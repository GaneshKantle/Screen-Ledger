package com.screenledger.api.screentime.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.UUID;

public record CreateScreenTimeEntryRequest(
        LocalDate date,

        @NotNull(message = "Device is required")
        UUID deviceId,

        @NotNull(message = "Hours are required")
        @Min(value = 0, message = "Hours cannot be negative")
        @Max(value = 23, message = "Hours must be 23 or less")
        Integer hours,

        @NotNull(message = "Minutes are required")
        @Min(value = 0, message = "Minutes cannot be negative")
        @Max(value = 59, message = "Minutes must be 59 or less")
        Integer minutes
) {
}

