// import { Component, computed, input, InputSignal, Signal, signal, WritableSignal } from '@angular/core';
// import { Meetings } from './meetings.interface';
// import { DateTime, Info, Interval } from 'luxon';
// import { CommonModule } from '@angular/common';


// @Component({
//   selector: 'app-celender',
//   imports: [CommonModule,],
//   templateUrl: './celender.html',
//   styleUrl: './celender.css',
// })
// export class Celender {
//     meetings: InputSignal<Meetings> = input.required();
//   today: Signal<DateTime> = signal(DateTime.local());
//   firstDayOfActiveMonth: WritableSignal<DateTime> = signal(
//     this.today().startOf('month'),
//   );
//   activeDay: WritableSignal<DateTime | null> = signal(null);
//   weekDays: Signal<string[]> = signal(Info.weekdays('short'));
//   daysOfMonth: Signal<DateTime[]> = computed(() => {
//     return Interval.fromDateTimes(
//       this.firstDayOfActiveMonth().startOf('week'),
//       this.firstDayOfActiveMonth().endOf('month').endOf('week'),
//     )
//       .splitBy({ day: 1 })
//       .map((d: { start: null; }) => {
//         if (d.start === null) {
//           throw new Error('Wrong dates');
//         }
//         return d.start;
//       });
//   });
//   DATE_MED = DateTime.DATE_MED;
//   activeDayMeetings: Signal<string[]> = computed(() => {
//     const activeDay = this.activeDay();
//     if (activeDay === null) {
//       return [];
//     }
//     const activeDayISO = activeDay.toISODate();

//     if (!activeDayISO) {
//       return [];
//     }

//     return this.meetings()[activeDayISO] ?? [];
//   });

//   goToPreviousMonth(): void {
//     this.firstDayOfActiveMonth.set(
//       this.firstDayOfActiveMonth().minus({ month: 1 }),
//     );
//   }

//   goToNextMonth(): void {
//     this.firstDayOfActiveMonth.set(
//       this.firstDayOfActiveMonth().plus({ month: 1 }),
//     );
//   }

//   goToToday(): void {
//     this.firstDayOfActiveMonth.set(this.today().startOf('month'));
//   }
// }


import { Component, computed, input, InputSignal, Signal, signal, WritableSignal } from '@angular/core';
import { Meetings } from './meetings.interface';
import { DateTime, Info, Interval } from 'luxon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  standalone: true,          // ✅ Important (Missing)
  imports: [CommonModule],   // now valid
  templateUrl: './calendar.html',
  styleUrls: ['./calendar.css'], // ❗ styleUrl → styleUrls hota hai
})
export class Calendar {

  meetings: InputSignal<Meetings> = input.required();
  today: Signal<DateTime> = signal(DateTime.local());

  firstDayOfActiveMonth: WritableSignal<DateTime> = signal(
    this.today().startOf('month'),
  );

  activeDay: WritableSignal<DateTime | null> = signal(null);
  weekDays: Signal<string[]> = signal(Info.weekdays('short'));

  daysOfMonth: Signal<DateTime[]> = computed(() => {
    return Interval.fromDateTimes(
      this.firstDayOfActiveMonth().startOf('week'),
      this.firstDayOfActiveMonth().endOf('month').endOf('week'),
    )
      .splitBy({ day: 1 })
      .map((d: { start: DateTime | null }) => {
        if (d.start === null) {
          throw new Error('Wrong dates');
        }
        return d.start;
      });
  });

  DATE_MED = DateTime.DATE_MED;

  activeDayMeetings: Signal<string[]> = computed(() => {
    const activeDay = this.activeDay();
    if (activeDay === null) return [];

    const activeDayISO = activeDay.toISODate();
    if (!activeDayISO) return [];

    return this.meetings()[activeDayISO] ?? [];
  });

  goToPreviousMonth(): void {
    this.firstDayOfActiveMonth.set(
      this.firstDayOfActiveMonth().minus({ month: 1 }),
    );
  }

  goToNextMonth(): void {
    this.firstDayOfActiveMonth.set(
      this.firstDayOfActiveMonth().plus({ month: 1 }),
    );
  }

  goToToday(): void {
    this.firstDayOfActiveMonth.set(this.today().startOf('month'));
  }
}
