package com.chefdesk.fornecedor;

import com.chefdesk.common.validation.ValidCnpj;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record FornecedorRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Size(max = 18) @ValidCnpj String cnpj,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Pattern(regexp = "(?:\\([1-9]\\d\\) (?:9\\d{4}|[2-5]\\d{3})-\\d{4}|[1-9]\\d(?:9\\d{8}|[2-5]\\d{7}))", message = "use um telefone brasileiro válido") String telefone,
        @NotBlank @Size(max = 100) String cidade,
        @NotBlank @Pattern(regexp = "[A-Za-z]{2}", message = "deve ser uma UF com 2 letras") String estado,
        @NotBlank @Size(max = 80) String categoria,
        @NotNull Boolean ativo
) {}
