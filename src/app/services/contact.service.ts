import { Injectable, signal } from '@angular/core';

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private submittedSignal = signal(false);
  private loadingSignal = signal(false);

  submitted = this.submittedSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();

  submitForm(form: ContactForm): void {
    this.loadingSignal.set(true);

    // Simular envío
    setTimeout(() => {
      console.log('Formulario enviado:', form);
      this.loadingSignal.set(false);
      this.submittedSignal.set(true);

      // Resetear después de 3 segundos
      setTimeout(() => {
        this.submittedSignal.set(false);
      }, 3000);
    }, 1000);
  }

  resetForm(): void {
    this.submittedSignal.set(false);
  }
}
