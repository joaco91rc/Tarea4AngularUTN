import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-producto-detalle',
  standalone: false,
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  idProducto: string | null = '';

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

  autoSeleccionado: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.idProducto = this.route.snapshot.paramMap.get('id');

    this.autoSeleccionado = this.autos.find(
      auto => auto.id === Number(this.idProducto)
    );
  }
}