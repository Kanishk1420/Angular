import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiInAngular } from './api-in-angular';

describe('ApiInAngular', () => {
  let component: ApiInAngular;
  let fixture: ComponentFixture<ApiInAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiInAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(ApiInAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
