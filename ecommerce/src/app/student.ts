import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class studentService {

  getStudents() {
    return [
      { id: 1, name: 'Ali', course: 'Angular' },
      { id: 2, name: 'Sara', course: 'React' },
      { id: 3, name: 'Ahmed', course: 'Vue' }
    ];
  }
}
