import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CountdownTimerComponent } from './countdown-timer/countdown-timer';
import { ShoppingCartComponent } from './shopping-cart/shopping-cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CountdownTimerComponent, ShoppingCartComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}