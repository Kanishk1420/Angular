import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeleteApisWithJsonServer } from './delete-apis-with-json-server';

describe('DeleteApisWithJsonServer', () => {
  let component: DeleteApisWithJsonServer;
  let fixture: ComponentFixture<DeleteApisWithJsonServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteApisWithJsonServer],
    }).compileComponents();

    fixture = TestBed.createComponent(DeleteApisWithJsonServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
