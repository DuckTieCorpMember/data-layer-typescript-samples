import { Component } from '@angular/core';
import { ODataStore } from 'devextreme-angular/common/data';

@Component({
  selector: 'app-with-odata',
  standalone: false,
  templateUrl: './with-odata.component.html',
  styleUrl: './with-odata.component.css'
})
export class WithOdataComponent {
  dataSource: any;

  constructor() {
    this.dataSource = {
      store: new ODataStore({
        url: 'https://services.odata.org/northwind/northwind.svc/Products',
        key: 'ProductID',
        version: 2,
      }),
      select: [
        'ProductID',
        'ProductName',
        'CategoryID',
        'UnitPrice',
        'UnitsOnOrder',
      ],
      filter: ['UnitsInStock', '>', 0],
    };
  }
}
