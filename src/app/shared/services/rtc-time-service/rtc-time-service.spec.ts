import { TestBed } from '@angular/core/testing';

import { RtcTimeService } from './rtc-time-service';

describe('RtcTimeService', () => {
  let service: RtcTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RtcTimeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
