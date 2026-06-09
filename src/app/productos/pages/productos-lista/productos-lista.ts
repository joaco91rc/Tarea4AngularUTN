import { Component } from '@angular/core';

@Component({
  selector: 'app-productos-lista',
  standalone: false,
  templateUrl: './productos-lista.html',
  styleUrl: './productos-lista.css'
})
export class ProductosLista {
  autos = [
  {
    id: 1,
    modelo: 'Ferrari LaFerrari',
    duenio: 'Cristiano Ronaldo',
    anio: 2014,
    precio: 'USD 4.000.000',
    motor: 'V12 Híbrido',
    imagen: 'assets/autos/ferrariCR7.jpeg'
  },
  {
    id: 2,
    modelo: 'Ferrari 335 S Spider Scaglietti',
    duenio: 'Lionel Messi',
    anio: 1957,
    precio: 'USD 36.000.000',
    motor: 'V12 4.0L',
    imagen: 'assets/autos/ferrariMessi.jpeg'
  },
  {
    id: 3,
    modelo: 'Ferrari F40',
    duenio: 'Alain Prost',
    anio: 1987,
    precio: 'USD 2.500.000',
    motor: 'V8 Twin Turbo',
    imagen: 'assets/autos/ferrariProst.jpeg'
  },
  {
    id: 4,
    modelo: 'Ferrari Testarossa',
    duenio: 'Lewis Hamilton',
    anio: 1984,
    precio: 'USD 350.000',
    motor: 'Flat-12',
    imagen: 'assets/autos/ferrariHamilton.jpeg'
  },
  {
    id: 5,
    modelo: 'Ferrari Daytona SP3',
    duenio: 'Charles Leclerc',
    anio: 2022,
    precio: 'USD 2.250.000',
    motor: 'V12 6.5L',
    imagen: 'assets/autos/ferrariLeclerc.jpeg'
  },
  {
  id: 6,
  modelo: 'Ferrari 360 Spider',
  duenio: 'David Beckham',
  anio: 2001,
  precio: 'USD 180.000',
  motor: 'V8 3.6L',
  imagen: 'assets/autos/ferrariBeckham.jpeg'
}
];
}