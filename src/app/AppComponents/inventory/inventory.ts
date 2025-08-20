import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-inventory',
  imports: [FormsModule],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css'
})
export class Inventory {
  inventoryItems = {
   companyId : "",
   companyName : "",
   vacancyCount : 0,
   recorderPoint : 0
}

onSubmit():void{
  alert('oyehhh')
}
}
