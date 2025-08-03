import { TestBed } from '@angular/core/testing';

import { ConnectivityCheckApi } from './connectivity-check.api';

describe('ConnectivityCheckApi', () => {
  let service: ConnectivityCheckApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConnectivityCheckApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
