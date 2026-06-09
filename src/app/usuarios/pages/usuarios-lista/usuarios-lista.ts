import { Component } from '@angular/core';

@Component({
  selector: 'app-usuarios-lista',
  standalone: false,
  templateUrl: './usuarios-lista.html',
  styleUrl: './usuarios-lista.css'
})
export class UsuariosLista {

  clientes = [
    {
      nombre: 'Cristiano Ronaldo',
      foto: 'assets/clientes/cr7.jpeg',
      pais: 'Portugal',
      interes: 'Ferrari LaFerrari',
      nivel: 'Cliente VIP'
    },
    {
      nombre: 'Lionel Messi',
      foto: 'assets/clientes/messi.jpeg',
      pais: 'Argentina',
      interes: 'Ferrari 335 S Spider Scaglietti',
      nivel: 'Coleccionista'
    },
    {
      nombre: 'Lewis Hamilton',
      foto: 'assets/clientes/hamilton.jpeg',
      pais: 'Reino Unido',
      interes: 'Ferrari Testarossa',
      nivel: 'Piloto Ferrari'
    },
    {
      nombre: 'Charles Leclerc',
      foto: 'assets/clientes/leclerc.jpeg',
      pais: 'Mónaco',
      interes: 'Ferrari Daytona SP3',
      nivel: 'Piloto Ferrari'
    },
    {
      nombre: 'Alain Prost',
      foto: 'assets/clientes/prost.jpeg',
      pais: 'Francia',
      interes: 'Ferrari F40',
      nivel: 'Leyenda F1'
    },
    {
      nombre: 'David Beckham',
      foto: 'assets/clientes/beckham.jpeg',
      pais: 'Reino Unido',
      interes: 'Ferrari 360 Spider',
      nivel: 'Coleccionista Premium'
    }
  ];
}