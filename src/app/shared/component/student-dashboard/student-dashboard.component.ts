import { Component, OnInit } from '@angular/core';
import { IStudent } from '../../model/std';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {
  StdArr : Array<IStudent> = [
      {

            fname: "may",
            lname: "Doe",
            email: "May@gmail.com",
            contact: "9876543210",
            stdId: '123',
            isActive: true
        },
        {
            fname: "Snehal",
            lname: "Patil",
            email: "snehal.patil@gmail.com",
            contact: "9123456780",
            stdId: '124',
            isActive: false
        },
        {

            fname: "june",
            lname: "Doe",
            email: "june@gmail.com",
            contact: "9988776655",
            stdId: '125',
            isActive: true
        },
        {

            fname: "Rocky",
            lname: "sharma",
            email: "Rocky@gmail.com",
            contact: "9012345678",
            stdId: '126',
            isActive: false
        }
    ];
  constructor(private snackbar : SnackbarService) { }
geteditstudent !: IStudent
  ngOnInit(): void {
  }

  onaddstd(stdobj : IStudent){
    this.StdArr.push(stdobj)
    this.snackbar.opensnackbar(`The New  Student Is ${stdobj.fname} ${stdobj.lname} Is Added Successfully !!`)
  }
  onRemove(stdId : string){
    let getindex = this.StdArr.findIndex(s => s.stdId === stdId)
    this.StdArr.splice(getindex,1)
    this.snackbar.opensnackbar(`The Student Is Removed Successfully !!!`)
  }
  onEditstd(std : IStudent){
    this.geteditstudent = std

  }
  onupdatestd(updatedobj : IStudent){
    let getindex = this.StdArr.findIndex(s => s.stdId === updatedobj.stdId)
    this.StdArr[getindex] = updatedobj
    this.snackbar.opensnackbar(`The Student Is ${updatedobj.fname} Updated Successfully !!`)
  }

}
