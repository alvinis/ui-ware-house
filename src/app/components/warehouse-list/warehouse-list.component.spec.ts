import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WarehouseListComponent } from './warehouse-list.component';
import { WarehouseService } from '../../services/warehouse.service';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

describe('WarehouseListComponent', () => {
  let component: WarehouseListComponent;
  let fixture: ComponentFixture<WarehouseListComponent>;
  let mockSvc: any;

  beforeEach(async () => {
    mockSvc = { list: () => of([{id:1,name:'W1',family:'EST',size:2}]) };
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [WarehouseListComponent],
      providers: [{ provide: WarehouseService, useValue: mockSvc }]
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should show warehouses', () => {
    expect(component.warehouses.length).toBe(1);
    expect(component.warehouses[0].name).toBe('W1');
  });
});
