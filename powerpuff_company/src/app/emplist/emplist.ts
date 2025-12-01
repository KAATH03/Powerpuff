import { Component } from '@angular/core';

@Component({
  selector: 'app-emplist',
  standalone: true,
  templateUrl: './emplist.html',
  styleUrls: ['./emplist.css']
})
export class Emplist {
  employees = [
    {
      empNo: 1001,
      fullname: 'Katherine Sanchez',
      gender: 'Female',
      email: 'blossom@ppg.com',
      status: 'Regular',
      salary: 45000
    },
    {
      empNo: 1002,
      fullname: 'Aira Mae Rosal',
      gender: 'Female',
      email: 'bubbles@ppg.com',
      status: 'Contractual',
      salary: 38000
    },
    {
      empNo: 1003,
      fullname: 'Elisha Claire Gania',
      gender: 'Female',
      email: 'buttercup@ppg.com',
      status: 'Regular',
      salary: 47000
    },
    {
      empNo: 1004,
      fullname: 'Maria Clara',
      gender: 'Female',
      email: 'honeybunch@ppg.com',
      status: 'Contractual',
      salary: 25000
    },
    {
      empNo: 1005,
      fullname: 'Hannah Marie',
      gender: 'Female',
      email: 'sugarboo@ppg.com',
      status: 'Contractual',
      salary: 38000
    },
  ];
}
