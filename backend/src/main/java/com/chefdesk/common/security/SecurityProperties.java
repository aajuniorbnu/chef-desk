package com.chefdesk.common.security;

import java.time.Duration;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "chefdesk.security")
public record SecurityProperties(
        Jwt jwt,
        String encryptionKeyBase64,
        List<String> corsAllowedOrigins,
        String bootstrapAdminEmail,
        String bootstrapAdminPassword,
        String passwordRecoveryKey
) {
    public record Jwt(String issuer, String secretBase64, Duration ttl) {
    }
}
