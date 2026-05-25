package com.eshop.identity.infrastructure;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;


class InMemoryUserRepositoryTest {

    private InMemoryUserRepository repository;

    @BeforeEach
    void setUp() {
        repository = new InMemoryUserRepository();
    }

    @Test
    void findByUsername_knownUsername_returnsUser() {
        var result = repository.findByUsername("alice");

        assertThat(result).isPresent();
        assertThat(result.get().username()).isEqualTo("alice");
    }

    @Test
    void findByUsername_uppercaseUsername_returnsUserCaseInsensitive() {
        var result = repository.findByUsername("ALICE");

        assertThat(result).isPresent();
        assertThat(result.get().username()).isEqualTo("alice");
    }

    @Test
    void findByUsername_emailAddress_returnsMatchingUser() {
        var result = repository.findByUsername("alice@demo.com");

        assertThat(result).isPresent();
        assertThat(result.get().username()).isEqualTo("alice");
    }

    @Test
    void findByUsername_unknownUsername_returnsEmpty() {
        var result = repository.findByUsername("unknown");

        assertThat(result).isEmpty();
    }

    @Test
    void alice_userId_matchesDeterministicUuid() {
        var alice = repository.findByUsername("alice").orElseThrow();

        assertThat(alice.userId().asString()).isEqualTo("00000000-0000-0000-0000-000000000001");
    }
}
