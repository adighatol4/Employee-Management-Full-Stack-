import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../core/services/employee';
import { AuthService } from '../../core/services/auth';
import { Employee } from '../../core/models/employee.model';
import { LoaderComponent } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-view-employee',
  standalone: true,
  imports: [
    CommonModule,
    
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatChipsModule,
    MatSnackBarModule,
    LoaderComponent
  ],
  templateUrl: './view-employee.html',
  styleUrl: './view-employee.scss'
})
export class ViewEmployeeComponent implements OnInit {
  employee: Employee | null = null;
  employeeId: number = 0;
  isLoading = false;
  isAdmin = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.isAdmin = this.authService.isAdmin();

    // Get employee ID from route params
    this.route.params.subscribe(params => {
      this.employeeId = +params['id'];
      this.loadEmployee();
    });
  }

  loadEmployee() {
    this.isLoading = true;
    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (data) => {
        this.employee = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open('Employee not found', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.router.navigate(['/employees']);
      }
    });
  }

  goBack() {
    this.router.navigate(['/employees']);
  }

  editEmployee() {
    if (!this.isAdmin) {
      this.snackBar.open('Only Admin can edit employees', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }
    this.router.navigate(['/employees/edit', this.employeeId]);
  }

  deleteEmployee() {
    if (!this.isAdmin) {
      this.snackBar.open('Only Admin can delete employees', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    if (confirm(`Are you sure you want to delete ${this.employee?.fullName}?`)) {
      this.isLoading = true;
      this.employeeService.deleteEmployee(this.employeeId).subscribe({
        next: () => {
          this.snackBar.open('Employee deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/employees']);
        },
        error: (error) => {
          this.isLoading = false;
          this.snackBar.open('Failed to delete employee', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }

  formatSalary(salary: number): string {
    return '₹' + salary.toLocaleString('en-IN');
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  getStatusColor(): string {
    return this.employee?.status === 'Active' ? 'primary' : 'warn';
  }

  printEmployee() {
    window.print();
  }
}