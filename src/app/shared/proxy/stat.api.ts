import {Injectable} from '@angular/core';
import {Proxy} from './proxy';

export enum EngineState {
  ON = "ON",
  OFF = "OFF"
}

export interface IEnginStatDTO {
  engine_state: EngineState;
}

@Injectable({
  providedIn: 'root'
})
export class StatApi extends Proxy {
  constructor() {
    super();
  }

  public getEngineStat() {
    return this.httpClient.get<IEnginStatDTO>(this.apiURL("engine_state"));
  }
}
