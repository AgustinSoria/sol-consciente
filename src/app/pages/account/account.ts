
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [],
  templateUrl: './account.html',
  styleUrl: './account.css'
})
export class AccountPage {
  readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  get fullName(): string {
    return (
      this.authService.user()?.user_metadata?.['full_name'] ||
      'Bienvenida'
    );
  }

  get email(): string {
    return this.authService.user()?.email || '';
  }

  async logout(): Promise<void> {
    const { error } = await this.authService.signOut();

    if (error) {
      console.error('Error al cerrar sesión:', error);
      return;
    }

    await this.router.navigate(['/']);
  }
}
