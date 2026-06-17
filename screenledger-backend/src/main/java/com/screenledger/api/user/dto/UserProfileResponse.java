package com.screenledger.api.user.dto;

import java.time.Instant;
import java.util.UUID;

public record UserProfileResponse(
        UUID id,
        String firstName,
        String lastName,
        String fullName,
        String email,
        String role,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {
}

