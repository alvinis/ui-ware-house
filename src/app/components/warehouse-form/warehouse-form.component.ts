import { Component } from '@angular/core';
import { WarehouseService } from '../../services/warehouse.service';
import { Router } from '@angular/router';
import { Warehouse } from '../../models/warehouse.model';

@Component({
  selector: 'app-warehouse-form',
  templateUrl: './warehouse-form.component.html'
})
export class WarehouseFormComponent {
  model: Warehouse = { name: '', family: 'EST', size: 1, racks: [] };
  saving = false;
  error = '';
  constructor(private svc: WarehouseService, private router: Router) {}
  save(){
    this.saving = true;
    this.svc.create(this.model).subscribe({
      next: () => { this.saving = false; this.router.navigate(['/']); },
      error: e => { this.error = e.message || 'Error'; this.saving = false; }
    });
  }
}
