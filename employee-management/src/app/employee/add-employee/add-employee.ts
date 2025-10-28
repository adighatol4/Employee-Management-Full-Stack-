import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { EmployeeService } from '../../core/services/employee';
import { Employee } from '../../core/models/employee.model';
import { LoaderComponent } from '../../shared/components/loader/loader';


@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    LoaderComponent
  ],
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.scss'
})
export class AddEmployeeComponent implements OnInit {
  employeeForm!: FormGroup;
  isLoading = false;

  designations = ['Associate', 'Software Engineer', 'Manager'];
  departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing', 'Operations'];
  statuses = ['Active', 'Inactive'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.initializeForm();
  }

  initializeForm() {
    this.employeeForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      designation: ['', Validators.required],
      department: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
      status: ['Active', Validators.required],
      salary: ['', [Validators.required, Validators.min(0), Validators.max(10000000)]]
    });
  }

  onSubmit() {
    if (this.employeeForm.invalid) {
      this.markFormGroupTouched(this.employeeForm);
      this.snackBar.open('Please fill all required fields correctly', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isLoading = true;

    // Prepare employee data
    const employeeData: Employee = {
      ...this.employeeForm.value,
      dateOfJoining: new Date(this.employeeForm.value.dateOfJoining).toISOString()
    };

    this.employeeService.addEmployee(employeeData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.snackBar.open('Employee added successfully!', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        this.isLoading = false;
        const errorMessage = error.error?.message || 'Failed to add employee. Please try again.';
        this.snackBar.open(errorMessage, 'Close', {
          duration: 4000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  onReset() {
    this.employeeForm.reset({
      status: 'Active'
    });
  }

  onCancel() {
    if (this.employeeForm.dirty) {
      if (confirm('You have unsaved changes. Are you sure you want to cancel?')) {
        this.router.navigate(['/employees']);
      }
    } else {
      this.router.navigate(['/employees']);
    }
  }

  // Helper method to mark all fields as touched
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Getters for form controls (for easier access in template)
  get fullName() { return this.employeeForm.get('fullName'); }
  get email() { return this.employeeForm.get('email'); }
  get phoneNumber() { return this.employeeForm.get('phoneNumber'); }
  get designation() { return this.employeeForm.get('designation'); }
  get department() { return this.employeeForm.get('department'); }
  get address() { return this.employeeForm.get('address'); }
  get dateOfJoining() { return this.employeeForm.get('dateOfJoining'); }
  get status() { return this.employeeForm.get('status'); }
  get salary() { return this.employeeForm.get('salary'); }
}