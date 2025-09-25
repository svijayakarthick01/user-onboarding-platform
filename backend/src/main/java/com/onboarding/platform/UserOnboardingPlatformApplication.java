package com.onboarding.platform;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableAsync;

@SpringBootApplication
@EnableAsync
public class UserOnboardingPlatformApplication {
    
    public static void main(String[] args) {
        SpringApplication.run(UserOnboardingPlatformApplication.class, args);
    }
}
