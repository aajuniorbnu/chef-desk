import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class AppComponent {
  constructor(readonly auth: AuthService) {}
  sidebarRecolhida = signal(false);

  alternarSidebar(): void {
    this.sidebarRecolhida.update((recolhida) => !recolhida);
  }

  menu = [
    {
      titulo: "Dashboard",
      rota: "/",
      iconPath: "M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z",
    },
    {
      titulo: "Pratos",
      rota: "/pratos",
      iconPath: "M4 3h2v8a3 3 0 0 1-2 2.83V21H2v-7.17A3 3 0 0 1 0 11V3h2v8h1V3h1Zm7 0h2v18h-2v-7H9.5A3.5 3.5 0 0 1 6 10.5v-4A3.5 3.5 0 0 1 9.5 3H11Zm8 0h2v18h-2v-7h-2V3h2Z",
    },
    {
      titulo: "Ingredientes",
      rota: "/ingredientes",
      iconPath: "M12 2a7 7 0 0 0-7 7c0 4.86 7 13 7 13s7-8.14 7-13a7 7 0 0 0-7-7Zm0 10.5A3.5 3.5 0 1 1 12 5a3.5 3.5 0 0 1 0 7.5Z",
    },
    {
      titulo: "Fichas técnicas",
      rota: "/custos",
      iconPath: "M4 4h16v4H4V4Zm0 6h7v10H4V10Zm9 0h7v4h-7v-4Zm0 6h7v4h-7v-4Z",
    },
    {
      titulo: "Fornecedores",
      rota: "/fornecedores",
      iconPath: "M3 6h11v8h2.5L19 17h2v2h-3a3 3 0 0 1-6 0H8a3 3 0 0 1-6 0H1V8a2 2 0 0 1 2-2Zm13 2v4h2.5L16 8ZM5 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm10 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    },
    {
      titulo: "Pedidos",
      rota: "/pedidos",
      iconPath: "M6 2h12v20H6a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3Zm1 5h8V5H7v2Zm0 5h8v-2H7v2Zm0 5h5v-2H7v2Z",
    },
    {
      titulo: "Clientes",
      rota: "/clientes",
      iconPath: "M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0Zm-12 9a8 8 0 0 1 16 0v1H4v-1Zm15-10a3 3 0 0 0-2.1-2.86 6 6 0 0 1 0 5.72A3 3 0 0 0 19 10Zm1.5 9H22v-1a6 6 0 0 0-4.1-5.7 6 6 0 0 1 2.6 6.7Z",
    },
    {
      titulo: "Funcionários",
      rota: "/funcionarios",
      iconPath: "M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm-8 9a8 8 0 0 1 16 0v1H4v-1Zm14.5-8.5 1.4 1.4-2.9 2.9-1.4-1.4 2.9-2.9Z",
    },
  ];
}
