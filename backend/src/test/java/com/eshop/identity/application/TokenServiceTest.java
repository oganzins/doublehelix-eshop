package com.eshop.identity.application;

import com.eshop.identity.domain.User;
import com.eshop.identity.domain.UserRepository;
import com.eshop.infra.UserId;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.junit.jupiter.api.Test;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class TokenServiceTest {

    private final TokenService tokenService = new TokenService(
            "test-secret-key-that-is-long-enough-for-hmac-sha256");

    @Test
    void generateToken_producesNonBlankToken() {
        var token = tokenService.generateToken(
                "00000000-0000-0000-0000-000000000001", "alice");

        assertThat(token).isNotBlank();
    }

    @Test
    void generateToken_containsThreeDotSeparatedParts() {
        var token = tokenService.generateToken(
                "00000000-0000-0000-0000-000000000001", "alice");

        assertThat(token.split("\\.")).hasSize(3);
    }

    @Test
    void login_subClaim_isValidUuidString() {
        // Arrange
        var jwtKey = "test-secret-key-that-is-long-enough-for-hmac-sha256";
        var userId = UserId.of("00000000-0000-0000-0000-000000000001");
        var user = new User(userId, "alice", "alice@demo.com", "Alice");

        UserRepository repo = mock(UserRepository.class);
        when(repo.findByUsername("alice")).thenReturn(Optional.of(user));

        var service = new TokenService(repo, new JwtSettings(jwtKey, null, null, 60));

        // Act
        var token = service.login(new LoginRequest("alice", ""))
                           .orElseThrow()
                           .token();

        // Assert
        SecretKey key = Keys.hmacShaKeyFor(jwtKey.getBytes(StandardCharsets.UTF_8));
        String sub = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();

        assertThat(sub).isEqualTo("00000000-0000-0000-0000-000000000001");
    }
}
