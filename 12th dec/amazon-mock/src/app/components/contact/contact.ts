import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

export interface ContactSubmission {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  model: ContactSubmission = {
    fullName: '',
    email: '',
    subject: '',
    message: ''
  };

  submittedData = signal<ContactSubmission | null>(null);

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    // Copy current values so resetting the form doesn't wipe the confirmation view
    this.submittedData.set({ ...this.model });
    form.resetForm();
  }
}