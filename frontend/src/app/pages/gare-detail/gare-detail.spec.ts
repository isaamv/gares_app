import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GareDetail } from './gare-detail';

describe('GareDetail', () => {
  let component: GareDetail;
  let fixture: ComponentFixture<GareDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GareDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(GareDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
