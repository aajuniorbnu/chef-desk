package com.chefdesk.pedido;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

public record PedidoRequest(
        @NotNull @Positive Long clienteId,
        @NotNull @Positive Long funcionarioId,
        @PositiveOrZero Integer mesa,
        @NotBlank @Pattern(regexp = "[A-Za-z_ÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç ]{2,40}") String status,
        @NotEmpty List<@Valid ItemPedidoRequest> itens,
        @NotNull @DecimalMin("0.00") BigDecimal total,
        @Size(max = 1000) String observacao,
        Boolean delivery
) {}

