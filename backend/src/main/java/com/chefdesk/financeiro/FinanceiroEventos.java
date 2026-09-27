package com.chefdesk.financeiro;

import java.io.IOException;
import java.util.concurrent.CopyOnWriteArrayList;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionalEventListener;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Component
public class FinanceiroEventos {
    private final CopyOnWriteArrayList<SseEmitter> assinantes = new CopyOnWriteArrayList<>();
    public SseEmitter conectar() {
        var emitter = new SseEmitter(60000L);
        assinantes.add(emitter);
        emitter.onCompletion(() -> assinantes.remove(emitter));
        emitter.onTimeout(() -> { assinantes.remove(emitter); emitter.complete(); });
        emitter.onError(error -> assinantes.remove(emitter));
        enviar(emitter);
        return emitter;
    }
    @TransactionalEventListener
    public void alterado(FinanceiroAlterado evento) { assinantes.forEach(this::enviar); }
    private void enviar(SseEmitter emitter) {
        try { emitter.send(SseEmitter.event().name("financeiro").data("atualizar")); }
        catch (IOException | IllegalStateException e) { assinantes.remove(emitter); emitter.completeWithError(e); }
    }
}
