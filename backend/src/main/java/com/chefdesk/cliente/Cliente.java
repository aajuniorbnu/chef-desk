package com.chefdesk.cliente;

import com.chefdesk.common.persistence.AuditableEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.LocalDate;

@Entity
@Table(name = "clientes")
public class Cliente extends AuditableEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 120)
    private String nome;
    @Column(nullable = false, unique = true, length = 254)
    private String email;
    @Column(nullable = false, length = 30)
    private String telefone;
    @Column(name = "data_nascimento", nullable = false)
    private LocalDate dataNascimento;
    @Column(name = "pontos_fidelidade", nullable = false)
    private int pontosFidelidade;

    protected Cliente() {}

    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getEmail() { return email; }
    public String getTelefone() { return telefone; }
    public LocalDate getDataNascimento() { return dataNascimento; }
    public int getPontosFidelidade() { return pontosFidelidade; }

    public void update(ClienteRequest request) {
        nome = request.nome().trim();
        email = request.email().trim().toLowerCase(java.util.Locale.ROOT);
        telefone = request.telefone().trim();
        dataNascimento = request.dataNascimento();
    }
}

