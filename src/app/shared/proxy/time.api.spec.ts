import { TestBed } from '@angular/core/testing';

import { TimeApi } from './time.api';

describe('TimeApi', () => {
  let service: TimeApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TimeApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
