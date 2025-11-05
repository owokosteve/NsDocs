// setting-module.ts
// Module definition for the Setting feature

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Setting } from './setting';
import { RouterModule } from '@angular/router';
import { BasicEj } from "../../commonComponents/basic-ej.modules";

@NgModule({
  declarations: [
    Setting
  ],
  imports: [
    CommonModule,
    RouterModule.forChild([
        { path: '', component: Setting },
    ]),
    BasicEj
],
  exports: [
    Setting
  ]
})
export class SettingModule { }
