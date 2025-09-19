import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { WarehouseService } from './warehouse.service';

describe('WarehouseService', () => {
  let service: WarehouseService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [WarehouseService]
    });
    service = TestBed.inject(WarehouseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should fetch warehouses', () => {
    service.list().subscribe(data => {
      expect(data.length).toBe(1);
      expect(data[0].name).toBe('W1');
    });
    const req = httpMock.expectOne('/api/warehouses');
    expect(req.request.method).toBe('GET');
    req.flush([{id:1,name:'W1',family:'EST',size:2}]);
  });

  afterEach(()=> httpMock.verify());
});
