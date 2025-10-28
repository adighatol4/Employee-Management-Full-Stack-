import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
import { AuthService } from '../../core/services/auth';
import { SignupRequest } from '../../core/models/auth.model';
import { LoaderComponent } from '../../shared/components/loader/loader';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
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
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class SignupComponent {
  signupData: SignupRequest = {
    fullName: '',
    email: '',
    password: '',
    phoneNumber: '',
    designation: '',
    address: '',
    dateOfJoining: '',
    role: '',
    salary: 0,
    department: ''
  };

  hidePassword = true;
  isLoading = false;

  designations = ['Associate', 'Software Engineer', 'Manager'];
  roles = ['Admin', 'SubAdmin'];
  departments = ['IT', 'HR', 'Finance', 'Sales', 'Marketing', 'Operations'];

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  onSubmit() {
    // Validate required fields
    if (!this.signupData.fullName || !this.signupData.email ||
      !this.signupData.password || !this.signupData.phoneNumber ||
      !this.signupData.designation || !this.signupData.address ||
      !this.signupData.dateOfJoining || !this.signupData.role ||
      !this.signupData.salary || !this.signupData.department) {
      this.snackBar.open('Please fill in all fields', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.signupData.email)) {
      this.snackBar.open('Please enter a valid email', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Validate password length
    if (this.signupData.password.length < 6) {
      this.snackBar.open('Password must be at least 6 characters', 'Close', {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    // Format date to ISO string
    if (this.signupData.dateOfJoining) {
      const date = new Date(this.signupData.dateOfJoining);
      this.signupData.dateOfJoining = date.toISOString();
    }

    this.isLoading = true;

    this.authService.signup(this.signupData).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.snackBar.open('Account created successfully! Please login.', 'Close', {
          duration: 4000,
          panelClass: ['success-snackbar']
        });
        // Redirect to login
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.isLoading = false;
        const errorMessage = error.error?.message || 'Signup failed. Please try again.';
        this.snackBar.open(errorMessage, 'Close', {
          duration: 4000,
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  togglePasswordVisibility() {
    this.hidePassword = !this.hidePassword;
  }
}