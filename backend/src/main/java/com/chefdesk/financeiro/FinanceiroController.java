package com.chefdesk.financeiro;

import com.chefdesk.ingrediente.CompraRepository;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController @RequestMapping("/api/v1/restaurante/financeiro")
public class FinanceiroController {
    private final RecebimentoRepository recebimentos;
    private final CompraRepository compras;
    private final FinanceiroEventos eventos;
    public FinanceiroController(CompraRepository compras, FinanceiroEventos eventos, RecebimentoRepository recebimentos) { this.recebimentos = recebimentos; this.compras = compras; this.eventos = eventos; }
    @GetMapping @Transactional(readOnly = true)
    public FinanceiroResumo resumo() { return FinanceiroResumo.from(compras.findByRecebidoTrueOrderByDataDescIdDesc(), recebimentos.findAllByOrderByConfirmadoEmDesc()); }
    @GetMapping(value = "/eventos", produces = "text/event-stream")
    public SseEmitter eventos() { return eventos.conectar(); }
}
