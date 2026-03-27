import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { InfoPagoComponent } from './info-pago.component';

describe('InfoPagoComponent', () => {
  let component: InfoPagoComponent;
  let fixture: ComponentFixture<InfoPagoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [InfoPagoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InfoPagoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
