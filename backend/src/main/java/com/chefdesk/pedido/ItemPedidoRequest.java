package com.chefdesk.pedido;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
public record ItemPedidoRequest(
        @NotNull @Positive Long pratoId,
        @Positive int quantidade,
        @NotNull @DecimalMin("0.00") BigDecimal precoUnitario
) {}

