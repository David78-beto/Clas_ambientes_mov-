import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { InfoEntregaComponent } from './info-entrega.component';

describe('InfoEntregaComponent', () => {
  let component: InfoEntregaComponent;
  let fixture: ComponentFixture<InfoEntregaComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [InfoEntregaComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InfoEntregaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
