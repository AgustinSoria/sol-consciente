
import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  readonly authService = inject(AuthService);

  private readonly router = inject(Router);

  menuOpen = false;
  isLoggingOut = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  async logout(): Promise<void> {
    if (this.isLoggingOut) {
      return;
    }

    this.isLoggingOut = true;
    this.closeMenu();

    try {
      const { error } = await this.authService.signOut();

      if (error) {
        console.error('Error al cerrar sesión:', error);
        return;
      }

      await this.router.navigate(['/']);
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    } finally {
      this.isLoggingOut = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }
}
