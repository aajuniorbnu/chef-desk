package com.chefdesk.auth;

import com.chefdesk.common.security.SecurityProperties;
import com.chefdesk.common.security.PasswordPolicy;
import java.util.Locale;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Component
public class AdminBootstrap implements ApplicationRunner {
    private static final Logger LOGGER = LoggerFactory.getLogger(AdminBootstrap.class);
    private final UsuarioRepository repository;
    private final PasswordEncoder encoder;
    private final SecurityProperties properties;

    public AdminBootstrap(UsuarioRepository repository, PasswordEncoder encoder, SecurityProperties properties) {
        this.repository = repository;
        this.encoder = encoder;
        this.properties = properties;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        var email = properties.bootstrapAdminEmail();
        var password = properties.bootstrapAdminPassword();
        if (!StringUtils.hasText(email) || !StringUtils.hasText(password)) {
            LOGGER.warn("Administrador inicial não criado: configure BOOTSTRAP_ADMIN_EMAIL e BOOTSTRAP_ADMIN_PASSWORD");
            return;
        }
        if (!PasswordPolicy.isStrong(password)) {
            throw new IllegalStateException("BOOTSTRAP_ADMIN_PASSWORD " + PasswordPolicy.requirements());
        }
        var normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        if (!repository.existsByEmailIgnoreCase(normalizedEmail)) {
            repository.save(new Usuario(normalizedEmail, encoder.encode(password), "Administrador", Role.ADMIN));
            LOGGER.info("Administrador inicial criado para o email configurado");
        }
    }
}
