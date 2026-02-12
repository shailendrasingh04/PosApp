import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../services/customer';
import { Customer, CreateCustomer, UpdateCustomer } from '../../models/customer';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css',
})
export class CustomerForm implements OnInit {
  customer: CreateCustomer | UpdateCustomer = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    company: '',
    notes: ''
  };

  customerId?: number;
  isEditMode = false;
  isViewMode = false;
  loading = false;
  error = '';
  existingCustomer?: Customer;

  constructor(
    private customerService: CustomerService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const path = this.route.snapshot.url[this.route.snapshot.url.length - 1]?.path;

    if (id && id !== 'new') {
      this.customerId = +id;
      this.isViewMode = path !== 'edit';
      this.isEditMode = path === 'edit';
      this.loadCustomer(this.customerId);
    }
  }

  loadCustomer(id: number): void {
    this.loading = true;
    this.customerService.getCustomer(id).subscribe({
      next: (customer) => {
        this.existingCustomer = customer;
        this.customer = {
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          phone: customer.phone,
          street: customer.street,
          city: customer.city,
          state: customer.state,
          zipCode: customer.zipCode,
          country: customer.country,
          company: customer.company,
          notes: customer.notes
        };
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load customer. Please try again.';
        this.loading = false;
        console.error('Error loading customer:', err);
      }
    });
  }

  onSubmit(): void {
    this.error = '';
    this.loading = true;

    if (this.isEditMode && this.customerId) {
      this.customerService.updateCustomer(this.customerId, this.customer as UpdateCustomer).subscribe({
        next: () => {
          this.router.navigate(['/customers']);
        },
        error: (err) => {
          this.error = 'Failed to update customer. Please check the form and try again.';
          this.loading = false;
          console.error('Error updating customer:', err);
        }
      });
    } else {
      this.customerService.createCustomer(this.customer as CreateCustomer).subscribe({
        next: () => {
          this.router.navigate(['/customers']);
        },
        error: (err) => {
          this.error = 'Failed to create customer. Please check the form and try again.';
          this.loading = false;
          console.error('Error creating customer:', err);
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/customers']);
  }

  get title(): string {
    if (this.isViewMode) return 'Customer Details';
    if (this.isEditMode) return 'Edit Customer';
    return 'Add New Customer';
  }
}
