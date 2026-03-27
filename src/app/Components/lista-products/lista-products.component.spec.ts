import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ListaProductsComponent } from './lista-products.component';

describe('ListaProductsComponent', () => {
  let component: ListaProductsComponent;
  let fixture: ComponentFixture<ListaProductsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ListaProductsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
