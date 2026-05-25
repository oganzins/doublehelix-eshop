package com.eshop.identity.infrastructure;

import com.eshop.identity.domain.User;
import com.eshop.identity.domain.UserRepository;
import com.eshop.infra.UserId;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class InMemoryUserRepository implements UserRepository {

    private static final List<User> USERS = List.of(
            new User(UserId.of("00000000-0000-0000-0000-000000000001"), "alice", "alice@demo.com", "Alice"),
            new User(UserId.of("00000000-0000-0000-0000-000000000002"), "bob", "bob@demo.com", "Bob"),
            new User(UserId.of("00000000-0000-0000-0000-000000000003"), "carol", "carol@demo.com", "Carol")
    );

    @Override
    public Optional<User> findByUsername(String username) {
        return USERS.stream()
                .filter(u -> u.username().equalsIgnoreCase(username)
                        || u.email().equalsIgnoreCase(username))
                .findFirst();
    }
}
