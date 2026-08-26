package com.chefdesk.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record PasswordRecoveryRequest(
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(min = 16, max = 128) String chaveRecuperacao,
        @NotBlank
        @Pattern(
                regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9])\\S{12,128}$",
                message = "deve ter entre 12 e 128 caracteres, com letra maiúscula, minúscula, número e símbolo, sem espaços"
        )
        String novaSenha
) {}
