import { Component, input, ViewEncapsulation } from '@angular/core';
interface FormFeild {
  label: string;
  title: string;
}
@Component({
  selector: 'app-control',
  imports: [],
  templateUrl: './control.html',
  styleUrl: './control.css',
  encapsulation:ViewEncapsulation.None
})
export class Control {
 label = input.required<string>();
  // controlName = input.required<FormFeild>();
}
