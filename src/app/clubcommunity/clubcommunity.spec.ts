import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Clubcommunity } from './clubcommunity';

describe('Clubcommunity', () => {
  let component: Clubcommunity;
  let fixture: ComponentFixture<Clubcommunity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Clubcommunity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Clubcommunity);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct title', () => {
    expect(component.title()).toBe('Club & Community');
  });

  it('should have 6 club sections', () => {
    expect(component.clubSections().length).toBe(6);
  });

  it('should have correct club sections', () => {
    const sections = component.clubSections();
    const expectedTitles = [
      'Club History',
      'The LFC Foundation', 
      'Academy',
      'Anfield Stadium',
      'Training Ground',
      'Club Officials'
    ];
    
    sections.forEach((section, index) => {
      expect(section.title).toBe(expectedTitles[index]);
      expect(section.description).toBeTruthy();
      expect(section.icon).toBeTruthy();
      expect(section.link).toBeTruthy();
    });
  });

  it('should have 4 community programs', () => {
    expect(component.communityPrograms().length).toBe(4);
  });

  it('should have correct community programs', () => {
    const programs = component.communityPrograms();
    const expectedPrograms = [
      'Red Neighbours',
      'Premier League Kicks',
      'LFC International Academies',
      'Disability Programs'
    ];
    
    programs.forEach((program, index) => {
      expect(program.name).toBe(expectedPrograms[index]);
      expect(program.description).toBeTruthy();
      expect(program.image).toBeTruthy();
      expect(program.participants).toBeTruthy();
    });
  });

  it('should have 4 stats items', () => {
    expect(component.stats().length).toBe(4);
  });

  it('should have correct stats', () => {
    const stats = component.stats();
    const expectedStats = [
      { label: 'Years of History', value: '132' },
      { label: 'European Cups', value: '6' },
      { label: 'League Titles', value: '19' },
      { label: 'Community Programs', value: '25+' }
    ];
    
    stats.forEach((stat, index) => {
      expect(stat.label).toBe(expectedStats[index].label);
      expect(stat.value).toBe(expectedStats[index].value);
    });
  });

  it('should handle section click', () => {
    spyOn(console, 'log');
    const testSection = component.clubSections()[0];
    
    component.onSectionClick(testSection);
    
    expect(console.log).toHaveBeenCalledWith(`Navigating to ${testSection.title}: ${testSection.link}`);
  });

  it('should handle learn more click', () => {
    spyOn(console, 'log');
    const testProgram = component.communityPrograms()[0];
    
    component.onLearnMore(testProgram);
    
    expect(console.log).toHaveBeenCalledWith(`Learn more about ${testProgram.name}`);
  });

  it('should render title in template', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.main-title')?.textContent).toContain('Club & Community');
  });

  it('should render all club sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const clubCards = compiled.querySelectorAll('.club-card');
    expect(clubCards.length).toBe(6);
  });

  it('should render all community programs', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const programCards = compiled.querySelectorAll('.program-card');
    expect(programCards.length).toBe(4);
  });

  it('should render all stats', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const statItems = compiled.querySelectorAll('.stat-item');
    expect(statItems.length).toBe(4);
  });

  it('should render YNWA section', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const ynwaSection = compiled.querySelector('.ynwa-section');
    const ynwaTitle = compiled.querySelector('.ynwa-title');
    
    expect(ynwaSection).toBeTruthy();
    expect(ynwaTitle?.textContent).toContain("You'll Never Walk Alone");
  });

  it('should render CTA section with buttons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const ctaSection = compiled.querySelector('.cta-section');
    const ctaButtons = compiled.querySelectorAll('.cta-button');
    
    expect(ctaSection).toBeTruthy();
    expect(ctaButtons.length).toBe(3);
  });
});