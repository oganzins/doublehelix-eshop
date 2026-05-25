package com.eshop.identity.application;

import com.eshop.identity.domain.UserRepository;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Optional;

@Service
public class TokenService {

    private final UserRepository userRepository;
    private final String rawKey;
    private final long expiryMinutes;

    @Autowired
    public TokenService(UserRepository userRepository, JwtSettings jwtSettings) {
        this.userRepository = userRepository;
        this.rawKey = jwtSettings.key();
        this.expiryMinutes = jwtSettings.expiryMinutes();
    }

    TokenService(String jwtKey) {
        this.userRepository = null;
        this.rawKey = jwtKey;
        this.expiryMinutes = 60;
    }

    public Optional<LoginResult> login(LoginRequest request) {
        return userRepository.findByUsername(request.username()).map(user ->
                new LoginResult(
                        generateToken(user.userId().asString(), user.displayName()),
                        user.userId().asString(), user.username(), user.email(), user.displayName()
                )
        );
    }

    public String generateToken(String userId, String username) {
        SecretKey key = Keys.hmacShaKeyFor(rawKey.getBytes(StandardCharsets.UTF_8));
        long nowMs = System.currentTimeMillis();
        long expiryMs = nowMs + expiryMinutes * 60 * 1000L;
        return Jwts.builder()
                .subject(userId)
                .claim("name", username)
                .issuedAt(new Date(nowMs))
                .expiration(new Date(expiryMs))
                .signWith(key)
                .compact();
    }
}
