import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../book';


@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrls: ['./book-form.css']
})
export class BookForm {
  @Input() categories: string[] = [];
  @Input() set book(value: Book | null) {
    if (value) {
      this.model = { ...value };
      this.isEditMode = true;
      this.validateDate();
    } else {
      this.resetForm();
    }
  }
  
  @Output() bookSubmit = new EventEmitter<Book>();

  model: Book = new Book(0, '', '', '', '', '', '', true, 0);
  isEditMode = false;
  dateError = false;

  onSubmit(form: any) {
    if (form.valid && this.isTitleValid() && !this.dateError) {
      this.bookSubmit.emit(this.model);
      this.resetForm();
      form.resetForm();
    }
  }

  resetForm() {
    this.model = new Book(0, '', '', '', '', '', '', true, 0);
    this.isEditMode = false;
    this.dateError = false;
  }

  isTitleValid(): boolean {
    return !/^\d+$/.test(this.model.title);
  }

  emailError = false;

  validateEmail() {
    if (this.model.publisherEmail) {
      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      this.emailError = !emailPattern.test(this.model.publisherEmail);
    } else {
      this.emailError = false;
    }
  }
  
  validateDate() {
    if (this.model.releaseDate) {
      const year = new Date(this.model.releaseDate).getFullYear();
      this.dateError = year < 1900;
    } else {
      this.dateError = false;
    }
  }
}