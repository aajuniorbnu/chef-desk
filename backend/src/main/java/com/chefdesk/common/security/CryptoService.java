package com.chefdesk.common.security;

import com.chefdesk.common.error.BusinessException;
import jakarta.annotation.PostConstruct;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.stereotype.Service;

@Service
public class CryptoService {
    private static final int IV_LENGTH = 12;
    private static final int TAG_LENGTH_BITS = 128;
    private final SecurityProperties properties;
    private final SecureRandom secureRandom = new SecureRandom();
    private SecretKeySpec key;

    public CryptoService(SecurityProperties properties) {
        this.properties = properties;
    }

    @PostConstruct
    void initialize() {
        try {
            var bytes = Base64.getDecoder().decode(properties.encryptionKeyBase64());
            if (bytes.length != 32) {
                throw new IllegalStateException("DATA_ENCRYPTION_KEY_BASE64 deve conter exatamente 32 bytes em Base64");
            }
            key = new SecretKeySpec(bytes, "AES");
        } catch (IllegalArgumentException exception) {
            throw new IllegalStateException("DATA_ENCRYPTION_KEY_BASE64 não é Base64 válido", exception);
        }
    }

    public String encrypt(String plaintext) {
        try {
            var iv = new byte[IV_LENGTH];
            secureRandom.nextBytes(iv);
            var cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.ENCRYPT_MODE, key, new GCMParameterSpec(TAG_LENGTH_BITS, iv));
            var ciphertext = cipher.doFinal(normalize(plaintext).getBytes(StandardCharsets.UTF_8));
            var payload = new byte[iv.length + ciphertext.length];
            System.arraycopy(iv, 0, payload, 0, iv.length);
            System.arraycopy(ciphertext, 0, payload, iv.length, ciphertext.length);
            return Base64.getEncoder().encodeToString(payload);
        } catch (GeneralSecurityException exception) {
            throw new BusinessException("Não foi possível proteger o dado sensível");
        }
    }

    public String decrypt(String encodedPayload) {
        try {
            var payload = Base64.getDecoder().decode(encodedPayload);
            if (payload.length <= IV_LENGTH) {
                throw new GeneralSecurityException("Payload inválido");
            }
            var iv = java.util.Arrays.copyOfRange(payload, 0, IV_LENGTH);
            var ciphertext = java.util.Arrays.copyOfRange(payload, IV_LENGTH, payload.length);
            var cipher = Cipher.getInstance("AES/GCM/NoPadding");
            cipher.init(Cipher.DECRYPT_MODE, key, new GCMParameterSpec(TAG_LENGTH_BITS, iv));
            return new String(cipher.doFinal(ciphertext), StandardCharsets.UTF_8);
        } catch (GeneralSecurityException | IllegalArgumentException exception) {
            throw new BusinessException("Não foi possível acessar o dado sensível");
        }
    }

    public String hashForLookup(String value) {
        try {
            var digest = MessageDigest.getInstance("SHA-256");
            return java.util.HexFormat.of().formatHex(
                    digest.digest(normalize(value).getBytes(StandardCharsets.UTF_8)));
        } catch (GeneralSecurityException exception) {
            throw new IllegalStateException("SHA-256 indisponível", exception);
        }
    }

    public String normalize(String value) {
        return value == null ? "" : value.replaceAll("\\D", "");
    }
}

