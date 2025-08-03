import { TestBed } from '@angular/core/testing';

import { SchedulerApi } from './scheduler.api';

describe('SchedulerApi', () => {
  let service: SchedulerApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SchedulerApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
