import { Component } from '@angular/core';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { retry } from 'rxjs';

@Component({
  selector: 'app-crud',
   standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crud.component.html',
  styleUrl: './crud.component.css'
})
export class CrudComponent {
  form! : FormGroup ;
  mode : 'add' | 'edit' = 'add'
  employees : any[] = [];
constructor(
  private fb : FormBuilder
) {
this.resetForm()
}

resetForm(){
  this.form = this.fb.group({
    id: [null],
    name : ['', [Validators.required]],
    email : [''],
    phone : ['']
  })
}

onSubmit(){
  if(this.mode === 'edit'){
    const index = this.employees.findIndex(e => e.id === this.form.value.id);
    this.employees[index] = this.form.value;
    this.resetForm();
    this.mode = 'add';
    return;
  }
  this.employees.push({...this.form.value, id :new Date().getTime()});
  this.resetForm();
}

handleRemove(i : any){
  this.employees.splice(i,1);
}

handleEdit(i : any){
  this.mode = 'edit';
  this.form.patchValue(this.employees[i]);
}
}
