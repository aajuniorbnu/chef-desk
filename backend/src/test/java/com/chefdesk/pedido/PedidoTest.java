package com.chefdesk.pedido;

import static org.assertj.core.api.Assertions.assertThat;
import com.chefdesk.prato.Prato;
import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;

class PedidoTest {
    @Test
    void calculatesTotalFromAuthoritativeDishPrices() throws ReflectiveOperationException {
        var constructor = Prato.class.getDeclaredConstructor();
        constructor.setAccessible(true);
        var prato = constructor.newInstance();
        var priceField = Prato.class.getDeclaredField("preco");
        priceField.setAccessible(true);
        priceField.set(prato, new BigDecimal("19.90"));
        var pedido = new Pedido();

        pedido.replaceItems(List.of(new ItemPedido(prato, 3)));

        assertThat(pedido.getTotal()).isEqualByComparingTo("59.70");
    }
}
