// ...existing code...
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  task = "";
  taskList: { id: number; task: string; completed: boolean }[] = [];
  editingTaskId: number | null = null;
  editingTaskText: string = '';
  filter: 'all' | 'active' | 'completed' = 'all';

  get hasCompletedTasks(): boolean {
    return this.taskList.some((t) => t.completed);
  }

  get filteredTaskList() {
    if (this.filter === 'active') {
      return this.taskList.filter(t => !t.completed);
    } else if (this.filter === 'completed') {
      return this.taskList.filter(t => t.completed);
    }
    return this.taskList;
  }

  setFilter(filter: 'all' | 'active' | 'completed') {
    this.filter = filter;
  }

  addTask() {
    if (this.task.trim()) {
      this.taskList.push({ id: this.taskList.length + 1, task: this.task, completed: false });
      this.task = '';
    }
  }

  deleteTask(taskId: number) {
    this.taskList = this.taskList.filter((item) => item.id != taskId);
  }

  toggleCompleted(taskId: number) {
    const task = this.taskList.find((item) => item.id === taskId);
    if (task) {
      task.completed = !task.completed;
    }
  }

  startEditTask(taskId: number, currentText: string) {
    this.editingTaskId = taskId;
    this.editingTaskText = currentText;
  }

  saveEditTask(taskId: number) {
    const task = this.taskList.find((item) => item.id === taskId);
    if (task && this.editingTaskText.trim()) {
      task.task = this.editingTaskText;
    }
    this.editingTaskId = null;
    this.editingTaskText = '';
  }

  cancelEditTask() {
    this.editingTaskId = null;
    this.editingTaskText = '';
  }

  clearCompleted(): void {
    this.taskList = this.taskList.filter(t => !t.completed);
  }
}
