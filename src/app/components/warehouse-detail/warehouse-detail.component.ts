import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { WarehouseService } from '../../services/warehouse.service';
import { Warehouse, Rack, RackType } from '../../models/warehouse.model';

@Component({
  selector: 'app-warehouse-detail',
  templateUrl: './warehouse-detail.component.html'
})
export class WarehouseDetailComponent implements OnInit {
  warehouse?: Warehouse;
  newType: RackType = 'A';
  permutations: string[] = [];
  error = '';
  constructor(private route: ActivatedRoute, private svc: WarehouseService, private router: Router) {}
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.load(id);
  }
  load(id: number){
    this.svc.get(id).subscribe({ next: w => this.warehouse = w, error: e => this.error = e.message });
  }
  addRack(){
    if(!this.warehouse?.id) return;
    this.svc.addRack(this.warehouse.id, { type: this.newType }).subscribe({
      next: r => { if(this.warehouse) this.warehouse.racks = [...(this.warehouse.racks||[]), r]; },
      error: e => this.error = e.message || 'Error'
    });
  }
  deleteRack(rackId?: number){
    if(!rackId) return;
    this.svc.deleteRack(rackId).subscribe({
      next: () => { if(this.warehouse) this.warehouse.racks = this.warehouse.racks?.filter(r=>r.id!==rackId); },
      error: e => this.error = e.message || 'Error'
    });
  }
  loadPermutations(){
    if(!this.warehouse?.id) return;
    this.svc.getPermutations(this.warehouse.id).subscribe({ next: p => this.permutations = p, error: e => this.error = e.message });
  }
  back(){ this.router.navigate(['/']); }
}
