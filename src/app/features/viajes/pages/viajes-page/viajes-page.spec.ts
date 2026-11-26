import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViajesPage } from './viajes-page';

describe('ViajesPage', () => {
  let component: ViajesPage;
  let fixture: ComponentFixture<ViajesPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViajesPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ViajesPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
