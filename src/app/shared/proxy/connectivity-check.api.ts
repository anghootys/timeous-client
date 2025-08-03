import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Proxy} from './proxy';

@Injectable({
  providedIn: 'root'
})
export class ConnectivityCheckApi extends Proxy {
  constructor() {
    super();
  }

  public ping() {
    return this.httpClient.options<unknown>(this.apiURL("ping"), {observe: "response", mode: "cors", priority: "high"});
  }
}
