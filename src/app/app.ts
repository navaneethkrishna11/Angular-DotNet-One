import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterModule } from '@angular/router';
import { Inventory } from './AppComponents/inventory/inventory';
import { Jobs } from './AppComponents/jobs/jobs'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterModule,Inventory,Jobs],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gadget-shop');
}
