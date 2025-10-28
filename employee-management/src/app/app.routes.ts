import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';
import { RoleGuard } from './core/guards/role-guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent)
    },
    {
        path: 'signup',
        loadComponent: () => import('./auth/signup/signup').then(m => m.SignupComponent)
    },
    {
        path: 'employees',
        canActivate: [AuthGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./employee/employee-list/employee-list').then(m => m.EmployeeListComponent)
            },
            {
                path: 'add',
                canActivate: [RoleGuard],
                data: { role: 'Admin' },
                loadComponent: () => import('./employee/add-employee/add-employee').then(m => m.AddEmployeeComponent)
            },
            {
                path: 'edit/:id',
                canActivate: [RoleGuard],
                data: { role: 'Admin' },
                loadComponent: () => import('./employee/edit-employee/edit-employee').then(m => m.EditEmployeeComponent)
            },
            {
                path: 'view/:id',
                loadComponent: () => import('./employee/view-employee/view-employee').then(m => m.ViewEmployeeComponent)
            }
        ]
    },
    {
        path: '**',
        redirectTo: '/login'
    }
];