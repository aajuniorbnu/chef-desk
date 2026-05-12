import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class AppComponent {
  menu = [
    { titulo: "Dashboard", rota: "/" },
    { titulo: "Pratos", rota: "/pratos" },
    { titulo: "Ingredientes", rota: "/ingredientes" },
    { titulo: "Fornecedores", rota: "/fornecedores" },
    { titulo: "Pedidos", rota: "/pedidos" },
    { titulo: "Clientes", rota: "/clientes" },
    { titulo: "Funcionarios", rota: "/funcionarios" },
  ];
}
