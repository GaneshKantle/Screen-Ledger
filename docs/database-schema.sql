CREATE TABLE users (
    id UUID PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('USER', 'ADMIN')),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX idx_users_email ON users (email);

CREATE TABLE devices (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL,
    device_name VARCHAR(150) NOT NULL,
    device_type VARCHAR(20) NOT NULL CHECK (device_type IN ('MOBILE', 'LAPTOP', 'TABLET', 'DESKTOP', 'OTHER')),
    created_at TIMESTAMPTZ NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL,
    CONSTRAINT fk_devices_user
        FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE INDEX idx_devices_user_id ON devices (user_id);
CREATE INDEX idx_devices_user_id_created_at ON devices (user_id, created_at DESC);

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
