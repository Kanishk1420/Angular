import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetApisWithJsonServer } from './get-apis-with-json-server';

describe('GetApisWithJsonServer', () => {
  let component: GetApisWithJsonServer;
  let fixture: ComponentFixture<GetApisWithJsonServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetApisWithJsonServer],
    }).compileComponents();

    fixture = TestBed.createComponent(GetApisWithJsonServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
