package com.chefdesk.auth;

public class AuthenticationFailedException extends RuntimeException {
    public AuthenticationFailedException() {
        super("Credenciais inválidas ou acesso temporariamente bloqueado");
    }
}

