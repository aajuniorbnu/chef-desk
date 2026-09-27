package com.chefdesk.ingrediente;

import com.chefdesk.fornecedor.Fornecedor;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;

@Entity @Table(name = "compras_ingrediente")
public class CompraIngrediente {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "ingrediente_id") private Ingrediente ingrediente;
    @ManyToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "fornecedor_id") private Fornecedor fornecedor;
    @Column(nullable = false) private LocalDate data;
    @Column(nullable = false, length = 80) private String referencia;
    @Column(nullable = false, precision = 14, scale = 3) private BigDecimal quantidade;
    @Column(name = "valor_total", nullable = false, precision = 14, scale = 2) private BigDecimal valorTotal;
    @Column(nullable = false) private boolean recebido;
    @Column(name = "pago_em") private java.time.Instant pagoEm;
    public java.time.Instant getPagoEm() { return pagoEm; }
    public Ingrediente getIngrediente() { return ingrediente; }
    public void pagar() {
        if (!recebido) throw new com.chefdesk.common.error.BusinessException("Confirme o recebimento antes de registrar o pagamento.");
        if (pagoEm == null) pagoEm = java.time.Instant.now();
    }
    public boolean isRecebido() { return recebido; }
    public void receber() { recebido = true; }
    protected CompraIngrediente() {}
    CompraIngrediente(Ingrediente ingrediente, Fornecedor fornecedor, CompraRequest r) {
        this.ingrediente = ingrediente; this.fornecedor = fornecedor; data = r.data();
        referencia = r.referencia().trim(); quantidade = r.quantidade(); valorTotal = r.valorTotal();
    }
    public Long getId() { return id; }
    public Fornecedor getFornecedor() { return fornecedor; }
    public LocalDate getData() { return data; }
    public String getReferencia() { return referencia; }
    public BigDecimal getQuantidade() { return quantidade; }
    public BigDecimal getValorTotal() { return valorTotal; }
    public BigDecimal custoUnitario() { return valorTotal.divide(quantidade, 6, RoundingMode.HALF_UP); }
}
