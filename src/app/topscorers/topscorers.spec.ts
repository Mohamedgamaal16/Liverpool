import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Topscorers } from './topscorers';

describe('TopscorersComponent', () => {
  let component: Topscorers;
  let fixture: ComponentFixture<Topscorers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Topscorers]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Topscorers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have three top scorers', () => {
    expect(component.topScorers.length).toBe(3);
  });

  it('should have three academy news items', () => {
    expect(component.academyNews.length).toBe(3);
  });

  it('should display section titles correctly', () => {
    const fixtureElement: HTMLElement = fixture.nativeElement;
    const titleElement = fixtureElement.querySelector('.section-title');
    expect(titleElement?.textContent).toContain("MEN'S TOP SCORERS & ACADEMY");
  });
});