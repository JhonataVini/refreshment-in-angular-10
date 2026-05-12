import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent {
  title = 'angular-website';
  firstName = 'Jhonata';
  lastName = 'Lopes';
  email = 'jhonatalopes@gmail.com';
  phone = '083-12345678';
  age = 27;
  hobbies = ['Watch videos about Technology','Play video games','go to the gym'];
  address = {
    street : 'apt 14 hildon house',
    city : 'Dublin',
    state: 'CO. Dublin'
  }

  firstNumber = 0;
  secondNumber = 0;
  sum = 0;

  getSun(num1, num2){
  this.sum = parseFloat(num1) + parseFloat(num2)
  }
  count = 0

  clickHere(){
    this.count++;
  }

  color = ''

  changeColor(color){
    this.color = color
  }

  text = ''

  handleKeyDown(text) {
    this.text = text
  }
  success = 'Success';
  error = 'Error';
  special = 'Special';
  hasError = false;

  multiClasses = ['success', 'special'];

  conditionalMultiClasses = {
    "success":! this.hasError,
    "error" : this.hasError
  }
}
