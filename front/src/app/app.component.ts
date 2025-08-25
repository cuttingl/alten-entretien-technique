import { Component /* , signal */ } from "@angular/core";
import { RouterModule } from "@angular/router";
import { SplitterModule } from 'primeng/splitter';
import { ToolbarModule } from 'primeng/toolbar';
import { PanelMenuComponent } from "./shared/ui/panel-menu/panel-menu.component";
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AdminAuthService } from './shared/data-access/admin-auth.service';
import { inject } from '@angular/core';

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
  standalone: true,
  imports: [CommonModule, RouterModule, SplitterModule, ToolbarModule, PanelMenuComponent, ButtonModule, DialogModule, InputTextModule, FormsModule],
})
export class AppComponent {
  title = "ALTEN SHOP";
  readonly adminAuth = inject(AdminAuthService);
  adminLoggedIn = this.adminAuth.adminLoggedIn;
  showAdminDialog = false;
  adminPassword = '';

  openAdminDialog(): void {
    this.adminPassword = '';
    this.showAdminDialog = true;
  }

  login(): void {
    if (this.adminPassword === 'admin') {
      this.adminAuth.login();
      this.showAdminDialog = false;
      this.adminPassword = '';
    } else {
      alert('Invalid password');
    }
  }

  logout(): void {
    this.adminAuth.logout();
  }
}
