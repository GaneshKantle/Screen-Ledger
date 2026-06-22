package com.screenledger.api.screentime.entity;

import com.screenledger.api.common.entity.AuditableEntity;
import com.screenledger.api.device.entity.Device;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import java.time.LocalDate;

@Entity
@Table(
        name = "screen_time_entries",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_screen_time_entries_device_date",
                        columnNames = {"device_id", "entry_date"}
                )
        }
)
public class ScreenTimeEntry extends AuditableEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "device_id", nullable = false)
    private Device device;

    @Column(name = "entry_date", nullable = false)
    private LocalDate entryDate;

    @Column(name = "total_minutes", nullable = false)
    private int totalMinutes;

    public Device getDevice() {
        return device;
    }

    public void setDevice(Device device) {
        this.device = device;
    }

    public LocalDate getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }

    public int getTotalMinutes() {
        return totalMinutes;
    }

    public void setTotalMinutes(int totalMinutes) {
        this.totalMinutes = totalMinutes;
    }
}

