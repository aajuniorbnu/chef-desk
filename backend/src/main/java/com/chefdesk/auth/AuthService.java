package com.chefdesk.auth;

import com.chefdesk.common.error.BusinessException;
import com.chefdesk.common.security.SecurityProperties;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Locale;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {
    private final UsuarioRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final SecurityProperties properties;
    private final String dummyPasswordHash;

    public AuthService(UsuarioRepository repository, PasswordEncoder passwordEncoder, JwtService jwtService,
                       SecurityProperties properties) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.properties = properties;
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

    @Transactional
    public PasswordRecoveryResponse recoverPassword(PasswordRecoveryRequest request) {
        if (!validRecoveryKey(request.chaveRecuperacao())) {
            throw new BusinessException("Chave de recuperação inválida");
        }

        var email = request.email().trim().toLowerCase(Locale.ROOT);
        var usuario = repository.findByEmailIgnoreCase(email).orElseGet(() -> {
            var bootstrapEmail = properties.bootstrapAdminEmail();
            if (bootstrapEmail != null && email.equals(bootstrapEmail.trim().toLowerCase(Locale.ROOT))) {
                return new Usuario(email, passwordEncoder.encode(request.novaSenha()), "Administrador", Role.ADMIN);
            }
            throw new BusinessException("Usuário não encontrado");
        });
        usuario.changePassword(passwordEncoder.encode(request.novaSenha()));
        repository.save(usuario);
        return new PasswordRecoveryResponse("Senha alterada com sucesso. Você já pode entrar.");
    }

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        if (!validRecoveryKey(request.chaveCadastro())) {
            throw new BusinessException("Chave de cadastro inválida");
        }

        var email = request.email().trim().toLowerCase(Locale.ROOT);
        if (repository.existsByEmailIgnoreCase(email)) {
            throw new BusinessException("Já existe um usuário cadastrado com este e-mail");
        }

        var usuario = new Usuario(
                email,
                passwordEncoder.encode(request.senha()),
                request.nome().trim(),
                Role.ADMIN
        );
        repository.save(usuario);
        return new RegisterResponse("Usuário criado com sucesso. Você já pode entrar.");
    }

    private boolean validRecoveryKey(String providedKey) {
        var configuredKey = properties.passwordRecoveryKey();
        if (configuredKey == null || configuredKey.length() < 16) return false;
        return MessageDigest.isEqual(
                configuredKey.getBytes(StandardCharsets.UTF_8),
                providedKey.getBytes(StandardCharsets.UTF_8));
    }
}
