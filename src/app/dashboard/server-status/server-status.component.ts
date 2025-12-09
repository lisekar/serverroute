import { Component, DestroyRef, inject, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class ServerStatusComponent implements OnInit {
  currentStatus: 'online' | 'offline' | 'unknown' = 'offline';
  // private interval?: ReturnType<typeof setInterval>;
  private destroyRef = inject(DestroyRef);
  constructor() {}

  ngOnInit() {
    console.log('NG ONINIT');
    const interval = setInterval(() => {
      const random = Math.random();
      console.log(random);
      if (random > 0.5 && random < 0.9) {
        this.currentStatus = 'online';
      } else if (random < 0.5) {
        this.currentStatus = 'offline';
      } else {
        this.currentStatus = 'unknown';
      }
    }, 5000);
    this.destroyRef.onDestroy(() => {
      clearTimeout(interval);
    });
  }

  ngAfterViewInit() {
    console.log('AFTER VIEW INIT');
  }
  // ngOnDestroy() {
  //   // clearTimeout(this.interval);
  // }
}
