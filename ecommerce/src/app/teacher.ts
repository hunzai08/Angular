import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class teacherService {
  getTeacher()
  {
    return [
      {"id":1,"Name":"Abid"},
      {"id":2,"Name":"Asad"},
      {"id":3,"Name":"Amjad"},
      {"id":4,"Name":"Humza"}
    ]
  }
}
