import { Component } from '@angular/core';

@Component({
  selector: 'app-process',
  templateUrl: './process.html',
})
export class ProcessComponent {
  readonly steps = [
    { number: '01', title: 'Nos contás', description: 'Compartinos tu idea, para quién es y qué te gustaría crear.' },
    { number: '02', title: 'La diseñamos', description: 'Preparamos una propuesta con tu estilo y todos tus detalles.' },
    { number: '03', title: 'La aprobás', description: 'Te mostramos cómo queda. Ajustamos lo que haga falta antes de empezar.' },
    { number: '04', title: 'La hacemos realidad', description: 'Producimos tu pieza con dedicación y te avisamos cuando esté lista.' },
  ];
}
