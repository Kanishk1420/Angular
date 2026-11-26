import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApisWithJsonServer } from './apis-with-json-server';

describe('ApisWithJsonServer', () => {
  let component: ApisWithJsonServer;
  let fixture: ComponentFixture<ApisWithJsonServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApisWithJsonServer],
    }).compileComponents();

    fixture = TestBed.createComponent(ApisWithJsonServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
