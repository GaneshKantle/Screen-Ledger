package com.screenledger.api.user.service;

import com.screenledger.api.common.exception.ResourceNotFoundException;
import com.screenledger.api.user.dto.UpdateProfileRequest;
import com.screenledger.api.user.dto.UserProfileResponse;
import com.screenledger.api.user.entity.User;
import com.screenledger.api.user.mapper.UserMapper;
import com.screenledger.api.user.repository.UserRepository;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserService(UserRepository userRepository, UserMapper userMapper) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getCurrentUserProfile(UUID userId) {
        return userMapper.toProfileResponse(getUserEntity(userId));
    }

    @Transactional
    public UserProfileResponse updateCurrentUserProfile(UUID userId, UpdateProfileRequest request) {
        User user = getUserEntity(userId);
        user.setFirstName(request.firstName().trim());
        user.setLastName(request.lastName().trim());
        return userMapper.toProfileResponse(userRepository.save(user));
    }

    @Transactional(readOnly = true)
    public User getUserEntity(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }
}

