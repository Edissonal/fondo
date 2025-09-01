import { Injectable } from '@angular/core';
import Swal, { SweetAlertIcon } from 'sweetalert2';
@Injectable({
  providedIn: 'root'
})
export class ToastServicesService {

  constructor() { }

  	show(message:string,action:SweetAlertIcon="success") {
		    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end', // posiciones: top, top-start, top-end, bottom, etc.
      showConfirmButton: false,
      timer: 3000, // duración en ms
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      }
    });

    Toast.fire({
      icon: action, // success, error, warning, info, question
      title: message
    });
  }
	}


