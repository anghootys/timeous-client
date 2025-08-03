import { Injectable } from '@angular/core';
import {Proxy} from './proxy';

@Injectable({
  providedIn: 'root'
})
export class TestApi extends Proxy {
  constructor() {
    super();
  }

  public testSwitch() {
    return this.httpClient.post(this.apiURL("test_switch"), undefined, {observe: "response"});
  }
}
