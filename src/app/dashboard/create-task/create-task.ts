import { Component, EventEmitter, Output, Input, ViewChild } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { Task } from '../../Model/Task';

@Component({
  selector: 'app-create-task',
  imports: [FormsModule],
  templateUrl: './create-task.html',
  styleUrl: './create-task.scss',
})
export class CreateTask {
  @Input() isEditMode: boolean = false;

  @Input() selectedTask: Task | null = null;

  @ViewChild('taskForm') taskForm: NgForm;

  @Output()
  CloseForm: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Output()
  EmitTaskData: EventEmitter<Task> = new EventEmitter<Task>();

  ngAfterViewInit(){
    if (this.selectedTask && this.taskForm) {
      setTimeout(() => {
        this.taskForm.form.patchValue(this.selectedTask);
      }, 0);
    }
  }

  OnCloseForm(){
    this.CloseForm.emit(false);
  }

  OnFormSubmitted(form: NgForm){
    this.EmitTaskData.emit(form.value);
    this.CloseForm.emit(false);
  }
}
