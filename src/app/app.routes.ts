import { Routes } from '@angular/router';
import { Inventory } from './AppComponents/inventory/inventory';
import { Jobs } from './AppComponents/jobs/jobs';

export const routes: Routes = [{path:'inventory',component:Inventory},{path:'jobs',component:Jobs}];
