package com.chefdesk.financeiro;

import com.chefdesk.pedido.Pedido;
import com.chefdesk.common.error.BusinessException;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;

@Entity @Table(name = "recebimentos_pedido")
public class RecebimentoPedido {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY) private Long id;
    @OneToOne(fetch = FetchType.LAZY, optional = false) @JoinColumn(name = "pedido_id", unique = true) private Pedido pedido;
    @Enumerated(EnumType.STRING) @Column(name = "forma_pagamento", nullable = false, length = 20) private FormaPagamento formaPagamento;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal bruto;
    @Column(name = "taxa_cartao", nullable = false, precision = 14, scale = 2) private BigDecimal taxaCartao;
    @Column(name = "custo_delivery", nullable = false, precision = 14, scale = 2) private BigDecimal custoDelivery;
    @Column(nullable = false, precision = 14, scale = 2) private BigDecimal liquido;
    @Column(name = "confirmado_em", nullable = false) private Instant confirmadoEm;
    @Column(name = "recebido_em") private Instant recebidoEm;
    protected RecebimentoPedido() {}
    public RecebimentoPedido(Pedido pedido, FormaPagamento forma) {
        if ("CANCELADO".equals(pedido.getStatus())) throw new BusinessException("Pedido cancelado não pode receber pagamento.");
        this.pedido = pedido; this.formaPagamento = java.util.Objects.requireNonNull(forma);
        bruto = pedido.getTotal().setScale(2, RoundingMode.HALF_UP);
        taxaCartao = forma == FormaPagamento.CARTAO && !pedido.isDelivery() ? percentual("0.04") : BigDecimal.ZERO.setScale(2);
        custoDelivery = pedido.isDelivery() ? percentual("0.20") : BigDecimal.ZERO.setScale(2);
        liquido = bruto.subtract(taxaCartao).subtract(custoDelivery);
        confirmadoEm = Instant.now();
        if (forma != FormaPagamento.CARTAO) recebidoEm = confirmadoEm;
    }
    private BigDecimal percentual(String taxa) { return bruto.multiply(new BigDecimal(taxa)).setScale(2, RoundingMode.HALF_UP); }
    public void confirmarRepasse() {
        if (formaPagamento != FormaPagamento.CARTAO) throw new BusinessException("Pix e dinheiro já entram no caixa ao confirmar o pagamento.");
        if (recebidoEm == null) recebidoEm = Instant.now();
    }
    public Long getId() { return id; }
    public Pedido getPedido() { return pedido; }
    public FormaPagamento getFormaPagamento() { return formaPagamento; }
    public BigDecimal getBruto() { return bruto; }
    public BigDecimal getTaxaCartao() { return taxaCartao; }
    public BigDecimal getCustoDelivery() { return custoDelivery; }
    public BigDecimal getLiquido() { return liquido; }
    public Instant getConfirmadoEm() { return confirmadoEm; }
    public Instant getRecebidoEm() { return recebidoEm; }
}
