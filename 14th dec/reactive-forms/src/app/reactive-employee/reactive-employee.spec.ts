import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveEmployee } from './reactive-employee';

describe('ReactiveEmployee', () => {
  let component: ReactiveEmployee;
  let fixture: ComponentFixture<ReactiveEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveEmployee],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveEmployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
