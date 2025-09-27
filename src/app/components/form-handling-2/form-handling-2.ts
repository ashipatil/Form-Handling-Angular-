import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export function commonPasswordValidator(control:AbstractControl){
  let commonPasswords = ["abcd","1234","password"];

  if(control.value && commonPasswords.includes(control.value)){
    return {'commonPassword':true}
  }else{
    return null
  }
}

@Component({
  selector: 'app-form-handling-2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-handling-2.html',
  styleUrl: './form-handling-2.css'
})
export class FormHandling2 {
 userForm!:FormGroup;

  constructor(private formbuilder :FormBuilder)
  {
    this.userForm = this.formbuilder.group({
      name:['nisha',[Validators.required,Validators.minLength(3)]],
      email:['a@gmail.com',[Validators.required,Validators.email]],
      password:['',[Validators.required, commonPasswordValidator]]
    })
  }
  onSubmit()
  {
  console.log(this);
  
  }


}
