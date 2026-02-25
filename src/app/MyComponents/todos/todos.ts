
import { Component, OnInit } from '@angular/core';
import { Todo } from "../../Todo";
import { CommonModule,  } from "@angular/common";
import { TodoItem } from "../todo-item/todo-item";
import { AddTodo } from "../add-todo/add-todo";
import { trigger, transition, style, animate } from '@angular/animations';

@Component({
  selector: 'app-todos',
  standalone:true,
  templateUrl: './todos.html',
  styleUrls: ['./todos.css'],
  imports: [CommonModule, TodoItem, AddTodo,] ,
  animations: [
  trigger('fadeIn', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(10px)' }),
      animate('200ms ease-out')
    ]),
    transition(':leave', [
      animate('200ms ease-in', 
        style({ opacity: 0, transform: 'translateX(20px)' })
      )
    ])
  ])
]
})
export class Todos implements OnInit{
  localItem: string | null;
  todos: Todo[] ;
  filterMode: string = 'all';
  constructor() { 
    this.localItem = localStorage.getItem("todos");
    if(this.localItem == null){
      this.todos = [];
    }
      else{
      this.todos = JSON.parse(this.localItem);
    }
  } 
  ngOnInit() : void {
  }
  getActiveCount() {
  return this.todos.filter(t => t.active).length;
}

getCompletedCount() {
  return this.todos.filter(t => !t.active).length;
}

clearCompleted() {
  this.todos = this.todos.filter(t => t.active);
  localStorage.setItem("todos", JSON.stringify(this.todos));
}

  filterTodos(mode: string) {
  this.filterMode = mode;
}

getFilteredTodos() {
  if (this.filterMode === 'active') {
    return this.todos.filter(t => t.active);
  }
  if (this.filterMode === 'completed') {
    return this.todos.filter(t => !t.active);
  }
  return this.todos;
}

  deleteTodo(todo:Todo){
    console.log(todo);
    const index = this.todos.indexOf(todo);
    this.todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(this.todos));
  }
  addTodo(todo:Todo){
    console.log(todo);
    this.todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(this.todos));
  }
  ToggleTodo(todo:Todo){
    const index = this.todos.indexOf(todo);
    this.todos[index].active = !this.todos[index].active;
    localStorage.setItem("todos", JSON.stringify(this.todos));
    console.log(todo)
  }
}   





