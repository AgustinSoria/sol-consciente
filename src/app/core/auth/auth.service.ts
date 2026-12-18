
import {
  computed,
  inject,
  Injectable,
  PLATFORM_ID,
  signal
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import {
  createClient,
  SupabaseClient,
  Session,
  User
} from '@supabase/supabase-js';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly platformId = inject(PLATFORM_ID);

  private readonly supabase: SupabaseClient | null;

  readonly session = signal<Session | null>(null);

  readonly user = signal<User | null>(null);

  readonly isAuthenticated = computed(
    () => this.session() !== null
  );

  constructor() {

    // Supabase se inicializa únicamente en el navegador.
    // Esto evita problemas con localStorage durante SSR.

    if (isPlatformBrowser(this.platformId)) {

      this.supabase = createClient(
        environment.supabase.url,
        environment.supabase.publishableKey,
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        }
      );

      // Escuchamos los cambios de autenticación.
      this.supabase.auth.onAuthStateChange(
        (_event, session) => {
          this.session.set(session);
          this.user.set(session?.user ?? null);
        }
      );

    } else {

      this.supabase = null;

    }
  }

  // Registro de usuarios

  async signUp(
    email: string,
    password: string,
    fullName: string
  ) {

    const client = this.getClient();

    return client.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName
        }
      }
    });
  }

  // Inicio de sesión

  async signIn(
    email: string,
    password: string
  ) {

    const client = this.getClient();

    return client.auth.signInWithPassword({
      email,
      password
    });
  }

  // Cierre de sesión

  async signOut() {

    const client = this.getClient();

    return client.auth.signOut();
  }

  // Recuperación de contraseña

  async resetPassword(email: string) {

    const client = this.getClient();

    return client.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${window.location.origin}/restablecer-contrasena`
      }
    );
  }

  // Evita utilizar Supabase desde el servidor.

  private getClient(): SupabaseClient {

    if (!this.supabase) {
      throw new Error(
        'Supabase Auth solamente está disponible en el navegador.'
      );
    }

    return this.supabase;
  }
}
