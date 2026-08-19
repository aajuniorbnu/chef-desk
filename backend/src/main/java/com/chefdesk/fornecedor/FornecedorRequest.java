package com.chefdesk.fornecedor;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record FornecedorRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Pattern(regexp = "(?:\\D*\\d){14}\\D*", message = "deve conter 14 dígitos") String cnpj,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 30) String telefone,
        @NotBlank @Size(max = 100) String cidade,
        @NotBlank @Pattern(regexp = "[A-Za-z]{2}", message = "deve ser uma UF com 2 letras") String estado,
        @NotBlank @Size(max = 80) String categoria,
        @NotNull Boolean ativo
) {}

