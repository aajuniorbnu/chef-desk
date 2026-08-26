package com.chefdesk.cliente;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record ClienteRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Pattern(regexp = "(?:\\([1-9]\\d\\) (?:9\\d{4}|[2-5]\\d{3})-\\d{4}|[1-9]\\d(?:9\\d{8}|[2-5]\\d{7}))", message = "use um telefone brasileiro válido") String telefone,
        @NotNull @Past LocalDate dataNascimento
) {
}
