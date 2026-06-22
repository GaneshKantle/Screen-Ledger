CREATE TABLE screen_time_entries (
    id UUID PRIMARY KEY,
    device_id UUID NOT NULL,
    entry_date DATE NOT NULL,
    total_minutes INTEGER NOT NULL CHECK (total_minutes > 0),
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,
    CONSTRAINT fk_screen_time_entries_device
        FOREIGN KEY (device_id) REFERENCES devices (id) ON DELETE CASCADE,
    CONSTRAINT uk_screen_time_entries_device_date
        UNIQUE (device_id, entry_date)
);

CREATE INDEX idx_screen_time_entries_device_id ON screen_time_entries (device_id);
CREATE INDEX idx_screen_time_entries_entry_date ON screen_time_entries (entry_date DESC);

