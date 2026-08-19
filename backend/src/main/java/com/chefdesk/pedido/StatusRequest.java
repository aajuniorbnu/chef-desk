package com.chefdesk.pedido;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
public record StatusRequest(@NotBlank @Pattern(regexp = "[A-Za-z_ÁÉÍÓÚÂÊÔÃÕÇáéíóúâêôãõç ]{2,40}") String status) {}

