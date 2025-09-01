import { Component, effect, inject, OnInit } from '@angular/core';
import { FoundserviceService } from '../../services/foundservice.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Found } from '../../interfaces/found.interface';
import { RouterLink } from "@angular/router";
import { ModalserviceService } from '../../services/modalservice.service';
import { ToastServicesService } from '../../services/toast-services.service';
import { StatusPipe } from '../../pipes/status.pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [StatusPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  lisdata:Found[]=[];

  private readonly _foundserviceService = inject(FoundserviceService);
  private readonly _modalserviceService = inject(ModalserviceService);
  private readonly _toastServicesService= inject(ToastServicesService);

  constructor(){
         effect(()=>{
        if(this._foundserviceService.reloadData()){
          this.onLoadData();
          this._foundserviceService.reloadData.set(false);
        }
      },
      { allowSignalWrites: true }
    )
  }

  ngOnInit(): void {
    this.onLoadData();

    }

    get foudatainfo (){
      return this._foundserviceService.fonudata;
    }

  onLoadData(){
         console.log('cargando')
  this._foundserviceService.getFound().subscribe({
      next: (data: any) => {
         this.lisdata = data;

      },
      error: (err) =>{
        console.error('Error:', err)
      }
    });

  }

openRegister(){
this._modalserviceService.modalRegister();
  }

 closeModal(){
  this._modalserviceService.closeModal();
 }

 editData(id:any){
  this._modalserviceService.modalRegister(id)
 }

 dataDelete(data:any){
    this._foundserviceService.dataDetele(data).subscribe({
      next:(res:any)=> {
       console.log(res)
       if(res.active == "deactivate"){
        this._toastServicesService.show('Fondo desactivado correctamente');
        this._foundserviceService.reloadData.set(true);
       }
  this._foundserviceService.fonudata =  this._foundserviceService.fonudata + data.monto_minimo;
      },
      error:(err)=> {

      },
    })
 }

}
