package com.eshop.identity.domain;

import com.eshop.infra.UserId;

public record User(UserId userId, String username, String email, String displayName) {
}
