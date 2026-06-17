package com.screenledger.api.auth.service;

import com.screenledger.api.auth.dto.AuthResponse;
import com.screenledger.api.auth.dto.LoginRequest;
import com.screenledger.api.auth.dto.RegisterRequest;
import com.screenledger.api.common.exception.DuplicateResourceException;
import com.screenledger.api.security.jwt.JwtService;
import com.screenledger.api.security.user.AppUserDetails;
import com.screenledger.api.user.dto.UserProfileResponse;
import com.screenledger.api.user.entity.User;
import com.screenledger.api.user.entity.UserRole;
import com.screenledger.api.user.mapper.UserMapper;
import com.screenledger.api.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import java.util.Locale;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserMapper userMapper;

    public AuthService(
            AuthenticationManager authenticationManager,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            UserMapper userMapper
    ) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userMapper = userMapper;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = normalizeEmail(request.email());

        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new DuplicateResourceException("An account with this email already exists");
        }

        User user = new User();
        user.setFirstName(request.firstName().trim());
        user.setLastName(request.lastName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(UserRole.USER);
        user.setActive(true);

        User savedUser = userRepository.save(user);
        AppUserDetails userDetails = AppUserDetails.fromUser(savedUser);

        return buildAuthResponse(savedUser, userDetails);
    }

    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        normalizeEmail(request.email()),
                        request.password()
                )
        );

        AppUserDetails userDetails = (AppUserDetails) authentication.getPrincipal();
        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user could not be resolved"));

        return buildAuthResponse(user, userDetails);
    }

    private AuthResponse buildAuthResponse(User user, AppUserDetails userDetails) {
        String accessToken = jwtService.generateToken(userDetails);
        UserProfileResponse profile = userMapper.toProfileResponse(user);

        return new AuthResponse(
                accessToken,
                "Bearer",
                jwtService.getAccessTokenExpirationSeconds(),
                profile
        );
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}

