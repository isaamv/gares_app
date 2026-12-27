import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Comparaison } from './comparaison';

describe('Comparaison', () => {
  let component: Comparaison;
  let fixture: ComponentFixture<Comparaison>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comparaison],
    }).compileComponents();

    fixture = TestBed.createComponent(Comparaison);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
