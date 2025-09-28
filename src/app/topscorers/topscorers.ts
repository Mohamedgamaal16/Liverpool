import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TopScorer {
  id: number;
  name: string;
  goals: number;
  position: string;
  nationality: string;
  image: string;
}

interface AcademyNews {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

@Component({
  selector: 'app-topscorers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './topscorers.html',
  styleUrls: ['./topscorers.css']
})
export class Topscorers {
  topScorers: TopScorer[] = [
    {
      id: 1,
      name: 'Mohamed Salah',
      goals: 29,
      position: 'Forward',
      nationality: 'Egypt',
      image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/managers/man50322.png'
    },
    {
      id: 2,
      name: 'Luis Díaz',
      goals: 13,
      position: 'Forward',
      nationality: 'Colombia',
      image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p209042.png'
    },
    {
      id: 3,
      name: 'Cody Gakpo',
      goals: 10,
      position: 'Forward',
      nationality: 'Netherlands',
      image: 'https://resources.premierleague.com/premierleague/photos/players/250x250/p240382.png'
    }
  ];

  academyNews: AcademyNews[] = [
    {
      id: 1,
      title: 'Major Academy Redevelopment Announced',
      excerpt: 'Liverpool FC\'s Academy is set for a major redevelopment, with plans announced for a further overhaul of the site\'s facilities in Kirkby.',
      date: 'Sep 5, 2025',
      image: 'https://www.liverpoolfc.com/content/dam/liverpoolfc-com/news/2025/september/academy-redevelopment.jpg'
    },
    {
      id: 2,
      title: 'Indoor Pitch Facility Planned',
      excerpt: 'An indoor dome will be built on the current main pitch and connected to the existing academy building for year-round training.',
      date: 'Sep 4, 2025',
      image: 'https://www.liverpoolfc.com/content/dam/liverpoolfc-com/news/2025/september/indoor-pitch.jpg'
    },
    {
      id: 3,
      title: '$20M Investment in Youth Development',
      excerpt: 'Liverpool is investing $20M in academy facilities to enhance youth development and create seamless progression from U8s to first team.',
      date: 'Sep 12, 2025',
      image: 'https://www.liverpoolfc.com/content/dam/liverpoolfc-com/news/2025/september/youth-development.jpg'
    }
  ];
}