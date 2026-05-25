package com.eshop;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class EShopTests {

    @Test
    void contextLoads() {
        // Asserts the Spring application context starts without error.
        // All @Service, @Repository, @RestController, and @Configuration beans
        // must be wired successfully for this test to pass.
        //
        // Prerequisite: backend/java/data/ directory must exist on disk.
        // Run: mkdir -p backend/java/data
    }
}
