package com.chefdesk.ingrediente;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
public record CompraRequest(
    @NotNull @Positive Long fornecedorId,
    @NotNull @PastOrPresent LocalDate data,
    @NotBlank @Size(max = 80) String referencia,
    @NotNull @DecimalMin("0.001") @Digits(integer = 11, fraction = 3) BigDecimal quantidade,
    @NotNull @DecimalMin("0.00") @Digits(integer = 12, fraction = 2) BigDecimal valorTotal) {}
