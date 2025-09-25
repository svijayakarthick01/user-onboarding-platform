package com.onboarding.platform.dto;

import com.onboarding.platform.entity.UserStatus;
import jakarta.validation.constraints.NotNull;

public class UserApprovalDTO {
    
    @NotNull(message = "Status is required")
    private UserStatus status;
    
    private String comments;
    
    // Constructors
    public UserApprovalDTO() {}
    
    public UserApprovalDTO(UserStatus status, String comments) {
        this.status = status;
        this.comments = comments;
    }
    
    // Getters and Setters
    public UserStatus getStatus() {
        return status;
    }
    
    public void setStatus(UserStatus status) {
        this.status = status;
    }
    
    public String getComments() {
        return comments;
    }
    
    public void setComments(String comments) {
        this.comments = comments;
    }
}
