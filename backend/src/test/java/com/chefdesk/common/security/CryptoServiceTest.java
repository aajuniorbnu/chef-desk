package com.chefdesk.common.security;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Duration;
import java.util.Base64;
import java.util.List;
import org.junit.jupiter.api.Test;

class CryptoServiceTest {
    @Test
    void encryptsWithRandomIvAndDecryptsWithoutLosingData() {
        var key = Base64.getEncoder().encodeToString(new byte[32]);
        var properties = new SecurityProperties(
                new SecurityProperties.Jwt("test", key, Duration.ofMinutes(15)),
                key, List.of("http://localhost:4200"), "", "", "recovery-key-for-tests");
        var crypto = new CryptoService(properties);
        crypto.initialize();

        var first = crypto.encrypt("123.456.789-01");
        var second = crypto.encrypt("123.456.789-01");

        assertThat(first).isNotEqualTo(second);
        assertThat(crypto.decrypt(first)).isEqualTo("12345678901");
        assertThat(crypto.hashForLookup("123.456.789-01"))
                .isEqualTo(crypto.hashForLookup("12345678901"));
    }
}
