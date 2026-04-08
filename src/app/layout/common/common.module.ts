import { NgModule } from '@angular/core';

import { CommonRoutingModule } from './common-routing.module';
import { HeaderComponent } from './header/header.component';


@NgModule({
  declarations: [
    HeaderComponent
  ],
  imports: [
    CommonRoutingModule
  ]
})
export class CommonModule { }
