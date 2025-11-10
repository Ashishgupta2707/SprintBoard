import { Component,EventEmitter, Output, Input } from '@angular/core';
import { Task } from '../../Model/Task';

@Component({
  selector: 'app-task-details',
  imports: [],
  templateUrl: './task-details.html',
  styleUrl: './task-details.scss',
})
export class TaskDetails {
  @Output()
  CloseDetailView: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input() currentTask: Task | null = null;

  OnCloseTaskDetail(){
    this.CloseDetailView.emit(false);
  }
}
