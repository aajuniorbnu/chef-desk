package com.chefdesk.common.validation;

import static org.assertj.core.api.Assertions.assertThat;

import com.chefdesk.common.security.PasswordPolicy;
import com.chefdesk.fornecedor.FornecedorRequest;
import com.chefdesk.funcionario.FuncionarioRequest;
import jakarta.validation.Validation;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;

class RegistrationValidationTest {
    @Test
    void acceptsMaskedDocumentsWithValidCheckDigits() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            var validator = factory.getValidator();
            var funcionario = new FuncionarioRequest("Ana", "529.982.247-25", "ana@chefdesk.com",
                    "Chef", "Noite", new BigDecimal("2500.00"), LocalDate.now(), true);
            var fornecedor = new FornecedorRequest("Mercado", "04.252.011/0001-10", "vendas@mercado.com",
                    "(11) 99999-9999", "São Paulo", "SP", "Alimentos", true);

            assertThat(validator.validate(funcionario)).isEmpty();
            assertThat(validator.validate(fornecedor)).isEmpty();
        }
    }

    @Test
    void rejectsInvalidDocumentsAndWeakPasswords() {
        try (var factory = Validation.buildDefaultValidatorFactory()) {
            var validator = factory.getValidator();
            var funcionario = new FuncionarioRequest("Ana", "111.111.111-11", "ana@chefdesk.com",
                    "Chef", "Noite", new BigDecimal("2500.00"), LocalDate.now(), true);
            var fornecedor = new FornecedorRequest("Mercado", "00.000.000/0000-00", "vendas@mercado.com",
                    "(11) 99999-9999", "São Paulo", "SP", "Alimentos", true);

            assertThat(validator.validate(funcionario)).extracting("message").contains("CPF inválido");
            assertThat(validator.validate(fornecedor)).extracting("message").contains("CNPJ inválido");
        }

        assertThat(PasswordPolicy.isStrong("senha-fraca")).isFalse();
        assertThat(PasswordPolicy.isStrong("TesteUnitario#987Abc")).isTrue();
    }
}
