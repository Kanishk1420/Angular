import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesInAngular } from './services-in-angular';

describe('ServicesInAngular', () => {
  let component: ServicesInAngular;
  let fixture: ComponentFixture<ServicesInAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesInAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(ServicesInAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
