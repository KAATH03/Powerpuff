import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // only import RouterModule
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
