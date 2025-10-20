import { Component } from '@angular/core';
import { Macchina } from '../macchina/macchina';

@Component({
  selector: 'app-container',
  imports: [Macchina],
  templateUrl: './container.html',
  styleUrl: './container.css'
})
export class Container {
  lista = [
    "Toyota Corolla",
    "Honda Civic",
    "Ford Mustang",
    "Chevrolet Camaro",
    "BMW Serie 3",
    "Audi A4",
    "Mercedes-Benz Clase C",
    "Volkswagen Golf",
    "Tesla Model S",
    "Nissan Altima"
]
}
