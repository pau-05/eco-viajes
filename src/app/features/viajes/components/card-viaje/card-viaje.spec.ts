import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardViaje } from './card-viaje';

describe('CardViaje', () => {
  let component: CardViaje;
  let fixture: ComponentFixture<CardViaje>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardViaje],
    }).compileComponents();

    fixture = TestBed.createComponent(CardViaje);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
