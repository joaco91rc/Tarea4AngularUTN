import { Component, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Tarea4AngularUTN');

  sidebarCerrada = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const ultimaRuta = localStorage.getItem('ultimaRuta');

    if (ultimaRuta && window.location.pathname === '/') {
      this.router.navigateByUrl(ultimaRuta);
    }

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        if (event.urlAfterRedirects !== '/') {
          localStorage.setItem('ultimaRuta', event.urlAfterRedirects);
        }
      });
  }

  toggleSidebar(): void {
    this.sidebarCerrada = !this.sidebarCerrada;
  }
}