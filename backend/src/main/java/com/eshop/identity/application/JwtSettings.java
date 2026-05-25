package com.eshop.identity.application;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "eshop.jwt")
public record JwtSettings(String key, String issuer, String audience, int expiryMinutes) {
}
