package com.screenledger.api.device;

import static org.assertj.core.api.Assertions.assertThat;

import com.screenledger.api.device.entity.Device;
import com.screenledger.api.device.entity.DeviceType;
import com.screenledger.api.device.repository.DeviceRepository;
import com.screenledger.api.user.entity.User;
import com.screenledger.api.user.entity.UserRole;
import com.screenledger.api.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

@DataJpaTest
class DeviceRepositoryTests {

    @Autowired
    private DeviceRepository deviceRepository;

    @Autowired
    private UserRepository userRepository;

    @Test
    void shouldFilterDevicesByOwningUser() {
        User firstUser = createUser("first@screenledger.com");
        User secondUser = createUser("second@screenledger.com");

        deviceRepository.save(createDevice("Field Laptop", DeviceType.LAPTOP, firstUser));
        deviceRepository.save(createDevice("Desk Tablet", DeviceType.TABLET, secondUser));

        assertThat(deviceRepository.findAllByOwnerIdOrderByCreatedAtDesc(firstUser.getId()))
                .extracting(Device::getDeviceName)
                .containsExactly("Field Laptop");
    }

    private User createUser(String email) {
        User user = new User();
        user.setFirstName("Screen");
        user.setLastName("Ledger");
        user.setEmail(email);
        user.setPasswordHash("encoded-password");
        user.setRole(UserRole.USER);
        user.setActive(true);
        return userRepository.save(user);
    }

    private Device createDevice(String deviceName, DeviceType deviceType, User owner) {
        Device device = new Device();
        device.setDeviceName(deviceName);
        device.setDeviceType(deviceType);
        device.setOwner(owner);
        return device;
    }
}
