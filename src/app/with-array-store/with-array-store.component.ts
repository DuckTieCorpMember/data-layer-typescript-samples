import { Component } from '@angular/core';
import { ArrayStore } from 'devextreme-angular/common/data';
import { Service } from '../app.service';


@Component({
  selector: 'app-with-array-store',
  standalone: false,
  templateUrl: './with-array-store.component.html',
  styleUrl: './with-array-store.component.css',
  providers: [Service],
})
export class WithArrayStoreComponent {
  store: ArrayStore;

  constructor(service: Service) {
    this.store = new ArrayStore({
      key: "ID",
      data: service.getCustomers(),
    });
  }
}
