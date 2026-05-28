import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IStudent } from '../../model/std';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit,OnChanges {
isInEditMode : boolean = false
@Output() emitnewstd : EventEmitter<IStudent> = new EventEmitter<IStudent>()
@Input() geteditstds !:IStudent
@Output() getupdaedobj : EventEmitter<IStudent> = new EventEmitter<IStudent>()
@ViewChild('StudentForm') StudentForm !: NgForm
  constructor(private uuid : UuidService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditstds'].currentValue){
      this.StudentForm.form.patchValue(this.geteditstds)
      this.isInEditMode = true
    }
  }

  ngOnInit(): void {
  }
onstudentadd(){
  if(this.StudentForm.valid){
    let stdobj : IStudent = {
      ...this.StudentForm.value,stdId : this.uuid.uuid()
    }
    this.StudentForm.reset()
    this.emitnewstd.emit(stdobj)
  }
}
onUpdate(){
  if(this.StudentForm.valid){
    let updatedobj : IStudent = {
      ...this.StudentForm.value,stdId : this.geteditstds.stdId
    }
    this.StudentForm.reset()
    this.isInEditMode= false
    this.getupdaedobj.emit(updatedobj)
  }
}

}
