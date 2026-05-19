import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
})
export class DashboardComponent {
  indicadores = [
    { titulo: "Pedidos hoje", valor: "48", detalhe: "12 em preparo" },
    { titulo: "Faturamento", valor: "R$ 8.420", detalhe: "Meta diária 76%" },
    { titulo: "Mesas ativas", valor: "18", detalhe: "6 aguardando conta" },
    { titulo: "Ticket médio", valor: "R$ 92", detalhe: "Alta de 9%" },
  ];

  atalhos = [
    { titulo: "Cadastrar prato", rota: "/pratos/cadastrar", descricao: "Atualize o cardápio do dia" },
    { titulo: "Novo pedido", rota: "/pedidos/cadastrar", descricao: "Registre consumo por mesa" },
    { titulo: "Novo cliente", rota: "/clientes/cadastrar", descricao: "Inclua dados de fidelidade" },
  ];

  operacao = [
    { nome: "Cozinha", status: "Em ritmo alto", progresso: "82%" },
    { nome: "Estoque", status: "Reposição moderada", progresso: "64%" },
    { nome: "Atendimento", status: "Fila controlada", progresso: "71%" },
  ];

  vendasSemana = [
    { dia: "Seg", valor: "R$ 5.8k", altura: "48%" },
    { dia: "Ter", valor: "R$ 7.1k", altura: "58%" },
    { dia: "Qua", valor: "R$ 6.4k", altura: "52%" },
    { dia: "Qui", valor: "R$ 8.9k", altura: "72%" },
    { dia: "Sex", valor: "R$ 12.6k", altura: "100%" },
    { dia: "Sab", valor: "R$ 11.2k", altura: "89%" },
    { dia: "Dom", valor: "R$ 9.4k", altura: "76%" },
  ];

  categorias = [
    { nome: "Pratos principais", valor: "46%", cor: "#f47b14" },
    { nome: "Bebidas", valor: "28%", cor: "#ffbb61" },
    { nome: "Sobremesas", valor: "16%", cor: "#fde68a" },
    { nome: "Entradas", valor: "10%", cor: "#d6d3d1" },
  ];

  resumoPedidos = [
    { origem: "Salão", quantidade: 32, total: "R$ 4.960", status: "Aberto" },
    { origem: "Delivery", quantidade: 11, total: "R$ 1.870", status: "Em rota" },
    { origem: "Balcão", quantidade: 5, total: "R$ 620", status: "Finalizado" },
  ];
}
