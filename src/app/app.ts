import { Component, signal } from '@angular/core';
import { Calendar,} from './calendar/calendar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Calendar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calendar');
  meetings = {
    '2024-04-05': ['Dring Coffee', 'Learn React', 'Sleep'],
    '2024-04-06': ['Dring Coffee', 'Learn Angular', 'Sleep'],
  };

}
