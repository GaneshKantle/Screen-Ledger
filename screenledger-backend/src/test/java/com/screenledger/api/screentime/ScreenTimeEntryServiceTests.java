package com.screenledger.api.screentime;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.screenledger.api.common.exception.DuplicateResourceException;
import com.screenledger.api.device.entity.Device;
import com.screenledger.api.device.entity.DeviceType;
import com.screenledger.api.device.repository.DeviceRepository;
import com.screenledger.api.screentime.dto.CreateScreenTimeEntryRequest;
import com.screenledger.api.screentime.dto.DailyScreenTimeHistoryResponse;
import com.screenledger.api.screentime.service.ScreenTimeEntryService;
import com.screenledger.api.user.entity.User;
import com.screenledger.api.user.entity.UserRole;
import com.screenledger.api.user.repository.UserRepository;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@Transactional
class ScreenTimeEntryServiceTests {

    @Autowired
    private ScreenTimeEntryService screenTimeEntryService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DeviceRepository deviceRepository;

    @Test
    void shouldPreventDuplicateEntriesForSameDeviceAndDate() {
        User user = createUser("duplicate-check@screenledger.com");
        Device device = createDevice(user, "iPhone 16", DeviceType.MOBILE);
        LocalDate entryDate = LocalDate.of(2026, 6, 22);

        screenTimeEntryService.createCurrentUserEntry(
                user.getId(),
                new CreateScreenTimeEntryRequest(entryDate, device.getId(), 3, 20)
        );

        assertThatThrownBy(() -> screenTimeEntryService.createCurrentUserEntry(
                user.getId(),
                new CreateScreenTimeEntryRequest(entryDate, device.getId(), 4, 15)
        ))
                .isInstanceOf(DuplicateResourceException.class)
                .hasMessageContaining("2026-06-22");
    }

    @Test
    void shouldCalculateDailyScreenTimeTotalsFromEntries() {
        User user = createUser("history-check@screenledger.com");
        Device phone = createDevice(user, "iPhone", DeviceType.MOBILE);
        Device laptop = createDevice(user, "Work Laptop", DeviceType.LAPTOP);
        Device tablet = createDevice(user, "CMF Pad", DeviceType.TABLET);

        screenTimeEntryService.createCurrentUserEntry(
                user.getId(),
                new CreateScreenTimeEntryRequest(LocalDate.of(2026, 6, 22), phone.getId(), 3, 20)
        );
        screenTimeEntryService.createCurrentUserEntry(
                user.getId(),
                new CreateScreenTimeEntryRequest(LocalDate.of(2026, 6, 22), laptop.getId(), 4, 15)
        );
        screenTimeEntryService.createCurrentUserEntry(
                user.getId(),
                new CreateScreenTimeEntryRequest(LocalDate.of(2026, 6, 21), tablet.getId(), 2, 10)
        );

        List<DailyScreenTimeHistoryResponse> history = screenTimeEntryService.getCurrentUserEntryHistory(user.getId());

        assertThat(history).hasSize(2);
        assertThat(history.get(0).date()).isEqualTo(LocalDate.of(2026, 6, 22));
        assertThat(history.get(0).totalMinutes()).isEqualTo(455);
        assertThat(history.get(0).hours()).isEqualTo(7);
        assertThat(history.get(0).minutes()).isEqualTo(35);
        assertThat(history.get(0).entries()).hasSize(2);
        assertThat(history.get(1).date()).isEqualTo(LocalDate.of(2026, 6, 21));
        assertThat(history.get(1).totalMinutes()).isEqualTo(130);
    }

    private User createUser(String email) {
        User user = new User();
        user.setFirstName("Screen");
        user.setLastName("Timer");
        user.setEmail(email);
        user.setPasswordHash("encoded-password");
        user.setRole(UserRole.USER);
        user.setActive(true);
        return userRepository.save(user);
    }

    private Device createDevice(User owner, String deviceName, DeviceType deviceType) {
        Device device = new Device();
        device.setOwner(owner);
        device.setDeviceName(deviceName);
        device.setDeviceType(deviceType);
        return deviceRepository.save(device);
    }
}
