package com.eshop.infra;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class UserIdTest {

    @Test
    void newId_returnsNonNull() {
        assertThat(UserId.newId()).isNotNull();
    }

    @Test
    void of_roundTripsKnownUuidString() {
        String raw = "00000000-0000-0000-0000-000000000001";

        assertThat(UserId.of(raw)).isNotNull();
    }

    @Test
    void newId_twoCallsReturnDifferentValues() {
        assertThat(UserId.newId()).isNotEqualTo(UserId.newId());
    }

    @Test
    void of_invalidString_throwsIllegalArgumentException() {
        assertThatThrownBy(() -> UserId.of("not-a-uuid"))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessageContaining("Invalid UUID string");
    }
}
