import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Homesection } from './homesection';

describe('Homesection', () => {
  let component: Homesection;
  let fixture: ComponentFixture<Homesection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homesection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Homesection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
