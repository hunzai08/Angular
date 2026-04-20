import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header'; 
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { studentService } from './student';  
import { CommonModule } from '@angular/common';
import { teacherService } from './teacher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Navbar, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ecommerce');

  students:any = [];
  teachers:any = [];

  constructor(private studentService: studentService,private teacherService : teacherService)
  {
    this.students = this.studentService.getStudents();
    this.teachers = this.teacherService.getTeacher();
  }

}
