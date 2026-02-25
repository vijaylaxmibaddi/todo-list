import { Component,EventEmitter, OnInit,Output } from '@angular/core';
import { Todo } from '../../Todo';
import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-todo',
  imports:[FormsModule],
  templateUrl: './add-todo.html',
  styleUrls: ['./add-todo.css'],
})
export class AddTodo implements OnInit {
  title!:string;
  desc!:string;
  @Output() todoAdd: EventEmitter<Todo> = new EventEmitter();
  constructor(){ }

  ngOnInit(): void{
  }
  onSubmit(){
    const todo ={
      sno: 8,
      title:this.title,
      desc: this.desc,
      active: true
    }
    this.todoAdd.emit(todo);
  } 
}
