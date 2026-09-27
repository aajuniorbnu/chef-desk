import { Component, OnInit, DestroyRef, inject, computed, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IngredienteResponse } from '../../../models/ingrediente.model';
import { PratoResponse } from '../../../models/prato.model';
import { IngredienteService } from '../../../service/ingrediente.service';
import { PratoService } from '../../../service/prato.service';

interface ItemReceita {
  ingredienteId: number;
  quantidadeUsada: number;
}

interface ReceitaCalculada {
  item: ItemReceita;
  ingrediente?: IngredienteResponse;
  custoUnitario: number;
  custo: number;
}

@Component({
  selector: 'app-calculadora-custos',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './calculadora.html',
})
export class CalculadoraCustosComponent implements OnInit {
  ingredientes = signal<IngredienteResponse[]>([]);
  pratos = signal<PratoResponse[]>([]);
  carregando = signal(true);
  erro = signal('');

  nomeItem = signal('Novo prato ou drink');
  categoria = signal('Prato');
  precoVenda = signal(0);
  porcoes = signal(1);
  desperdicioPercentual = signal(5);
  markupPercentual = signal(180);
  itensReceita = signal<ItemReceita[]>([
    {
      ingredienteId: 0,
      quantidadeUsada: 0,
    },
  ]);

  itensCalculados = computed<ReceitaCalculada[]>(() =>
    this.itensReceita().map((item) => {
      const ingrediente = this.ingredientes().find((opcao) => opcao.id === item.ingredienteId);
      const custoUnitario = this.custoUnitarioIngrediente(ingrediente);
      const custo = custoUnitario * this.numeroSeguro(item.quantidadeUsada);

      return {
        item,
        ingrediente,
        custoUnitario,
        custo,
      };
    })
  );

  subtotalReceita = computed(() =>
    this.itensCalculados().reduce((total, item) => total + item.custo, 0)
  );

  custoComDesperdicio = computed(() => {
    const fatorDesperdicio = 1 + this.numeroSeguro(this.desperdicioPercentual()) / 100;
    return this.subtotalReceita() * fatorDesperdicio;
  });

  custoPorPorcao = computed(() =>
    this.custoComDesperdicio() / Math.max(this.numeroSeguro(this.porcoes()), 1)
  );

  precoSugerido = computed(() => {
    const fatorMarkup = 1 + this.numeroSeguro(this.markupPercentual()) / 100;
    return this.custoPorPorcao() * fatorMarkup;
  });

  margemAtual = computed(() => {
    const precoVenda = this.numeroSeguro(this.precoVenda());

    if (precoVenda <= 0) {
      return 0;
    }

    return ((precoVenda - this.custoPorPorcao()) / precoVenda) * 100;
  });

  resumoPratos = computed(() =>
    this.pratos().map((prato) => {
      const ingredientes = this.ingredientes().filter((ingrediente) =>
        prato.ingredientesIds?.includes(ingrediente.id)
      );
      const custo = ingredientes.reduce(
        (total, ingrediente) => total + this.custoUnitarioIngrediente(ingrediente),
        0
      );
      const margem = prato.preco > 0 ? ((prato.preco - custo) / prato.preco) * 100 : 0;

      return {
        ...prato,
        ingredientes,
        custo,
        margem,
      };
    })
  );

  constructor(
    private ingredienteService: IngredienteService,
    private pratoService: PratoService
  ) {}

  private readonly destroyRef = inject(DestroyRef);
  ngOnInit() {
    this.carregarDados();
    this.ingredienteService.compraRecebida$.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.carregarDados());
  }

  carregarDados() {
    this.carregando.set(true);
    this.erro.set('');

    this.ingredienteService.listar().subscribe({
      next: (ingredientes) => {
        this.ingredientes.set(ingredientes);
        this.carregarPratos();
      },
      error: (erro) => {
        console.error('Ocorreu um erro ao listar ingredientes:' + erro);
        this.erro.set('Não foi possível carregar os ingredientes.');
        this.carregando.set(false);
      },
    });
  }

  carregarPratos() {
    this.pratoService.listar().subscribe({
      next: (pratos) => {
        this.pratos.set(pratos);
        this.carregando.set(false);
      },
      error: (erro) => {
        console.error('Ocorreu um erro ao listar pratos:' + erro);
        this.pratos.set([]);
        this.erro.set('Ingredientes carregados, mas não foi possível carregar os pratos.');
        this.carregando.set(false);
      },
    });
  }

  atualizarNome(valor: string) {
    this.nomeItem.set(valor);
  }

  atualizarCategoria(valor: string) {
    this.categoria.set(valor);
  }

  atualizarNumero(campo: 'precoVenda' | 'porcoes' | 'desperdicioPercentual' | 'markupPercentual', valor: string) {
    const numero = Number(valor);

    if (campo === 'precoVenda') {
      this.precoVenda.set(numero);
      return;
    }

    if (campo === 'porcoes') {
      this.porcoes.set(numero);
      return;
    }

    if (campo === 'desperdicioPercentual') {
      this.desperdicioPercentual.set(numero);
      return;
    }

    this.markupPercentual.set(numero);
  }

  atualizarItem(index: number, campo: keyof ItemReceita, valor: string) {
    const numero = Number(valor);

    this.itensReceita.update((itens) =>
      itens.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [campo]: numero,
            }
          : item
      )
    );
  }

  adicionarIngrediente() {
    this.itensReceita.update((itens) => [
      ...itens,
      {
        ingredienteId: 0,
        quantidadeUsada: 0,
      },
    ]);
  }

  removerIngrediente(index: number) {
    this.itensReceita.update((itens) =>
      itens.length === 1 ? itens : itens.filter((_, itemIndex) => itemIndex !== index)
    );
  }

  carregarPratoNaCalculadora(prato: PratoResponse) {
    this.nomeItem.set(prato.nome);
    this.categoria.set(prato.categoria || 'Prato');
    this.precoVenda.set(prato.preco);
    this.porcoes.set(1);
    this.itensReceita.set(
      prato.ingredientesIds?.length
        ? prato.ingredientesIds.map((ingredienteId) => ({
            ingredienteId,
            quantidadeUsada: 1,
          }))
        : [
            {
              ingredienteId: 0,
              quantidadeUsada: 0,
            },
          ]
    );
  }

  custoUnitarioIngrediente(ingrediente?: IngredienteResponse): number {
    return ingrediente?.custoUnitarioAtual ?? 0;
  }

  formatarMoeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(Number.isFinite(valor) ? valor : 0);
  }

  formatarPercentual(valor: number): string {
    return `${(Number.isFinite(valor) ? valor : 0).toFixed(1)}%`;
  }

  private numeroSeguro(valor: number): number {
    return Number.isFinite(valor) ? valor : 0;
  }
}
