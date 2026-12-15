import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-employee-work-experience',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-work-experience.html',
  styleUrl: './employee-work-experience.css',
})
export class EmployeeWorkExperienceComponent {
  private fb = inject(FormBuilder);

  experienceForm = this.fb.group({
    employeeName: ['Vikram Rao', Validators.required],
    email: ['vikram@example.com', [Validators.required, Validators.email]],
    experiences: this.fb.array([
      this.createExperienceGroup('Infosys', 'Software Engineer', 3, 45000),
      this.createExperienceGroup('Microsoft', 'Senior Developer', 4, 85000),
    ]),
  });

  submittedPayload: ReturnType<typeof this.experienceForm.getRawValue> | null = null;

  get experiences(): FormArray<FormGroup> {
    return this.experienceForm.get('experiences') as FormArray<FormGroup>;
  }

  get totalCompanies(): number {
    return this.experiences.length;
  }

  get totalExperience(): number {
    return this.experiences.controls.reduce((sum, group) => {
      const years = Number(group.get('yearsOfExperience')?.value) || 0;
      return sum + (years > 0 ? years : 0);
    }, 0);
  }

  private createExperienceGroup(
    companyName = '',
    designation = '',
    yearsOfExperience: number | null = null,
    previousSalary: number | null = null
  ): FormGroup {
    return this.fb.group({
      companyName: [companyName, Validators.required],
      designation: [designation, Validators.required],
      yearsOfExperience: [yearsOfExperience, [Validators.required, Validators.min(0)]],
      previousSalary: [previousSalary, [Validators.required, Validators.min(0)]],
    });
  }

  addExperience(): void {
    this.experiences.push(this.createExperienceGroup());
  }

  removeExperience(index: number): void {
    this.experiences.removeAt(index);
  }

  onSubmit(): void {
    if (this.experienceForm.invalid) {
      this.experienceForm.markAllAsTouched();
      return;
    }
    this.submittedPayload = this.experienceForm.getRawValue();
    console.log('Submitted Work Experience:', this.submittedPayload);
  }
}