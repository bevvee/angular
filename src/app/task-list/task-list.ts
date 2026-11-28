import { UpperCasePipe, DatePipe } from '@angular/common';
import { Component, signal, computed, effect } from '@angular/core';
import { TitleColorPipePipe } from '../Pipe/title-color-pipe-pipe';

@Component({
  selector: 'app-task-list',
  imports: [UpperCasePipe, DatePipe, TitleColorPipePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);
  constructor() {
    effect(() => {
      console.log(`Nombre total de tâches : ${this.count()}`);
    });
  }
  add(task: Task) {
    this.tasks.update(items => [...items, task]);
  }

  addTask() {
    const newTask: Task = {
      id: this.count() + 1,
      title: 'Nouvelle tâche',
      description: 'Tâche ajoutée au clic',
      completed: false,
      priority: 'medium',
      dueDate: new Date().toISOString()
    };

    this.add(newTask);
  }

  clear() {
    this.tasks.set([]);
  }
}

export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
}