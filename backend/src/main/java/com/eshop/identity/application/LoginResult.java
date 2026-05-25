package com.eshop.identity.application;

public record LoginResult(String token, String userId, String username, String email, String displayName) {
}
