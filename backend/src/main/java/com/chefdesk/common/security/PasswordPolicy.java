package com.chefdesk.common.security;

import java.util.regex.Pattern;

public final class PasswordPolicy {
    private static final Pattern STRONG_PASSWORD = Pattern.compile(
            "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9])\\S{12,128}$");

    private PasswordPolicy() {}

    public static boolean isStrong(String password) {
        return password != null && STRONG_PASSWORD.matcher(password).matches();
    }

    public static String requirements() {
        return "deve ter entre 12 e 128 caracteres, com letra maiúscula, minúscula, número e símbolo, sem espaços";
    }
}
