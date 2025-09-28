import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sellessection } from './sellessection';

describe('Sellessection', () => {
  let component: Sellessection;
  let fixture: ComponentFixture<Sellessection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sellessection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sellessection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
