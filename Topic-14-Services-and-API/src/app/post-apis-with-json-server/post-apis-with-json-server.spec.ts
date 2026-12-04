import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostApisWithJsonServer } from './post-apis-with-json-server';

describe('PostApisWithJsonServer', () => {
  let component: PostApisWithJsonServer;
  let fixture: ComponentFixture<PostApisWithJsonServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostApisWithJsonServer],
    }).compileComponents();

    fixture = TestBed.createComponent(PostApisWithJsonServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
