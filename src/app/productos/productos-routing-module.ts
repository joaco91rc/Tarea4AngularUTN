import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductosLista } from './pages/productos-lista/productos-lista';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';

const routes: Routes = [
  { path: '', component: ProductosLista },
  { path: ':id', component: ProductoDetalle }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductosRoutingModule {}