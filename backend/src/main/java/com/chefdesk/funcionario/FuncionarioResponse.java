package com.chefdesk.funcionario;
import java.math.BigDecimal;
import java.time.LocalDate;
public record FuncionarioResponse(Long id, String nome, String cpf, String email, String cargo,
                                  String turno, BigDecimal salario, LocalDate dataAdmissao, boolean ativo) {}

