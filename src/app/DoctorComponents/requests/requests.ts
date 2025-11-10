import { Component } from '@angular/core';
import { Auth } from '../../Services/auth';
import { Doctor } from '../../Services/doctor';
import { Appointment } from '../../Models/appointment';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatusDto } from '../../Models/statusDto';
declare var bootstrap: any;
@Component({
  selector: 'app-requests',
  imports: [DatePipe,CommonModule,FormsModule],
  templateUrl: './requests.html',
  styleUrl: './requests.css'
})
export class Requests {
  
appointments:Appointment[] = [];
rejectedReason:string='';
fromTime:Date=new Date();
toTime:Date=new Date();
appointmentId:number=0;

constructor(public auth: Auth,private doctorService:Doctor) {
   this.appointments=this.doctorService.appointments.filter(a=>a.status=='Requested');
        console.log(this.doctorService.appointments);
}

  ngOnInit(): void {
    // this.appointments=this.doctorService.appointments.filter(a=>a.status=='Requested');
    // console.log("appp",this.appointments);
   }
  updateStatus(status:string){
    var appointmentId=this.appointmentId;
    console.log("kjsbkjasb",appointmentId,status);
    if(status=='Rejected'){
      var statuss:StatusDto={
        status:status,
        reasonOfRejection:this.rejectedReason
      };
    }
    else{
      statuss={
        status:status,
        fromTime:this.fromTime,
        toTime:this.toTime
      };
    }
    this.doctorService.updateAppointmentStatus(appointmentId,statuss).subscribe({
      next:(res)=>{
        alert('Appointment '+status+' successfully');
        this.appointments=this.appointments.filter(a=>a.id!=appointmentId);
      },
      error:(err)=>{
        console.error('Error updating appointment status:', err);
        alert(err.error); 
      }
    });                                                   
  }

  openRejectModal(appointmentId?:number) {
      this.appointmentId=appointmentId!;
      const modal = new bootstrap.Modal(document.getElementById('rejectedModal'));
      modal.show();
    }
  
  openAcceptModal(appointmentId?:number){
    this.appointmentId=appointmentId!;
    const modal = new bootstrap.Modal(document.getElementById('acceptModal'));
      modal.show();
  }
}
