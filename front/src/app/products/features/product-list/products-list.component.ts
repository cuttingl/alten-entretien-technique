import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../data-access/products.service';
import { Product } from '../../data-access/product.model';
import { ButtonModule } from "primeng/button";
import { CardModule } from "primeng/card";
import { DataViewModule } from 'primeng/dataview';
import { DialogModule } from 'primeng/dialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { AdminAuthService } from '../../../shared/data-access/admin-auth.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DataViewModule,
    CardModule,
    ButtonModule,
    DialogModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  providers: [MessageService]
})
export class ProductsListComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly messageService = inject(MessageService);
  private readonly adminAuth = inject(AdminAuthService);

  private fullProducts = signal<Product[]>([]);
  products = computed<Product[]>(() => {
    const isAdmin = this.adminAuth.adminLoggedIn();
    const base = isAdmin
      ? this.fullProducts()
      : this.fullProducts().filter(p => p.category !== 'Admin');

    if (!isAdmin) return base;

    return [...base].sort((a, b) => {
      const aAdmin = a.category === 'Admin';
      const bAdmin = b.category === 'Admin';
      if (aAdmin === bAdmin) return 0;
      return aAdmin ? -1 : 1;
    });
  });

  loading = signal(false);
  selectedProduct = signal<Product | null>(null);
  showDeleteDialog = signal(false);
  pendingDeleteProduct = signal<Product | null>(null);

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.productsService.getAllProducts().subscribe({
      next: (data) => {
        this.fullProducts.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to load products'
        });
        this.loading.set(false);
      }
    });
  }

  openDeleteDialog(product: Product): void {
    this.pendingDeleteProduct.set(product);
    this.showDeleteDialog.set(true);
  }

  cancelDelete(): void {
    this.showDeleteDialog.set(false);
    this.pendingDeleteProduct.set(null);
  }

  confirmDelete(): void {
    const product = this.pendingDeleteProduct();
    if (!product) return;
    this.showDeleteDialog.set(false);
    this.pendingDeleteProduct.set(null);
    this.productsService.deleteProduct(product.id).subscribe({
      next: () => {
        this.loadProducts();
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Product deleted'
        });
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to delete product'
        });
      }
    });
  }

  onDelete(product: Product): void {
    this.openDeleteDialog(product);
  }
}