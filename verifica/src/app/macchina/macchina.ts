import { Component, Input ,OnInit} from '@angular/core';

@Component({
  selector: 'app-macchina',
  imports: [],
  templateUrl: './macchina.html',
  styleUrl: './macchina.css'
})
export class Macchina {

  @Input() name!: string;
  ngOnInit(){}
} 

