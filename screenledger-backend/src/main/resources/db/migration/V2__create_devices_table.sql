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

