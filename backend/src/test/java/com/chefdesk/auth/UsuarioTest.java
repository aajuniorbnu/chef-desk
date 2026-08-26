package com.chefdesk.auth;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;

class UsuarioTest {
    @Test
    void locksAccountAfterFiveFailuresAndResetsAfterSuccess() {
        var usuario = new Usuario("admin@chefdesk.local", "hash", "Admin", Role.ADMIN);

        for (int attempt = 0; attempt < 5; attempt++) usuario.registerFailure();

        assertThat(usuario.isLocked()).isTrue();
        assertThat(usuario.getFailedLoginAttempts()).isEqualTo(5);

        usuario.registerSuccess();
        assertThat(usuario.isLocked()).isFalse();
        assertThat(usuario.getFailedLoginAttempts()).isZero();
    }

    @Test
    void changesPasswordAndClearsPreviousLock() {
        var usuario = new Usuario("admin@chefdesk.local", "old-hash", "Admin", Role.ADMIN);
        for (int attempt = 0; attempt < 5; attempt++) usuario.registerFailure();

        usuario.changePassword("new-hash");

        assertThat(usuario.getPasswordHash()).isEqualTo("new-hash");
        assertThat(usuario.isLocked()).isFalse();
        assertThat(usuario.getFailedLoginAttempts()).isZero();
    }
}
