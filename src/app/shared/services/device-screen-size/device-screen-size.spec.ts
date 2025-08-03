import { TestBed } from '@angular/core/testing';

import { DeviceScreenSize } from './device-screen-size';

describe('DeviceScreenSize', () => {
  let service: DeviceScreenSize;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeviceScreenSize);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
