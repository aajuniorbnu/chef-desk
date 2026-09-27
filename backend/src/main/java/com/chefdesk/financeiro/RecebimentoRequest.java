package com.chefdesk.financeiro;
import jakarta.validation.constraints.NotNull;
public record RecebimentoRequest(@NotNull FormaPagamento formaPagamento) {}
