package com.onboarding.platform.service;

import com.onboarding.platform.dto.*;
import com.onboarding.platform.entity.User;
import com.onboarding.platform.entity.UserRole;
import com.onboarding.platform.entity.UserStatus;
import com.onboarding.platform.repository.UserRepository;
import com.onboarding.platform.security.JwtUtils;
import com.onboarding.platform.security.UserPrincipal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @Autowired
    private JwtUtils jwtUtils;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private NotificationService notificationService;
    
    public UserResponseDTO registerUser(UserRegistrationDTO registrationDTO) {
        // Check if username already exists
        if (userRepository.existsByUsername(registrationDTO.getUsername())) {
            throw new RuntimeException("Username is already taken!");
        }
        
        // Check if email already exists
        if (userRepository.existsByEmail(registrationDTO.getEmail())) {
            throw new RuntimeException("Email is already in use!");
        }
        
        // Create new user
        User user = new User(
            registrationDTO.getUsername(),
            registrationDTO.getEmail(),
            passwordEncoder.encode(registrationDTO.getPassword()),
            registrationDTO.getFirstName(),
            registrationDTO.getLastName()
        );
        
        User savedUser = userRepository.save(user);
        
        // Send notification to admins about new registration
        notificationService.notifyAdminsOfNewRegistration(savedUser);
        
        return convertToResponseDTO(savedUser);
    }
    
    public JwtResponseDTO authenticateUser(LoginDTO loginDTO) {
        // Check if user exists and is approved
        User user = userRepository.findByUsername(loginDTO.getUsername())
            .orElseThrow(() -> new RuntimeException("Invalid username or password!"));
            
        if (user.getStatus() == UserStatus.REJECTED) {
            throw new RuntimeException("Your account has been rejected. Please contact support.");
        }
        
        if (user.getStatus() == UserStatus.PENDING) {
            throw new RuntimeException("Your account is still pending approval.");
        }
        
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(loginDTO.getUsername(), loginDTO.getPassword())
        );
        
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        
        UserPrincipal userPrincipal = (UserPrincipal) authentication.getPrincipal();
        
        return new JwtResponseDTO(
            jwt,
            userPrincipal.getId(),
            userPrincipal.getUsername(),
            userPrincipal.getEmail(),
            user.getRole().name(),
            user.getStatus().name()
        );
    }
    
    public UserResponseDTO getUserProfile(String username) {
        User user = userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found!"));
        return convertToResponseDTO(user);
    }
    
    public List<UserResponseDTO> getPendingUsers() {
        return userRepository.findByStatusOrderByCreatedAtAsc(UserStatus.PENDING)
            .stream()
            .map(this::convertToResponseDTO)
            .collect(Collectors.toList());
    }
    
    public UserResponseDTO approveOrRejectUser(Long userId, UserApprovalDTO approvalDTO, String adminUsername) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found!"));
            
        User admin = userRepository.findByUsername(adminUsername)
            .orElseThrow(() -> new RuntimeException("Admin not found!"));
            
        if (user.getStatus() != UserStatus.PENDING) {
            throw new RuntimeException("User is not in pending status!");
        }
        
        user.setStatus(approvalDTO.getStatus());
        user.setApprovalComments(approvalDTO.getComments());
        user.setApprovedBy(admin.getId());
        user.setApprovedAt(LocalDateTime.now());
        
        User savedUser = userRepository.save(user);
        
        // Send notification to user about approval/rejection
        notificationService.notifyUserOfDecision(savedUser);
        
        return convertToResponseDTO(savedUser);
    }
    
    public List<UserResponseDTO> getAllUsers() {
        return userRepository.findAll()
            .stream()
            .map(this::convertToResponseDTO)
            .collect(Collectors.toList());
    }
    
    public long getPendingUsersCount() {
        return userRepository.countByStatus(UserStatus.PENDING);
    }
    
    private UserResponseDTO convertToResponseDTO(User user) {
        UserResponseDTO dto = new UserResponseDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setStatus(user.getStatus());
        dto.setRole(user.getRole());
        dto.setApprovalComments(user.getApprovalComments());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setUpdatedAt(user.getUpdatedAt());
        dto.setApprovedAt(user.getApprovedAt());
        return dto;
    }
}
