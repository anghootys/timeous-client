import { TestBed } from '@angular/core/testing';

import { StatApi } from './stat.api';

describe('StatApi', () => {
  let service: StatApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
