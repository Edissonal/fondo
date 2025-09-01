import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'status',
  standalone: true
})
export class StatusPipe implements PipeTransform {

  statusData!:string;
  transform(value: unknown)  {
    (value == 'active')? this.statusData = 'Activo': this.statusData = 'Desactivado';
    return this.statusData;


  }

}
