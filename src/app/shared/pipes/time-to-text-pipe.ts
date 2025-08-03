import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeToText'
})
export class TimeToTextPipe implements PipeTransform {

  transform(value: number): string {
    return value.toString(10).padStart(2, '0');
  }

}
