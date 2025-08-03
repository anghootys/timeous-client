import { Injectable } from '@angular/core';
import {Proxy} from './proxy';

export interface ITimeDTO {
  time: string;
}

@Injectable({
  providedIn: 'root'
})
export class TimeApi extends Proxy {
  constructor() {
    super();
  }

  public getTime() {
    return this.httpClient.get<ITimeDTO>(this.apiURL("time"));
  }
}
