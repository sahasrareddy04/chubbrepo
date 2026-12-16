import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CricketScore } from './cricket-score';

describe('CricketScore', () => {
  let component: CricketScore;
  let fixture: ComponentFixture<CricketScore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CricketScore],
    }).compileComponents();

    fixture = TestBed.createComponent(CricketScore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
