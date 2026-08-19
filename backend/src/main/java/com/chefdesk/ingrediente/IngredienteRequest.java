package com.chefdesk.ingrediente;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record IngredienteRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotNull @DecimalMin("0.000") @Digits(integer = 11, fraction = 3) BigDecimal quantidade,
        @NotBlank @Size(max = 30) String unidade,
        @NotNull @DecimalMin("0.000") @Digits(integer = 11, fraction = 3) BigDecimal estoqueMinimo,
        @FutureOrPresent LocalDate validade,
        @NotNull @Positive Long fornecedorId,
        @NotNull @DecimalMin("0.00") @Digits(integer = 12, fraction = 2) BigDecimal preco
) {}

