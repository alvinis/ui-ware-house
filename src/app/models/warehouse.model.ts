export type Family = 'EST' | 'ROB';
export type RackType = 'A'|'B'|'C'|'D';

export interface Rack {
  id?: number;
  type: RackType;
  code?: string;
}

export interface Warehouse {
  id?: number;
  name: string;
  family: Family;
  size: number;
  racks?: Rack[];
}
