package com.chefdesk.prato;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

public record PratoRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Size(max = 1000) String descricao,
        @NotBlank @Size(max = 80) String categoria,
        @NotNull @DecimalMin("0.00") @Digits(integer = 12, fraction = 2) BigDecimal preco,
        @Positive int tempoPreparo,
        @Size(max = 2048) String imagemUrl,
        @NotNull List<@Positive Long> ingredientesIds,
        @NotNull Boolean ativo
) {}

