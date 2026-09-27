package com.chefdesk.financeiro;

import org.junit.jupiter.api.Test;
import org.springframework.context.annotation.*;
import org.springframework.transaction.annotation.EnableTransactionManagement;
import org.springframework.transaction.support.*;
import org.springframework.transaction.TransactionDefinition;
import static org.mockito.Mockito.*;

class FinanceiroEventosTest {
    @Configuration @EnableTransactionManagement
    static class Config {
        @Bean FinanceiroEventos eventos() { return spy(new FinanceiroEventos()); }
        @Bean AbstractPlatformTransactionManager transactionManager() {
            return new AbstractPlatformTransactionManager() {
                protected Object doGetTransaction() { return new Object(); }
                protected void doBegin(Object tx, TransactionDefinition definition) {}
                protected void doCommit(DefaultTransactionStatus status) {}
                protected void doRollback(DefaultTransactionStatus status) {}
            };
        }
    }
    @Test void enviaAtualizacaoSomenteDepoisDoCommit() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var eventos = context.getBean(FinanceiroEventos.class);
            var tx = new TransactionTemplate(context.getBean(AbstractPlatformTransactionManager.class));
            tx.executeWithoutResult(status -> {
                context.publishEvent(new FinanceiroAlterado());
                verify(eventos, never()).alterado(any());
            });
            verify(eventos).alterado(any());
        }
    }
    @Test void naoEnviaAtualizacaoQuandoOperacaoFalha() {
        try (var context = new AnnotationConfigApplicationContext(Config.class)) {
            var eventos = context.getBean(FinanceiroEventos.class);
            var tx = new TransactionTemplate(context.getBean(AbstractPlatformTransactionManager.class));
            tx.executeWithoutResult(status -> {
                context.publishEvent(new FinanceiroAlterado());
                status.setRollbackOnly();
            });
            verify(eventos, never()).alterado(any());
        }
    }
}
