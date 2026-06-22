package com.screenledger.api.screentime.dto;

import java.time.LocalDate;
import java.util.List;

public record DailyScreenTimeHistoryResponse(
        LocalDate date,
        int totalMinutes,
        int hours,
        int minutes,
        List<ScreenTimeEntryResponse> entries
) {
}

