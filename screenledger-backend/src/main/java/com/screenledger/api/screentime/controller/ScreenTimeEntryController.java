package com.screenledger.api.screentime.controller;

import com.screenledger.api.screentime.dto.CreateScreenTimeEntryRequest;
import com.screenledger.api.screentime.dto.DailyScreenTimeHistoryResponse;
import com.screenledger.api.screentime.dto.ScreenTimeEntryResponse;
import com.screenledger.api.screentime.dto.UpdateScreenTimeEntryRequest;
import com.screenledger.api.screentime.service.ScreenTimeEntryService;
import com.screenledger.api.security.user.AppUserDetails;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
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
@RequestMapping("/api/v1/screen-time-entries")
@Tag(name = "Screen Time", description = "Authenticated user screen time tracking operations")
@SecurityRequirement(name = "bearerAuth")
public class ScreenTimeEntryController {

    private final ScreenTimeEntryService screenTimeEntryService;

    public ScreenTimeEntryController(ScreenTimeEntryService screenTimeEntryService) {
        this.screenTimeEntryService = screenTimeEntryService;
    }

    @GetMapping
    @Operation(summary = "List screen time entries for the authenticated user")
    public ResponseEntity<List<ScreenTimeEntryResponse>> getCurrentUserEntries(
            @AuthenticationPrincipal AppUserDetails currentUser
    ) {
        return ResponseEntity.ok(screenTimeEntryService.getCurrentUserEntries(currentUser.getId()));
    }

    @GetMapping("/history")
    @Operation(summary = "Get grouped screen time history with automatic daily totals")
    public ResponseEntity<List<DailyScreenTimeHistoryResponse>> getCurrentUserEntryHistory(
            @AuthenticationPrincipal AppUserDetails currentUser
    ) {
        return ResponseEntity.ok(screenTimeEntryService.getCurrentUserEntryHistory(currentUser.getId()));
    }

    @PostMapping
    @Operation(summary = "Create a screen time entry for the authenticated user")
    public ResponseEntity<ScreenTimeEntryResponse> createCurrentUserEntry(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @Valid @RequestBody CreateScreenTimeEntryRequest request
    ) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(screenTimeEntryService.createCurrentUserEntry(currentUser.getId(), request));
    }

    @PutMapping("/{entryId}")
    @Operation(summary = "Update a screen time entry owned by the authenticated user")
    public ResponseEntity<ScreenTimeEntryResponse> updateCurrentUserEntry(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @PathVariable UUID entryId,
            @Valid @RequestBody UpdateScreenTimeEntryRequest request
    ) {
        return ResponseEntity.ok(screenTimeEntryService.updateCurrentUserEntry(currentUser.getId(), entryId, request));
    }

    @DeleteMapping("/{entryId}")
    @Operation(summary = "Delete a screen time entry owned by the authenticated user")
    public ResponseEntity<Void> deleteCurrentUserEntry(
            @AuthenticationPrincipal AppUserDetails currentUser,
            @PathVariable UUID entryId
    ) {
        screenTimeEntryService.deleteCurrentUserEntry(currentUser.getId(), entryId);
        return ResponseEntity.noContent().build();
    }
}

