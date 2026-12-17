import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { NgxJsonViewerModule } from 'ngx-json-viewer';

import { HepicMaterialModule } from './app.material-module';
import { AppComponent } from './app.component';
import { JwtInterceptor } from '@app/helpers';
import {
  MessageContentComponent,
  DetailDialogComponent,
  TabFlowComponent,
  TabLogsComponent,
  TabLokiComponent,
  TabMessagesComponent,
  TabQosComponent,
  TabExportComponent
} from './components';

@NgModule({
  schemas: [
    NO_ERRORS_SCHEMA
  ],
  declarations: [
    AppComponent,
    TabFlowComponent,
    TabLogsComponent,
    TabLokiComponent,
    TabMessagesComponent,
    TabQosComponent,
    TabExportComponent,
    MessageContentComponent,
    DetailDialogComponent
  ],
  imports: [
    BrowserAnimationsModule,
    HepicMaterialModule,
    BaseChartDirective,
    NgxJsonViewerModule,
    BrowserModule,
    FormsModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi()),
    provideCharts(withDefaultRegisterables()),
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
