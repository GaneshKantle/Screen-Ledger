package com.screenledger.api.auth.dto;

import com.screenledger.api.user.dto.UserProfileResponse;

public record AuthResponse(
        String accessToken,
        String tokenType,
        long expiresInSeconds,
        UserProfileResponse user
) {
}

