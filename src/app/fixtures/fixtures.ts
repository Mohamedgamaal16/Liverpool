import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Fixture {
  id: number;
  opponent: string;
  date: string;
  time: string;
  competition: string;
  venue: string;
  isHome: boolean;
}

@Component({
  selector: 'app-fixtures',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fixtures.html',
  styleUrls: ['./fixtures.css']
})
export class Fixtures {
  fixtures: Fixture[] = [
    {
      id: 1,
      opponent: 'Manchester United',
      date: 'Oct 12, 2025',
      time: '15:00 BST',
      competition: 'Premier League',
      venue: 'Anfield',
      isHome: true
    },
    {
      id: 2,
      opponent: 'Arsenal',
      date: 'Oct 19, 2025',
      time: '17:30 BST',
      competition: 'Premier League',
      venue: 'Emirates Stadium',
      isHome: false
    },
    {
      id: 3,
      opponent: 'Real Madrid',
      date: 'Oct 26, 2025',
      time: '20:00 BST',
      competition: 'UEFA Champions League',
      venue: 'Anfield',
      isHome: true
    }
  ];

  getVenueDisplay(venue: string, isHome: boolean): string {
    return isHome ? 'Anfield' : `${venue}`;
  }
}