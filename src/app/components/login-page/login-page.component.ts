import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from 'src/app/services/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-arth',
  standalone: true,
  imports: [CommonModule,  ReactiveFormsModule ],
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class arthComponent {
  isRegisterMode = false;
  authForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.createForm();
  }

  createForm() {
    this.authForm = this.fb.group({
      username: ['', Validators.required],
      email: [''],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  toggleMode() {
    this.isRegisterMode = !this.isRegisterMode;

    if (this.isRegisterMode) {
      this.authForm.get('email')?.setValidators([Validators.required, Validators.email]);
    } else {
      this.authForm.get('email')?.clearValidators();
    }
    this.authForm.get('email')?.updateValueAndValidity();
  }

  submit() {
    if (this.authForm.invalid) return;
  
    const { username, email, password } = this.authForm.value;
  
    if (this.isRegisterMode) {
      this.authService.register(username, email, password).subscribe({
        next: () => {
          alert('Registration successful 🌍');
          this.isRegisterMode = false;
        },
        error: () => alert('Registration failed')
      });
    } else {
      this.authService.login(username, password).subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: () => alert('Invalid credentials')
      });
    }
  }
  
}
