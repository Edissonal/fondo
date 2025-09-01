import { TestBed } from '@angular/core/testing';

import { FoundserviceService } from './foundservice.service';

describe('FoundserviceService', () => {
  let service: FoundserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoundserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
