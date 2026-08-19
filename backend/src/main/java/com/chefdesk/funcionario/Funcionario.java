package com.chefdesk.funcionario;

import com.chefdesk.common.persistence.AuditableEntity;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity @Table(name = "funcionarios")
public class Funcionario extends AuditableEntity {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @Column(nullable = false, length = 120) private String nome;
    @Column(name = "cpf_encrypted", nullable = false, columnDefinition = "text") private String cpfEncrypted;
    @Column(name = "cpf_hash", nullable = false, unique = true, length = 64) private String cpfHash;
    @Column(nullable = false, unique = true, length = 254) private String email;
    @Column(nullable = false, length = 80) private String cargo;
    @Column(nullable = false, length = 50) private String turno;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal salario;
    @Column(name = "data_admissao", nullable = false) private LocalDate dataAdmissao;
    @Column(nullable = false) private boolean ativo;

    protected Funcionario() {}
    public Long getId() { return id; } public String getNome() { return nome; }
    public String getCpfEncrypted() { return cpfEncrypted; } public String getEmail() { return email; }
    public String getCargo() { return cargo; } public String getTurno() { return turno; }
    public BigDecimal getSalario() { return salario; } public LocalDate getDataAdmissao() { return dataAdmissao; }
    public boolean isAtivo() { return ativo; }
    public void update(FuncionarioRequest r, String encrypted, String hash) {
        nome = r.nome().trim(); cpfEncrypted = encrypted; cpfHash = hash;
        email = r.email().trim().toLowerCase(java.util.Locale.ROOT); cargo = r.cargo().trim();
        turno = r.turno().trim(); salario = r.salario(); dataAdmissao = r.dataAdmissao(); ativo = r.ativo();
    }
}

