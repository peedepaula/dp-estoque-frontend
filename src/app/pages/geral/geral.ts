import { Component } from '@angular/core';
import { Nav } from '../../layout/nav/nav';
import { ModeloCard } from '../../layout/modelo-card/modelo-card';

@Component({
  selector: 'app-geral',
  imports: [Nav, ModeloCard],
  templateUrl: './geral.html',
  styleUrl: './geral.scss',
})
export class Geral {}
