import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientNavBar } from './patient-nav-bar';

describe('PatientNavBar', () => {
  let component: PatientNavBar;
  let fixture: ComponentFixture<PatientNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientNavBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientNavBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
