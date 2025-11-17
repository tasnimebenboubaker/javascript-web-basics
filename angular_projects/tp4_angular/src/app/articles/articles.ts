import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-articles',
  imports: [CommonModule,FormsModule],
  templateUrl: './articles.html',
  styleUrl: './articles.css',
})
export class Articles {
  
  articles = [
    { titre: 'Article 1', contenu: `Contenu de l'article 1`, importance: 'élevée' },
    { titre: 'Article 2', contenu: `Contenu de l'article 2`, importance: 'moyenne' },
    { titre: 'Article 3', contenu: `Contenu de l'article 3`, importance: 'faible' }
  ];

  // Propriétés pour capturer les valeurs des nouveaux articles
  newTitle = '';
  newContent = '';
  newImportance = ''; // Propriété manquante

  // Méthode pour ajouter un nouvel article
  addArticle() {
    if (this.newTitle && this.newContent) {
      this.articles.push({
        titre: this.newTitle,
        contenu: this.newContent,
        importance: this.newImportance, // Correction de la faute de frappe
      });
      // Réinitialisation des champs
      this.newTitle = '';
      this.newContent = '';
      this.newImportance = '';
    }
  }
}