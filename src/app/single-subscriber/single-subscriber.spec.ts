import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SingleSubscriber } from './single-subscriber';

describe('SingleSubscriber', () => {
  let component: SingleSubscriber;
  let fixture: ComponentFixture<SingleSubscriber>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleSubscriber],
    }).compileComponents();

    fixture = TestBed.createComponent(SingleSubscriber);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
