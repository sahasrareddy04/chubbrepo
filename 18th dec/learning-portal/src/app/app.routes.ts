import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Courses } from './components/courses/courses';
import { CourseDetails } from './components/course-details/course-details';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Profile } from './components/dashboard/profile/profile';
import { Progress } from './components/dashboard/progress/progress';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'courses', component: Courses },
  { path: 'courses/:id', component: CourseDetails },
  { path: 'login', component: Login },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
    ],
  },
  { path: '**', redirectTo: 'home' },
];