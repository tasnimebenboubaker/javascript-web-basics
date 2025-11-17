import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-task-manager',
  imports: [CommonModule],
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.css',
})
export class TaskManager {
 taches: {description: string, statut: boolean, priorite: string}[] = [];

 taches2: {description: string, statut: boolean, priorite: string}[] = [
    { description: 'Faire les courses', statut: false, priorite: 'haute' },
    { description: 'Répondre aux emails', statut: true, priorite: 'moyenne' },
    { description: 'Faire du sport', statut: false, priorite: 'basse' }
  ];
  getPriorityColor(priorite: string): string {
    switch(priorite) {
      case 'haute': return 'red';
      case 'moyenne': return 'orange';
      case 'basse': return 'green';
      default: return 'black';
    }
  }

  toggleStatut(tache: any) {
    tache.statut = !tache.statut;
  }
}
