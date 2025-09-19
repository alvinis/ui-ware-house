import { Component, OnInit } from '@angular/core';
import { WarehouseService } from '../../services/warehouse.service';
import { Warehouse } from '../../models/warehouse.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-warehouse-list',
  templateUrl: './warehouse-list.component.html'
})
export class WarehouseListComponent implements OnInit {
  warehouses: Warehouse[] = [];
  loading = false;
  error = '';
  constructor(private svc: WarehouseService, private router: Router) {}
  ngOnInit(): void { this.refresh(); }
  refresh(){ this.loading = true; this.svc.list().subscribe({
    next: data => { this.warehouses = data; this.loading = false; },
    error: err => { this.error = err.message || 'Error'; this.loading = false; }
  }); }
  goNew(){ this.router.navigate(['/warehouses/new']); }
  view(id?: number){ if(id) this.router.navigate([`/warehouses/${id}`]); }
}
