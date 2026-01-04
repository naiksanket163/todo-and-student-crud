import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../shared/models/std';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {

  constructor(
    private _matsnackbar : MatSnackBar,
    private _matdialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  isInEditMode : boolean = false

  editid! : string

  trackById(index : number, std : Istd){
    return std.id
  }

  @ViewChild('fname') fname! : ElementRef
  @ViewChild('lname') lname! : ElementRef
  @ViewChild('email') email! : ElementRef
  @ViewChild('contact') contact! : ElementRef

  stdArr : Array<Istd> = [
    {
      fname : 'priya',
      lname : 'joshi',
      email : 'priya@gmail.com',
      contact : '1234567890',
      id : '123'
    },
    {
      fname : 'saurabh',
      lname : 'mule',
      email : 'saurabh@gmail.com',
      contact : '1234567889',
      id : '124'
    }
  ]

  onstdAdd(){
    if(this.fname.nativeElement.value.length > 0){
    let std_Obj: Istd={
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      email : this.email.nativeElement.value,
      contact : this.contact.nativeElement.value,
      id : Date.now().toString()
    }
  
    this.stdArr.push(std_Obj)

    this.fname.nativeElement.value = ''
    this.lname.nativeElement.value = ''
    this.email.nativeElement.value = ''
    this.contact.nativeElement.value = ''
  }

  this._matsnackbar.open(`The student Added successfully !!!`,'Close',{
    horizontalPosition : 'end',
    verticalPosition : 'bottom',
    duration : 2000
  })
}

  onRemove(id : string){

    let matconfig = new MatDialogConfig
    
    matconfig.disableClose = true;

    matconfig.width = '500px'

    let MatDialog = this._matdialog.open(GetconfirmComponent,matconfig)

    MatDialog.afterClosed()
    .subscribe((res) => {
      if(res){
        let getIndex = this.stdArr.findIndex(s => s.id === id)

    this.stdArr.splice(getIndex,1)
      }
    })

    this._matsnackbar.open(`The student with id ${id} is removed successfully`,'Close',{
      horizontalPosition : 'end',
      verticalPosition : 'bottom',
      duration : 2000
    })

    
  }

  onEdit(t : Istd){
    this.editid = t.id
    this.fname.nativeElement.value = t.fname,
    this.lname.nativeElement.value = t.lname,
    this.email.nativeElement.value = t.email,
    this.contact.nativeElement.value = t.contact,

    this.isInEditMode = true
  }

  onUpdate(){
    let Updated_OBJ : Istd = {
      fname : this.fname.nativeElement.value,
      lname : this.lname.nativeElement.value,
      email : this.email.nativeElement.value,
      contact : this.contact.nativeElement.value,
      id : this.editid
    }

    let getIndex = this.stdArr.findIndex(s => s.id === this.editid)

    this.stdArr[getIndex]=Updated_OBJ

    this.fname.nativeElement.value = ''
    this.lname.nativeElement.value = ''
    this.email.nativeElement.value = ''
    this.contact.nativeElement.value = ''

    this.isInEditMode = false

    this._matsnackbar.open(`The student with id ${Updated_OBJ.id} is updated successfully`,'Close',{
      horizontalPosition : 'end',
      verticalPosition : 'bottom',
      duration : 2000
    })
  }



}
