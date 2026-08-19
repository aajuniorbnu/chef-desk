import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ClienteCadastrarComponent } from './pages/clientes/cadastrar/cadastrar.component';
import { ClienteEditarComponent } from './pages/clientes/editar/editar.component';
import { ClienteListarComponent } from './pages/clientes/listar/listar.component';
import { FornecedorCadastrarComponent } from './pages/fornecedores/cadastrar/cadastrar.component';
import { FornecedorEditarComponent } from './pages/fornecedores/editar/editar.component';
import { FornecedorListarComponent } from './pages/fornecedores/listar/listar.component';
import { FuncionarioCadastrarComponent } from './pages/funcionarios/cadastrar/cadastrar.component';
import { FuncionarioEditarComponent } from './pages/funcionarios/editar/editar.component';
import { FuncionarioListarComponent } from './pages/funcionarios/listar/listar.component';
import { IngredienteCadastrarComponent } from './pages/ingredientes/cadastrar/cadastrar.component';
import { IngredienteEditarComponent } from './pages/ingredientes/editar/editar.component';
import { IngredienteListarComponent } from './pages/ingredientes/listar/listar.component';
import { PedidoCadastrarComponent } from './pages/pedidos/cadastrar/cadastrar.component';
import { PedidoEditarComponent } from './pages/pedidos/editar/editar.component';
import { PedidoListarComponent } from './pages/pedidos/listar/listar.component';
import { PratoCadastrarComponent } from './pages/pratos/cadastrar/cadastrar.component';
import { PratoEditarComponent } from './pages/pratos/editar/editar.component';
import { PratoListarComponent } from './pages/pratos/listar/listar.component';
import { CalculadoraCustosComponent } from './pages/custos/calculadora/calculadora.component';
import { LoginComponent } from './pages/login/login.component';
import { anonymousGuard, authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [anonymousGuard] },
  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'pratos', component: PratoListarComponent, canActivate: [authGuard] },
  { path: 'pratos/cadastrar', component: PratoCadastrarComponent, canActivate: [authGuard] },
  { path: 'pratos/editar/:id', component: PratoEditarComponent, canActivate: [authGuard] },
  { path: 'custos', component: CalculadoraCustosComponent, canActivate: [authGuard] },
  { path: 'ingredientes', component: IngredienteListarComponent, canActivate: [authGuard] },
  { path: 'ingredientes/cadastrar', component: IngredienteCadastrarComponent, canActivate: [authGuard] },
  { path: 'ingredientes/editar/:id', component: IngredienteEditarComponent, canActivate: [authGuard] },
  { path: 'fornecedores', component: FornecedorListarComponent, canActivate: [authGuard] },
  { path: 'fornecedores/cadastrar', component: FornecedorCadastrarComponent, canActivate: [authGuard] },
  { path: 'fornecedores/editar/:id', component: FornecedorEditarComponent, canActivate: [authGuard] },
  { path: 'pedidos', component: PedidoListarComponent, canActivate: [authGuard] },
  { path: 'pedidos/cadastrar', component: PedidoCadastrarComponent, canActivate: [authGuard] },
  { path: 'pedidos/editar/:id', component: PedidoEditarComponent, canActivate: [authGuard] },
  { path: 'clientes', component: ClienteListarComponent, canActivate: [authGuard] },
  { path: 'clientes/cadastrar', component: ClienteCadastrarComponent, canActivate: [authGuard] },
  { path: 'clientes/editar/:id', component: ClienteEditarComponent, canActivate: [authGuard] },
  { path: 'funcionarios', component: FuncionarioListarComponent, canActivate: [authGuard] },
  { path: 'funcionarios/cadastrar', component: FuncionarioCadastrarComponent, canActivate: [authGuard] },
  { path: 'funcionarios/editar/:id', component: FuncionarioEditarComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
