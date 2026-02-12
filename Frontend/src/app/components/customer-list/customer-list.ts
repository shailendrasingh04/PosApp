import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer';
import { Customer, PagedResult } from '../../models/customer';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList implements OnInit {
  customers: Customer[] = [];
  pagedResult?: PagedResult<Customer>;
  currentPage = 1;
  pageSize = 10;
  searchTerm = '';
  loading = false;
  error = '';
  Math = Math;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.error = '';

    this.customerService.getCustomers(this.currentPage, this.pageSize, this.searchTerm)
      .subscribe({
        next: (result) => {
          this.pagedResult = result;
          this.customers = result.items;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load customers. Please try again.';
          this.loading = false;
          console.error('Error loading customers:', err);
        }
      });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadCustomers();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadCustomers();
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.customerService.deleteCustomer(id).subscribe({
        next: () => {
          this.loadCustomers();
        },
        error: (err) => {
          this.error = 'Failed to delete customer. Please try again.';
          console.error('Error deleting customer:', err);
        }
      });
    }
  }

  onExport(): void {
    this.customerService.exportToCsv().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `customers_${new Date().getTime()}.csv`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        this.error = 'Failed to export customers. Please try again.';
        console.error('Error exporting customers:', err);
      }
    });
  }

  get pages(): number[] {
    if (!this.pagedResult) return [];
    return Array.from({ length: this.pagedResult.totalPages }, (_, i) => i + 1);
  }
}
