package com.onboarding.platform.service;

import com.onboarding.platform.entity.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {
    
    private static final Logger logger = LoggerFactory.getLogger(NotificationService.class);
    
    @Autowired(required = false)
    private JavaMailSender mailSender;
    
    @Value("${app.admin.email:admin@company.com}")
    private String adminEmail;
    
    @Value("${app.from.email:noreply@company.com}")
    private String fromEmail;
    
    @Async
    public void notifyAdminsOfNewRegistration(User user) {
        try {
            if (mailSender != null) {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setFrom(fromEmail);
                message.setTo(adminEmail);
                message.setSubject("New User Registration - " + user.getUsername());
                message.setText(String.format(
                    "A new user has registered and is awaiting approval:\n\n" +
                    "Username: %s\n" +
                    "Email: %s\n" +
                    "Name: %s %s\n" +
                    "Registration Date: %s\n\n" +
                    "Please log in to the admin panel to review and approve this user.",
                    user.getUsername(),
                    user.getEmail(),
                    user.getFirstName(),
                    user.getLastName(),
                    user.getCreatedAt()
                ));
                
                mailSender.send(message);
                logger.info("Notification email sent to admin for new user: {}", user.getUsername());
            } else {
                logger.info("Mail sender not configured. New user registration: {}", user.getUsername());
            }
        } catch (Exception e) {
            logger.error("Failed to send notification email for new user: {}", user.getUsername(), e);
        }
    }
    
    @Async
    public void notifyUserOfDecision(User user) {
        try {
            if (mailSender != null) {
                SimpleMailMessage message = new SimpleMailMessage();
                message.setFrom(fromEmail);
                message.setTo(user.getEmail());
                
                if (user.getStatus().name().equals("APPROVED")) {
                    message.setSubject("Account Approved - Welcome!");
                    message.setText(String.format(
                        "Dear %s,\n\n" +
                        "Great news! Your account has been approved.\n\n" +
                        "You can now log in to the platform using your credentials.\n\n" +
                        "Welcome aboard!\n\n" +
                        "Best regards,\n" +
                        "The Team",
                        user.getFirstName()
                    ));
                } else {
                    message.setSubject("Account Status Update");
                    message.setText(String.format(
                        "Dear %s,\n\n" +
                        "We regret to inform you that your account application has been rejected.\n\n" +
                        "Reason: %s\n\n" +
                        "If you have any questions, please contact our support team.\n\n" +
                        "Best regards,\n" +
                        "The Team",
                        user.getFirstName(),
                        user.getApprovalComments() != null ? user.getApprovalComments() : "No specific reason provided"
                    ));
                }
                
                mailSender.send(message);
                logger.info("Decision notification email sent to user: {}", user.getUsername());
            } else {
                logger.info("Mail sender not configured. User decision notification: {} - {}", 
                           user.getUsername(), user.getStatus());
            }
        } catch (Exception e) {
            logger.error("Failed to send decision notification email to user: {}", user.getUsername(), e);
        }
    }
}
