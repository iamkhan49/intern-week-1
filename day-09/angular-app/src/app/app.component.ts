import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink],
  template: `
    <header><h1>Facility Inspection Dashboard</h1>
      <nav>
        <a routerLink="/">Dashboard</a> |
        <a routerLink="/facilities">Facilities</a> |
        <a routerLink="/inspections/new">New Inspection</a> |
        <a routerLink="/inspections/history">History</a>
      </nav></header>
    <main><router-outlet /></main>`,
  styles: [`header{background:#7a1f2b;color:#fff;padding:1rem} header a{color:#ffd9a0} main{padding:1rem;max-width:1000px;margin:auto}`],
})
export class AppComponent {}
