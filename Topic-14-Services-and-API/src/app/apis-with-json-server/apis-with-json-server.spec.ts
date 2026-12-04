import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { ApisWithJsonServer } from './apis-with-json-server';

describe('ApisWithJsonServer', () => {
  let component: ApisWithJsonServer;
  let fixture: ComponentFixture<ApisWithJsonServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApisWithJsonServer],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(ApisWithJsonServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
