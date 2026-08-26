package com.chefdesk.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public final class CnpjValidator implements ConstraintValidator<ValidCnpj, String> {
    private static final int[] FIRST_WEIGHTS = {5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2};
    private static final int[] SECOND_WEIGHTS = {6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2};

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) return true;
        var digits = value.replaceAll("\\D", "");
        if (digits.length() != 14 || digits.chars().distinct().count() == 1) return false;
        return digit(digits, FIRST_WEIGHTS) == digits.charAt(12) - '0'
                && digit(digits, SECOND_WEIGHTS) == digits.charAt(13) - '0';
    }

    private int digit(String value, int[] weights) {
        var total = 0;
        for (var index = 0; index < weights.length; index++) {
            total += (value.charAt(index) - '0') * weights[index];
        }
        var remainder = total % 11;
        return remainder < 2 ? 0 : 11 - remainder;
    }
}
