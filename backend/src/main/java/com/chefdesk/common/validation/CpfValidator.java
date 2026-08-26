package com.chefdesk.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public final class CpfValidator implements ConstraintValidator<ValidCpf, String> {
    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null) return true;
        var digits = value.replaceAll("\\D", "");
        if (digits.length() != 11 || digits.chars().distinct().count() == 1) return false;
        return digit(digits, 9, 10) == digits.charAt(9) - '0'
                && digit(digits, 10, 11) == digits.charAt(10) - '0';
    }

    private int digit(String value, int length, int weight) {
        var total = 0;
        for (var index = 0; index < length; index++) {
            total += (value.charAt(index) - '0') * (weight - index);
        }
        var remainder = 11 - total % 11;
        return remainder >= 10 ? 0 : remainder;
    }
}
