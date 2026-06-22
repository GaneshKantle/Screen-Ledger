package com.screenledger.api.screentime.mapper;

import com.screenledger.api.screentime.dto.DailyScreenTimeHistoryResponse;
import com.screenledger.api.screentime.dto.ScreenTimeEntryResponse;
import com.screenledger.api.screentime.entity.ScreenTimeEntry;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class ScreenTimeEntryMapper {

    public ScreenTimeEntryResponse toResponse(ScreenTimeEntry entry) {
        int totalMinutes = entry.getTotalMinutes();

        return new ScreenTimeEntryResponse(
                entry.getId(),
                entry.getEntryDate(),
                totalMinutes,
                toHours(totalMinutes),
                toMinutes(totalMinutes),
                entry.getDevice().getId(),
                entry.getDevice().getDeviceName(),
                entry.getDevice().getDeviceType().name(),
                entry.getCreatedAt(),
                entry.getUpdatedAt()
        );
    }

    public DailyScreenTimeHistoryResponse toDailyHistory(LocalDate date, List<ScreenTimeEntryResponse> entries) {
        int totalMinutes = entries.stream()
                .mapToInt(ScreenTimeEntryResponse::totalMinutes)
                .sum();

        return new DailyScreenTimeHistoryResponse(
                date,
                totalMinutes,
                toHours(totalMinutes),
                toMinutes(totalMinutes),
                entries
        );
    }

    private int toHours(int totalMinutes) {
        return totalMinutes / 60;
    }

    private int toMinutes(int totalMinutes) {
        return totalMinutes % 60;
    }
}

