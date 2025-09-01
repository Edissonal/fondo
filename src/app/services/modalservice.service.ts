import { NgbModalOptions } from './../../../node_modules/@ng-bootstrap/ng-bootstrap/modal/modal-config.d';
import { inject, Injectable } from '@angular/core';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RegisterfoundComponent } from '../components/registerfound/registerfound.component';
@Injectable({
  providedIn: 'root'
})
export class ModalserviceService {

  private readonly _modalservice = inject(NgbModal);
    modal:any;

  /*modal para campo de detalles*/
  modalRegister(data?:any) {
    this.modal = this._modalservice.open(RegisterfoundComponent, { backdrop: "static", size: "md", centered: true });
    this.modal.componentInstance.data = data;
  }

 //abrir modal de resultados
  closeModal() {
    this.modal.close();
  }



}
