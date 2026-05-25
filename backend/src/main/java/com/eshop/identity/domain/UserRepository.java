package com.eshop.identity.domain;

import java.util.Optional;

public interface UserRepository {
    Optional<User> findByUsername(String username);
}
