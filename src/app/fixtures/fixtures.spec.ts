import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Fixtures } from './fixtures';

describe('FixturesComponent', () => {
  let component: Fixtures;
  let fixture: ComponentFixture<Fixtures>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fixtures]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(Fixtures);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have three fixtures', () => {
    expect(component.fixtures.length).toBe(3);
  });

  it('should display fixture details correctly', () => {
    const fixtureElement: HTMLElement = fixture.nativeElement;
    const titleElement = fixtureElement.querySelector('.section-title');
    expect(titleElement?.textContent).toContain('FIXTURES');
  });
});