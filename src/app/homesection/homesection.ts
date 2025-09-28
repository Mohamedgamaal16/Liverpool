import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NewsItem {
  id: number;
  category: string;
  imageUrl: string;
  description?: string;
  timeLeft: string;
}
  @Component({
  selector: 'app-homesection',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './homesection.html',
  styleUrls: ['./homesection.css']
})

export class Homesection {
 newsItems: NewsItem[] = [
  {
    id: 1,
    category: "REACTION",
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop',
    description: 'Manager Arne Slot discusses the defeat at Crystal Palace',
    timeLeft: '2h ago'
  },
  {
    id: 2,
    category: "VIDEO",
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=250&fit=crop',
    description: 'Highlights from the Premier League match at Selhurst Park',
    timeLeft: '5h ago'
  },
  {
    id: 3,
    category: "MATCH REPORT",
    imageUrl: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&h=250&fit=crop',
    description: 'Full match report from the 2-1 defeat at Crystal Palace',
    timeLeft: '1 day ago'
  },
  {
    id: 4,
    category: "NEWS",
    imageUrl: 'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=400&h=250&fit=crop',
    description: 'Get your hands on the latest Liverpool third kit',
    timeLeft: '2 days ago'
  },
  {
    id: 5,
    category: "ACADEMY",
    imageUrl: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=400&h=250&fit=crop',
    description: 'Academy players prepare for upcoming matches',
    timeLeft: '3 days ago'
  },
  {
    id: 6,
    category: "ACADEMY",
    imageUrl: 'https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?w=400&h=250&fit=crop',
    description: 'Latest news from the Liverpool FC Academy',
    timeLeft: '1 week ago'
  }
];


  getCategoryClass(category: string): string {
    return `category-${category.toLowerCase().replace(/\s+/g, '-')}`;
  }
}