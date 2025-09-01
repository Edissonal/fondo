import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FoundserviceService {
reloadData = signal(false);
fonudata:number = 5000;

  private readonly http = inject(HttpClient);

   //implementcion de llamados
    getFound(){
      return this.http.get('http://localhost:3000/fondos');
    }

  //implementacion de envio de datos
    postData(data:any){
      console.log(data);
      const datainfo ={
        nombre: data.monimal,
        monto_minimo: data.money,
        moneda: data.category,
        categoria: data.category,
        active: "active"
      }
     return this.http.post('http://localhost:3000/fondos',datainfo);
    }

  // actualizar informacion de datos
  updateData(data:any){
       const datainfo ={
        nombre: data.monimal,
        monto_minimo: data.money,
        moneda: data.category,
        categoria: data.category,
        active: "active"
      }
    return this.http.put(`http://localhost:3000/fondos/${data.id}`,datainfo);
  }

   dataDetele(data:any){
      const datainfo ={
        active: "deactivate"
      }
    return this.http.patch(`http://localhost:3000/fondos/${data.id}`,{"active":datainfo.active});
   }
}
