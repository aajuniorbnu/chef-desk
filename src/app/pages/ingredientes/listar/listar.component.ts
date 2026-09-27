import { Component, OnInit, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { FornecedorService } from '../../../service/fornecedor.service';
import { FornecedorResponse } from '../../../models/fornecedor.model';
import { CompraRequest, CompraResponse } from '../../../models/ingrediente.model';
import { RouterLink } from '@angular/router';
import { IngredienteResponse } from '../../../models/ingrediente.model';
import { IngredienteService } from '../../../service/ingrediente.service';

@Component({
  selector: 'app-ingrediente-listar',
  standalone: true,
  imports: [RouterLink, FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './listar.html',
})
export class IngredienteListarComponent implements OnInit {
  itens = signal<IngredienteResponse[]>([]);

  fornecedores = signal<FornecedorResponse[]>([]);
  selecionado = signal<IngredienteResponse | null>(null);
  historico = signal<CompraResponse[]>([]);
  salvando = signal(false);
  erroCompra = signal('');
  compra: CompraRequest = { fornecedorId: 0, data: '', referencia: '', quantidade: 1, valorTotal: 0 };

  constructor(private ingredienteService: IngredienteService, private fornecedorService: FornecedorService) {}

  abrirCompras(item: IngredienteResponse) {
    this.selecionado.set(item);
    this.erroCompra.set('');
    this.historico.set([]);
    const agora = new Date();
    const data = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
    this.compra = { fornecedorId: item.fornecedorId, data, referencia: '', quantidade: 1, valorTotal: 0 };
    this.fornecedorService.listar().subscribe({ next: dados => this.fornecedores.set(dados), error: () => this.erroCompra.set('Não foi possível carregar os fornecedores.') });
    this.carregarHistorico(item.id);
  }

  carregarHistorico(id: number) {
    this.ingredienteService.compras(id).subscribe({ next: dados => this.historico.set(dados), error: () => this.erroCompra.set('Não foi possível carregar o histórico.') });
  }

  receberCompra(compraId: number, pagarAgora = false) {
    const item = this.selecionado();
    if (!item || this.salvando()) return;
    this.salvando.set(true);
    this.erroCompra.set('');
    this.ingredienteService.receberCompra(item.id, compraId, pagarAgora).pipe(finalize(() => this.salvando.set(false))).subscribe({
      next: () => { this.carregarDados(); this.carregarHistorico(item.id); },
      error: erro => this.erroCompra.set(erro.error?.message || 'Não foi possível confirmar o recebimento.')
    });
  }

  pagarCompra(compraId: number) {
    const item = this.selecionado();
    if (!item || this.salvando()) return;
    this.salvando.set(true);
    this.erroCompra.set('');
    this.ingredienteService.pagarCompra(item.id, compraId).pipe(finalize(() => this.salvando.set(false))).subscribe({
      next: () => this.carregarHistorico(item.id),
      error: erro => this.erroCompra.set(erro.error?.message || 'Não foi possível registrar o pagamento.')
    });
  }

  salvarCompra() {
    const item = this.selecionado();
    if (!item || this.salvando()) return;
    this.salvando.set(true);
    this.erroCompra.set('');
    this.ingredienteService.registrarCompra(item.id, this.compra).pipe(finalize(() => this.salvando.set(false))).subscribe({
      next: () => { this.carregarDados(); this.carregarHistorico(item.id); this.compra = { ...this.compra, referencia: '', quantidade: 1, valorTotal: 0 }; },
      error: erro => this.erroCompra.set(erro.error?.message || 'Não foi possível registrar a compra.')
    });
  }

  ngOnInit() {
    this.carregarDados();
  }

  carregarDados() {
    this.ingredienteService.listar().subscribe({
      next: (dados) => {
        this.itens.set(dados);
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao listar os ingredientes:" + erro);
        this.itens.set([]);
      },
    });
  }

  excluir(id: number) {
    if (!confirm("Deseja realmente excluir este ingrediente?")) {
      return;
    }

    this.ingredienteService.excluir(id).subscribe({
      next: () => {
        alert("Ingrediente excluído com sucesso");
        this.carregarDados();
      },
      error: (erro) => {
        console.error("Ocorreu um erro ao tentar excluir o ingrediente:" + erro);
        alert("Não foi possível excluir o ingrediente");
      },
    });
  }
}
