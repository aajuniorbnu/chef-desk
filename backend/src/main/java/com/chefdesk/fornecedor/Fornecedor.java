package com.chefdesk.fornecedor;

import com.chefdesk.common.persistence.AuditableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "fornecedores")
public class Fornecedor extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(name = "cnpj_encrypted", nullable = false, columnDefinition = "text") private String cnpjEncrypted;
    @Column(name = "cnpj_hash", nullable = false, unique = true, length = 64) private String cnpjHash;
    @Column(nullable = false, length = 254) private String email;
    @Column(nullable = false, length = 30) private String telefone;
    @Column(nullable = false, length = 100) private String cidade;
    @Column(nullable = false, length = 2) private String estado;
    @Column(nullable = false, length = 80) private String categoria;
    @Column(nullable = false) private boolean ativo;

    protected Fornecedor() {}
    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getCnpjEncrypted() { return cnpjEncrypted; }
    public String getEmail() { return email; }
    public String getTelefone() { return telefone; }
    public String getCidade() { return cidade; }
    public String getEstado() { return estado; }
    public String getCategoria() { return categoria; }
    public boolean isAtivo() { return ativo; }

    public void update(FornecedorRequest request, String encrypted, String hash) {
        nome = request.nome().trim(); cnpjEncrypted = encrypted; cnpjHash = hash;
        email = request.email().trim().toLowerCase(java.util.Locale.ROOT);
        telefone = request.telefone().trim(); cidade = request.cidade().trim();
        estado = request.estado().trim().toUpperCase(java.util.Locale.ROOT);
        categoria = request.categoria().trim(); ativo = request.ativo();
    }
}

