package com.onboarding.platform.controller;

import com.onboarding.platform.dto.UserApprovalDTO;
import com.onboarding.platform.dto.UserResponseDTO;
import com.onboarding.platform.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*", maxAge = 3600)
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/users/pending")
    public ResponseEntity<List<UserResponseDTO>> getPendingUsers() {
        List<UserResponseDTO> pendingUsers = userService.getPendingUsers();
        return ResponseEntity.ok(pendingUsers);
    }
    
    @GetMapping("/users")
    public ResponseEntity<List<UserResponseDTO>> getAllUsers() {
        List<UserResponseDTO> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }
    
    @PutMapping("/users/{userId}/approve")
    public ResponseEntity<?> approveOrRejectUser(
            @PathVariable Long userId,
            @Valid @RequestBody UserApprovalDTO approvalDTO,
            Authentication authentication) {
        try {
            UserResponseDTO user = userService.approveOrRejectUser(userId, approvalDTO, authentication.getName());
            return ResponseEntity.ok(user);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(new MessageResponse("Error: " + e.getMessage()));
        }
    }
    
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        long pendingCount = userService.getPendingUsersCount();
        Map<String, Object> stats = Map.of(
            "pendingUsers", pendingCount,
            "totalUsers", userService.getAllUsers().size()
        );
        return ResponseEntity.ok(stats);
    }
    
    // Simple response class for messages
    public static class MessageResponse {
        private String message;
        
        public MessageResponse(String message) {
            this.message = message;
        }
        
        public String getMessage() {
            return message;
        }
        
        public void setMessage(String message) {
            this.message = message;
        }
    }
}
