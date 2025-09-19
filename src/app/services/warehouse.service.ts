import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Warehouse, Rack } from '../models/warehouse.model';

@Injectable({ providedIn: 'root' })
export class WarehouseService {
  private base = '/api/warehouses';
  constructor(private http: HttpClient) {}

  list(): Observable<Warehouse[]> { return this.http.get<Warehouse[]>(this.base); }
  get(id: number) { return this.http.get<Warehouse>(`${this.base}/${id}`); }
  create(w: Warehouse) { return this.http.post<Warehouse>(this.base, w); }
  update(id: number, w: Warehouse) { return this.http.put<Warehouse>(`${this.base}/${id}`, w); }
  delete(id: number) { return this.http.delete<void>(`${this.base}/${id}`); }
  addRack(warehouseId: number, rack: Partial<Rack>) { return this.http.post<Rack>(`${this.base}/${warehouseId}/racks`, rack); }
  deleteRack(rackId: number) { return this.http.delete<void>(`${this.base}/racks/${rackId}`); }
  getPermutations(id: number) { return this.http.get<string[]>(`${this.base}/${id}/permutations`); }
}
