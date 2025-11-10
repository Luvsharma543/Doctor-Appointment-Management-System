import { Component } from '@angular/core';
import { Doctor } from '../../Services/doctor';
import { Auth } from '../../Services/auth';
import { Appointment } from '../../Models/appointment';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-doctor-dashboard',
  imports: [BaseChartDirective],
  templateUrl: './doctor-dashboard.html',
  styleUrl: './doctor-dashboard.css'
})
export class DoctorDashboard {
  appointments:Appointment[] = [];
  requestedAppointments:Appointment[] = [];
  acceptedAppointments:Appointment[] = [];
  completedAppointments:Appointment[] = [];

  constructor(public auth: Auth,private doctorService:Doctor) {
    this.doctorService.getDoctorAppointments().subscribe({
      next: (response) => {
        this.doctorService.appointments = response;
        this.appointments=this.doctorService.appointments;
        this.requestedAppointments=this.appointments.filter(a=>a.status=='Requested');
        this.acceptedAppointments=this.appointments.filter(a=>a.status=='Accepted');
        this.completedAppointments=this.appointments.filter(a=>a.status=='Completed');

        console.log("requested",this.requestedAppointments);
        console.log("accepted",this.acceptedAppointments);
        console.log("completed",this.completedAppointments);
        this.updateChart();
        console.log(this.doctorService.appointments);
      
      },
      error: (err) => {
        console.error('Error loading appointments:', err);
      }
    });
  }
  public chartData: ChartConfiguration<'doughnut'>['data']= {
    labels: ['Requested', 'Accepted', 'Completed'],
    datasets: [
      {
        data: [4, 7, 9],
        backgroundColor: ['#FF6384','#36A2EB','#4CAF50'],
        hoverOffset: 15,
        borderColor:'#fff',
        borderWidth:2
      }
    ]
  };
  public chartType: ChartType = 'doughnut';
  public chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#333', font: { size: 14 } }
      },
      title: {
        display: true,
        text: 'Appointment Status Overview',
        color: '#444',
        font: { size: 18, weight: 'bold' }
      }
    },
    cutout: '70%',
  };

    updateChart(): void {
    // console.log("updating chart", this.chartData);
    // this.chartData.datasets[0].data = [
    //   this.requestedAppointments.length,
    //   this.acceptedAppointments.length,
    //   this.completedAppointments.length
    // ];
     this.chartData = {
      labels: ['Requested', 'Accepted', 'Completed'],
      datasets: [
        {
          data: [this.requestedAppointments.length, this.acceptedAppointments.length, this.completedAppointments.length],
          backgroundColor: ['#FF6384','#36A2EB','#4CAF50'],
          hoverOffset: 15,
          borderColor:'#fff',
          borderWidth:2
        }
      ]
    };
    console.log("updated chart", this.chartData.datasets[0].data);
  }
}