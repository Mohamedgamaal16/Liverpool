import { Component, signal } from '@angular/core';

interface ClubSection {
  title: string;
  description: string;
  icon: string;
  link: string;
}

interface CommunityProgram {
  name: string;
  description: string;
  image: string;
  participants: string;
}

@Component({
  selector: 'app-clubcommunity',
  templateUrl: './clubcommunity.html',
  styleUrls: ['./clubcommunity.css']
})
export class Clubcommunity {
  readonly title = signal('Club & Community');
  
  readonly clubSections = signal<ClubSection[]>([
    {
      title: 'Club History',
      description: 'Discover the rich heritage and legendary moments that have shaped Liverpool FC since 1892.',
      icon: '🏆',
      link: '/club/history'
    },
    {
      title: 'The LFC Foundation',
      description: 'Creating life-changing opportunities for young people and families in our communities.',
      icon: '❤️',
      link: '/club/foundation'
    },
    {
      title: 'Academy',
      description: 'Developing the next generation of Liverpool FC players and football talent.',
      icon: '⭐',
      link: '/club/academy'
    },
    {
      title: 'Anfield Stadium',
      description: 'Home to Liverpool FC since 1892, explore the iconic stadium and its features.',
      icon: '🏟️',
      link: '/club/anfield'
    },
    {
      title: 'Training Ground',
      description: 'State-of-the-art facilities at the AXA Training Centre in Kirkby.',
      icon: '🏃‍♂️',
      link: '/club/training'
    },
    {
      title: 'Club Officials',
      description: 'Meet the leadership team and board members who guide Liverpool FC.',
      icon: '👥',
      link: '/club/officials'
    }
  ]);

  readonly communityPrograms = signal<CommunityProgram[]>([
    {
      name: 'Red Neighbours',
      description: 'Supporting our local community with food provision, education, and employment opportunities.',
      image: '/assets/community/red-neighbours.jpg',
      participants: '15,000+ families supported'
    },
    {
      name: 'Premier League Kicks',
      description: 'Using football to inspire young people aged 8-18 in areas of high need.',
      image: '/assets/community/pl-kicks.jpg',
      participants: '500+ young people weekly'
    },
    {
      name: 'LFC International Academies',
      description: 'Bringing Liverpool FC coaching expertise to young players around the world.',
      image: '/assets/community/international-academies.jpg',
      participants: '30+ countries'
    },
    {
      name: 'Disability Programs',
      description: 'Inclusive football programs for players with disabilities and additional needs.',
      image: '/assets/community/disability.jpg',
      participants: '200+ participants'
    }
  ]);

  readonly stats = signal([
    { label: 'Years of History', value: '132' },
    { label: 'European Cups', value: '6' },
    { label: 'League Titles', value: '19' },
    { label: 'Community Programs', value: '25+' }
  ]);

  onSectionClick(section: ClubSection): void {
    console.log(`Navigating to ${section.title}: ${section.link}`);
    // Navigation logic would go here
  }

  onLearnMore(program: CommunityProgram): void {
    console.log(`Learn more about ${program.name}`);
    // Modal or navigation logic would go here
  }
}