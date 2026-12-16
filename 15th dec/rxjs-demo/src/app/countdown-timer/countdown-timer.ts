import { Component, OnDestroy, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, interval } from 'rxjs';
import { takeWhile } from 'rxjs/operators';

@Component({
  selector: 'app-countdown-timer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './countdown-timer.html',
  styleUrl: './countdown-timer.css'
})
export class CountdownTimerComponent implements OnDestroy {
  readonly initialSeconds = 10;

  timeLeft = signal(this.initialSeconds);
  statusText = signal('Ready to start');
  isRunning = signal(false);

  formattedTime = computed(() => {
    const total = this.timeLeft();
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;
    return `${this.padZero(minutes)}:${this.padZero(seconds)}`;
  });

  private timerSub: Subscription | null = null;

  private padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  startTimer(): void {
    if (this.isRunning() || this.timeLeft() <= 0) {
      return;
    }

    this.isRunning.set(true);
    this.statusText.set('Timer running...');

    this.timerSub = interval(1000)
      .pipe(takeWhile(() => this.timeLeft() > 0))
      .subscribe(() => {
        const nextTime = this.timeLeft() - 1;
        this.timeLeft.set(nextTime);

        if (nextTime === 0) {
          this.isRunning.set(false);
          this.statusText.set('Time is up!');
          this.unsubscribeTimer();
        }
      });
  }

  stopTimer(): void {
    if (!this.isRunning()) {
      return;
    }
    this.isRunning.set(false);
    this.statusText.set('Timer stopped');
    this.unsubscribeTimer();
  }

  resetTimer(): void {
    this.unsubscribeTimer();
    this.isRunning.set(false);
    this.timeLeft.set(this.initialSeconds);
    this.statusText.set('Ready to start');
  }

  private unsubscribeTimer(): void {
    if (this.timerSub) {
      this.timerSub.unsubscribe();
      this.timerSub = null;
    }
  }

  ngOnDestroy(): void {
    this.unsubscribeTimer();
  }
}