import { Component, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-cricket-score',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cricket-score.html',
  styleUrl: './cricket-score.css'
})
export class CricketScoreComponent implements OnDestroy {
  private scoreSubject$ = new BehaviorSubject<number>(0);

  currentScore = signal(0);

  sub1Active = signal(false);
  sub1Score = signal<number | null>(null);

  sub2Active = signal(false);
  sub2Score = signal<number | null>(null);

  private sub1: Subscription | null = null;
  private sub2: Subscription | null = null;

  addRuns(runs: number): void {
    const updatedScore = this.scoreSubject$.value + runs;
    this.currentScore.set(updatedScore);
    this.scoreSubject$.next(updatedScore);
  }

  resetScore(): void {
    this.currentScore.set(0);
    this.scoreSubject$.next(0);
  }

  toggleSub1(): void {
    if (this.sub1Active()) {
      this.sub1?.unsubscribe();
      this.sub1 = null;
      this.sub1Active.set(false);
      this.sub1Score.set(null);
      return;
    }

    this.sub1Active.set(true);
    // BehaviorSubject immediately emits the current score upon subscription
    this.sub1 = this.scoreSubject$.subscribe((score) => {
      this.sub1Score.set(score);
    });
  }

  toggleSub2(): void {
    if (this.sub2Active()) {
      this.sub2?.unsubscribe();
      this.sub2 = null;
      this.sub2Active.set(false);
      this.sub2Score.set(null);
      return;
    }

    this.sub2Active.set(true);
    // BehaviorSubject immediately emits the current score upon subscription
    this.sub2 = this.scoreSubject$.subscribe((score) => {
      this.sub2Score.set(score);
    });
  }

  ngOnDestroy(): void {
    this.sub1?.unsubscribe();
    this.sub2?.unsubscribe();
    this.scoreSubject$.complete();
  }
}