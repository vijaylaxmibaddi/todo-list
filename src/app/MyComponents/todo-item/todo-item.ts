import { Component, OnInit,Input, Output, EventEmitter, input } from '@angular/core';
import { Todo } from "../../Todo";
import { CommonModule } from '@angular/common';
import { Todos } from '../todos/todos';

@Component({
  selector: 'app-todo-item',
  standalone:true,
  templateUrl:'./todo-item.html',
  styleUrls: ['./todo-item.css'],
  imports: [CommonModule]
})
export class TodoItem implements OnInit{
  @Input() todo!: Todo;
  @Input()i: number=0;
  @Output() todoDelete: EventEmitter<Todo> = new EventEmitter();
  @Output() todoCheckbox: EventEmitter<Todo> = new EventEmitter();
 
  constructor(){ }

  ngOnInit(): void{

  }
  onClick(todo: Todo){
    this.todoDelete.emit(todo);
    console.log("onClick has been triggered")
  }
  onCheckboxClick(todo: Todo | undefined){
    console.log(todo)
    this.todoCheckbox.emit(todo);
  }
}
