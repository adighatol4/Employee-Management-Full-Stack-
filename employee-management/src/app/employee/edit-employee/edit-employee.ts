import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  selector: 'app-edit-employee',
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
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.scss'
})
export class EditEmployeeComponent implements OnInit {
  editEmployeeForm!: FormGroup;
  isLoading = false;
  employeeId!: number;
  employee: Employee | null = null;

  designations = ['Associate', 'Software Engineer', 'Manager'];
  statuses = ['Active', 'Inactive'];
  departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing', 'Operations'];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.initializeForm();
  }

  ngOnInit() {
    // Get employee ID from route params
    this.employeeId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadEmployeeData();
  }

  initializeForm() {
    this.editEmployeeForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      designation: ['', Validators.required],
      address: ['', Validators.required],
      dateOfJoining: ['', Validators.required],
      status: ['', Validators.required],
      department: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(0)]]
    });
  }

  loadEmployeeData() {
    this.isLoading = true;

    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (employee) => {
        this.isLoading = false;
        this.employee = employee;

        // Populate form with employee data
        this.editEmployeeForm.patchValue({
          fullName: employee.fullName,
          email: employee.email,
          phoneNumber: employee.phoneNumber,
          designation: employee.designation,
          address: employee.address,
          dateOfJoining: new Date(employee.dateOfJoining),
          status: employee.status,
          department: employee.department,
          salary: employee.salary
        });
      },
      error: (error) => {
        this.isLoading = false;
        this.snackBar.open('Failed to load employee data', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.router.navigate(['/employees']);
      }
    });
  }

  onSubmit() {
    if (this.editEmployeeForm.invalid) {
      this.editEmployeeForm.markAllAsTouched();
      this.snackBar.open('Please fill all required fields correctly', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.isLoading = true;

    const formValue = this.editEmployeeForm.value;

    // Format date to ISO string
    const updatedEmployee: Employee = {
      ...formValue,
      dateOfJoining: new Date(formValue.dateOfJoining).toISOString()
    };

    this.employeeService.updateEmployee(this.employeeId, updatedEmployee).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.snackBar.open('Employee updated successfully!', 'Close', {
          duration: 3000,
          panelClass: ['success-snackbar']
        });
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        this.isLoading = false;
        const errorMessage = error.error?.message || 'Failed to update employee';
        this.snackBar.open(errorMessage, 'Close', {
          duration: 4000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  onCancel() {
    this.router.navigate(['/employees']);
  }

  // Getter methods for form controls (for easier template access)
  get fullName() { return this.editEmployeeForm.get('fullName'); }
  get email() { return this.editEmployeeForm.get('email'); }
  get phoneNumber() { return this.editEmployeeForm.get('phoneNumber'); }
  get designation() { return this.editEmployeeForm.get('designation'); }
  get address() { return this.editEmployeeForm.get('address'); }
  get dateOfJoining() { return this.editEmployeeForm.get('dateOfJoining'); }
  get status() { return this.editEmployeeForm.get('status'); }
  get department() { return this.editEmployeeForm.get('department'); }
  get salary() { return this.editEmployeeForm.get('salary'); }
}