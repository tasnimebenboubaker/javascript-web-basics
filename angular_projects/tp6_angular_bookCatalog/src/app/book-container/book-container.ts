import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../book';
import { BookForm } from '../book-form/book-form';
import { BookList } from '../book-list/book-list';


@Component({
  selector: 'app-book-container',
  standalone: true,
  imports: [CommonModule, FormsModule, BookForm, BookList],
  templateUrl: './book-container.html',
  styleUrls: ['./book-container.css']
})
export class BookContainer {
  categories = ['Roman', 'Science', 'Histoire', 'Informatique', 'Art', 'Autres'];
  books: Book[] = [
    new Book(1, 'Le Petit Prince', 'Antoine de Saint-Exupéry', 'contact@edition.fr', '12345678', '1943-04-06', 'Roman', true, 5),
    new Book(2, 'Physique Quantique', 'Marie Curie', 'science@lab.com', '87654321', '2020-01-15', 'Science', true, 3),
    new Book(3, 'Histoire de France', 'Pierre Martin', 'histoire@edit.com', '11223344', '2018-03-20', 'Histoire', false, 0),
    new Book(4, 'Angular pour débutants', 'Jean Dupont', 'tech@angular.com', '55667788', '2023-11-10', 'Informatique', true, 8)
  ];
  
  selectedBook: Book | null = null;
  searchTerm: string = '';
  sortBy: string = 'title';
  categoryFilter: string = '';
  availabilityFilter: string = '';

  get totalBooks(): number {
    return this.books.length;
  }

  get availableBooks(): number {
    return this.books.filter(book => book.isAvailable).length;
  }

  get filteredBooks(): Book[] {
    let filtered = this.books;
    
    // Filtre de recherche
    if (this.searchTerm) {
      filtered = filtered.filter(book => 
        book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    // Filtre par catégorie
    if (this.categoryFilter) {
      filtered = filtered.filter(book => book.category === this.categoryFilter);
    }
    
    // Filtre par disponibilité
    if (this.availabilityFilter === 'available') {
      filtered = filtered.filter(book => book.isAvailable);
    } else if (this.availabilityFilter === 'unavailable') {
      filtered = filtered.filter(book => !book.isAvailable);
    }

    // Tri
    return filtered.sort((a, b) => {
      switch (this.sortBy) {
        case 'author':
          return a.author.localeCompare(b.author);
        case 'category':
          return a.category.localeCompare(b.category);
        case 'available':
          return (a.isAvailable === b.isAvailable) ? 0 : a.isAvailable ? -1 : 1;
        case 'date':
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        default: // title
          return a.title.localeCompare(b.title);
      }
    });
  }

  onSearchChange() {
    // Déclenché à chaque frappe pour un filtrage en temps réel
  }

  onFilterChange() {
    // Déclenché quand les filtres changent
  }

  addBook(book: Book) {
    book.id = this.books.length > 0 ? Math.max(...this.books.map(b => b.id)) + 1 : 1;
    this.books.push(book);
  }

  updateBook(book: Book) {
    const index = this.books.findIndex(b => b.id === book.id);
    if (index !== -1) {
      this.books[index] = book;
    }
    this.selectedBook = null;
  }

  deleteBook(id: number) {
    this.books = this.books.filter(book => book.id !== id);
  }

  editBook(book: Book) {
    this.selectedBook = { ...book };
  }
}