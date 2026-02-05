import { Component, OnInit } from '@angular/core';
import { Icricketer } from '../../models/student';
import { cricketers } from '../../const/student';

@Component({
  selector: 'app-studentinfo',
  templateUrl: './studentinfo.component.html',
  styleUrls: ['./studentinfo.component.scss']
})
export class StudentinfoComponent implements OnInit {
plyrArr:Array<Icricketer>=cricketers
searchValue: string = '';

  constructor() { }

  ngOnInit(): void {
  }

}
