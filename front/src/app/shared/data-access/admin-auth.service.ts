import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly _adminLoggedIn = signal(false);
  adminLoggedIn = this._adminLoggedIn.asReadonly();

  constructor() {
    const stored = localStorage.getItem('adminLoggedIn');
    if (stored === 'true') {
      this._adminLoggedIn.set(true);
    }
  }

  login(): void {
    this._adminLoggedIn.set(true);
    localStorage.setItem('adminLoggedIn', 'true');
  }

  logout(): void {
    this._adminLoggedIn.set(false);
    localStorage.removeItem('adminLoggedIn');
  }
}
