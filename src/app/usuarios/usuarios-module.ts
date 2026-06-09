import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsuariosRoutingModule } from './usuarios-routing-module';
import { UsuariosLista } from './pages/usuarios-lista/usuarios-lista';

@NgModule({
  declarations: [UsuariosLista],
  imports: [CommonModule, UsuariosRoutingModule],
})
export class UsuariosModule {}
