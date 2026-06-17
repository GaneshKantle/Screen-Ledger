package com.screenledger.api.device.mapper;

import com.screenledger.api.device.dto.DeviceResponse;
import com.screenledger.api.device.entity.Device;
import org.springframework.stereotype.Component;

@Component
public class DeviceMapper {

    public DeviceResponse toResponse(Device device) {
        return new DeviceResponse(
                device.getId(),
                device.getDeviceName(),
                device.getDeviceType().name(),
                device.getCreatedAt(),
                device.getUpdatedAt()
        );
    }
}

