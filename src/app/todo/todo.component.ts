import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../shared/models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  constructor(
    private _matsnackbar : MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  @ViewChild('todoitem') todoitem! : ElementRef

  isInEditMode : boolean = false

  editId! : string

  todoArr : Array <Itodo> = [
    {
      todoItem : "Angular",
      todoId : "3456"
    },
    {
      todoItem : "JavaScript",
      todoId : "3356"
    },
    {
      todoItem : "Sass",
      todoId : "3496"
    }
  ]

  ontodoAdd(){

    if(this.todoitem.nativeElement.value.length > 0){
    let todo_Obj : Itodo = {
      todoItem : this.todoitem.nativeElement.value,
      todoId : Date.now().toString()
    }

    this.todoArr.push(todo_Obj)

    this._matsnackbar.open(`The todoitem with id ${todo_Obj.todoId} is Added successfully !!!`,'Close',{
      horizontalPosition : 'end',
      verticalPosition : 'bottom',
      duration : 2000
    })
  }
}

trackById(index : number, todo : Itodo){
  return todo.todoId
}

onRemove(id : string){
  let getIndex = this.todoArr.findIndex(t => t.todoId === id)

  this.todoArr.splice(getIndex,1)

  this._matsnackbar.open(`The todoitem with id ${id} is removed successfully !!!`,'Close',{
    horizontalPosition : 'end',
    verticalPosition : 'bottom',
    duration : 2000
  })
}

onEdit(t:Itodo){
  this.editId = t.todoId

  this.todoitem.nativeElement.value = t.todoItem
  this.isInEditMode = true

  
}

onUpdate(){
  let Updated_Obj : Itodo= {
    todoItem : this.todoitem.nativeElement.value,
    todoId : this.editId
  }

  let getIndex = this.todoArr.findIndex(t => t.todoId === this.editId)

  this.todoArr[getIndex]=Updated_Obj

  this.todoitem.nativeElement.value = ''

  this.isInEditMode=false

  this._matsnackbar.open(`The todoitem with id ${Updated_Obj.todoId} is updated successfully !!!`,'Close',{
    horizontalPosition : 'end',
    verticalPosition : 'bottom',
    duration : 2000
  })
}

}
