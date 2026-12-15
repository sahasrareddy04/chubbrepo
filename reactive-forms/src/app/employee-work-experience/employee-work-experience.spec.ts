import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeWorkExperience } from './employee-work-experience';

describe('EmployeeWorkExperience', () => {
  let component: EmployeeWorkExperience;
  let fixture: ComponentFixture<EmployeeWorkExperience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeWorkExperience],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeWorkExperience);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
