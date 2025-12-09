import {
  Component,
  ElementRef,
  Host,
  HostListener,
  inject,
  input,
  ViewChild,
  viewChild,
  ViewChildren,
  viewChildren,
  ViewEncapsulation,
} from '@angular/core';
import { ButtonComponent } from '../../../shared/button/button.component';
import { Control } from '../../../shared/control/control';
import { FormsModule } from '@angular/forms';
import { form } from '@angular/forms/signals';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, Control, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'control',
    '(click)': 'onClick()',
  },
})
export class NewTicketComponent {
  // @HostListener('click') onClick(){
  //   console.log('Clicked !')
  // }
// @ViewChild('form') form?:ElementRef<HTMLFormElement>
@ViewChildren('ButtonComponent') button?:ElementRef<HTMLFormElement> // normal viewchild with  ElementRef<HTMLFormElement>  type
private form = viewChild.required<ElementRef<HTMLFormElement>>('form'); // signal - viewchild with separate variable.
  private el = inject(ElementRef);

  onSubmit(titleElement:string,textareaInput:string) {
    // form:HTMLFormElement
    console.log('Submited Value : ', this.el, titleElement, textareaInput);
    console.log(titleElement, textareaInput, form)
    // this.form?.nativeElement.reset(); // normal view child access
    this.form().nativeElement.reset(); // viewchild access like a signal
  }

  onClick() {
    console.log('Clicked !');
    console.log(this.el.nativeElement);
  }
}
