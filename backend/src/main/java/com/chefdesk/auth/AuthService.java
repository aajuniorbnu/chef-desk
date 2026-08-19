package com.chefdesk.auth;

import java.util.Locale;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String dummyPasswordHash;

    public AuthService(UsuarioRepository repository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.dummyPasswordHash = passwordEncoder.encode("constant-time-login-check");
    }

    @Transactional
    public LoginResponse login(LoginRequest request) {
        var email = request.email().trim().toLowerCase(Locale.ROOT);
        var usuario = repository.findByEmailIgnoreCase(email).orElse(null);
        var passwordMatches = passwordEncoder.matches(
                request.senha(), usuario == null ? dummyPasswordHash : usuario.getPasswordHash());

        if (usuario == null || !usuario.isAtivo() || usuario.isLocked()
                || !passwordMatches) {
            if (usuario != null && usuario.isAtivo() && !usuario.isLocked()) {
                usuario.registerFailure();
            }
            throw new AuthenticationFailedException();
        }

        usuario.registerSuccess();
        return jwtService.issue(usuario);
    }
}
