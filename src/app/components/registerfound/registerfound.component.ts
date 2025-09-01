import { Component, inject, Input, input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FoundserviceService } from '../../services/foundservice.service';
import { error } from 'console';
import { ModalserviceService } from '../../services/modalservice.service';
import { ToastServicesService } from '../../services/toast-services.service';
@Component({
  selector: 'app-registerfound',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './registerfound.component.html',
  styleUrl: './registerfound.component.scss'
})
export class RegisterfoundComponent implements OnInit {

  @Input() data:any;
  public fb = new FormBuilder();
  private readonly _foundserviceService = inject(FoundserviceService);
  private readonly _modalserviceService = inject(ModalserviceService);
  private readonly _toastServicesService= inject(ToastServicesService);

  public formData:FormGroup = this.fb.group({
    category: ['', [Validators.required]],
    money: ['', [Validators.required, Validators.min(999),Validators.max(99999)]],
    monimal: ['', [Validators.required, Validators.minLength(4)]],
  })

   ngOnInit(): void {
    console.log(this.data);
    if(this.data){
      this.EditData();
    }
  }


  EditData(){
    console.log('entro')
   this.formData.patchValue({
    category: this.data.moneda,
    money: this.data.monto_minimo,
    monimal:this.data.nombre
  })

  }


  validFields(campo: any) {
    return (
      this.formData.controls[campo].errors && this.formData.controls[campo].touched
    );
  }

  senData(){
   console.log(this.formData.value);

   if(this.formData.invalid){
    this.formData.markAllAsTouched();
    this._toastServicesService.show('Formulario de fondo invalido','error');
    return
   }

   if(this.data){
  this.updateData(this.formData.value)
   }else{
   this.sendata(this.formData.value);
   }

  }


  sendata(data:any){

  this._foundserviceService.postData(data)
   .subscribe({
next:(value:any)=> {
  console.log(value)
  if(value.id !== ""){
  this._toastServicesService.show('El registro Fue Exitoso');
  this._modalserviceService.closeModal();
  this._foundserviceService.reloadData.set(true);
  this.calculateFound()
  }

},
error:(err)=> {
console.log(err)
},
   })
  }

  updateData(data:any){
    data.id = this.data.id
     this._foundserviceService.updateData(data)
   .subscribe({
next:(value:any)=> {
  console.log(value)
  if(value.id !== ""){
  this._toastServicesService.show('El Actualizado con Exitoso');
  this._modalserviceService.closeModal();
  this._foundserviceService.reloadData.set(true);
  this.calculateFound()
  }

},
error:(err)=> {
console.log(err)
},
   })
  }


  close(){
    this._modalserviceService.closeModal();
  }

  calculateFound(){
  const {money} = this.formData.value;
  if(this._foundserviceService.fonudata >= money){
  this._foundserviceService.fonudata =  this._foundserviceService.fonudata - money;
  console.log(this._foundserviceService.fonudata)
  }else{
      this._toastServicesService.show('no tiene fondos sufienientes', 'error');
  }

  }
}

