import {inject, Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {LocalStorage} from '../local-storage/local-storage';

export const IP_ADDRESS_CACHE_KEY = "timeous_board_ip"

export interface IBoardIP {
  ip: string;
}

export function isIPAddressValid(ip: string): boolean {
  const ipv4Regex = /^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]\d|\d)){3}$/;
  return ipv4Regex.test(ip);
}

@Injectable({
  providedIn: 'root'
})
export class IpService {
  private localStorageService = inject(LocalStorage);
  private ipAddress = new BehaviorSubject<string>("127.0.0.1");

  constructor() {
    const cachedIP = this.localStorageService.fetch<IBoardIP>(IP_ADDRESS_CACHE_KEY);
    if (cachedIP) {
      this.ipAddress.next(cachedIP.ip);
    }
  }

  public get boardIP() {
    return this.ipAddress.value;
  }

  public get boardIP$() {
    return this.ipAddress.asObservable();
  }

  public changeBoardIP(ip: string) {
    if (this.boardIP == ip)
      return;

    if (!isIPAddressValid(ip)) {
      return false;
    }

    this.localStorageService.set<IBoardIP>(IP_ADDRESS_CACHE_KEY, {ip});
    this.ipAddress.next(ip);
    return true;
  }
}
