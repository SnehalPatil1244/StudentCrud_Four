import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IStudent } from '../../model/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
@Input() getstudent !: Array<IStudent>
@Output() getremoveid : EventEmitter<string> = new EventEmitter<string>()
@Output() geteditobj : EventEmitter<IStudent> = new EventEmitter<IStudent>()
  constructor(private matdialog : MatDialog) { }

  ngOnInit(): void {
  }
  onRemove(stdId : string){
    let config = new MatDialogConfig()
    config.width = '300px'
    config.disableClose = true
    config.data = `Are You Sure ? You Want To Remove The Id ${stdId}`

    let matref = this.matdialog.open(GetConfirmationComponent,config)
    matref.afterClosed().subscribe(getconfirmation =>{
      if(getconfirmation){
        this.getremoveid.emit(stdId)

      }
    })
  }

  onEdit(std : IStudent){
    this.geteditobj.emit(std)

  }
  trackByfun(index : number, std : IStudent){
    return std.stdId
  }

}
