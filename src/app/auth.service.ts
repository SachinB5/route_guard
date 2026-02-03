import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginData = {
    email: 'admin@gmail.com',
    password: 'admin',
  };
  constructor() {}

  validateData(data: any) {
    return (
      data.email === this.loginData.email &&
      data.password === this.loginData.password
    );
  }
}
