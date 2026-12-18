
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterPage {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  fullName = '';
  email = '';
  password = '';
  confirmPassword = '';

  isLoading = false;

  errorMessage = '';
  successMessage = '';

  async register(form: NgForm): Promise<void> {

    this.errorMessage = '';
    this.successMessage = '';

    if (form.invalid) {
      this.errorMessage = 'Por favor, completá todos los campos correctamente.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden.';
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage = 'La contraseña debe tener al menos 8 caracteres.';
      return;
    }

    this.isLoading = true;

    try {

      const { data, error } = await this.authService.signUp(
        this.email.trim(),
        this.password,
        this.fullName.trim()
      );

      if (error) {
        this.errorMessage = error.message;
        return;
      }

      // Si Supabase devuelve una sesión,
      // el usuario ya quedó autenticado.

      if (data.session) {

        await this.router.navigate(['/account']);

        return;
      }

      // Si la confirmación de email está activada,
      // Supabase normalmente no devuelve una sesión.

      this.successMessage =
        '¡Tu cuenta fue creada correctamente! ' +
        'Te enviamos un correo electrónico para confirmar tu dirección. ' +
        'Revisá tu bandeja de entrada y seguí las instrucciones para activar tu cuenta.';

      this.fullName = '';
      this.email = '';
      this.password = '';
      this.confirmPassword = '';

      form.resetForm();

    } catch (error) {

      console.error('Error durante el registro:', error);

      this.errorMessage =
        'Ocurrió un problema al crear tu cuenta. Intentá nuevamente.';

    } finally {

      this.isLoading = false;

    }
  }
}
