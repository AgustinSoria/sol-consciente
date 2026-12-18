
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginPage {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';

  isLoading = false;

  errorMessage = '';
  successMessage = '';

  async login(form: NgForm): Promise<void> {

    this.errorMessage = '';
    this.successMessage = '';

    if (form.invalid) {
      this.errorMessage =
        'Por favor, ingresá tu correo electrónico y contraseña.';
      return;
    }

    this.isLoading = true;

    try {

      const { data, error } = await this.authService.signIn(
        this.email.trim(),
        this.password
      );

      if (error) {

        if (error.message.toLowerCase().includes('email not confirmed')) {
          this.errorMessage =
            'Tu correo electrónico todavía no fue confirmado. Revisá tu bandeja de entrada.';
        } else {
          this.errorMessage =
            'No pudimos iniciar sesión. Verificá tu correo y contraseña.';
        }

        return;
      }

      if (data.session) {

        await this.router.navigate(['/account']);

      }

    } catch (error) {

      console.error('Error durante el inicio de sesión:', error);

      this.errorMessage =
        'Ocurrió un problema al iniciar sesión. Intentá nuevamente.';

    } finally {

      this.isLoading = false;

    }
  }
}
