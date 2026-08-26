package com.chefdesk.funcionario;

import com.chefdesk.common.validation.ValidCpf;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record FuncionarioRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Size(max = 14) @ValidCpf String cpf,
        @NotBlank @Email @Size(max = 254) String email,
        @NotBlank @Size(max = 80) String cargo,
        @NotBlank @Size(max = 50) String turno,
        @NotNull @DecimalMin("0.00") @Digits(integer = 12, fraction = 2) BigDecimal salario,
        @NotNull @PastOrPresent LocalDate dataAdmissao,
        @NotNull Boolean ativo
) {}
