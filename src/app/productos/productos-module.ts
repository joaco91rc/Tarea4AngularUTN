import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductosRoutingModule } from './productos-routing-module';
import { ProductosLista } from './pages/productos-lista/productos-lista';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';

@NgModule({
  declarations: [ProductosLista, ProductoDetalle],
  imports: [CommonModule, ProductosRoutingModule],
})
export class ProductosModule {}
