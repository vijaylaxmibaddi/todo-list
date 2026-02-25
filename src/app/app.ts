import { Component } from '@angular/core';
import { Todos } from "./MyComponents/todos/todos";
import { TodoItem } from './MyComponents/todo-item/todo-item';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from "./app.routes";


@Component({
  selector: 'app-root',
  standalone: true,
  // imports:[CommonModule,],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [CommonModule, FormsModule, AppRoutingModule]

})
export class AppComponent{
  title = 'cwh-todo-list';
  constructor(){
    setTimeout(() => {
     this.title = "Changed title";
    },2000);
  }
}
