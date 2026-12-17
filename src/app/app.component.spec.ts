import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { AppComponent } from './app.component';
import { CallTransactionService } from './services';
import { CallReportService } from './services/call/report.service';
import { SearchCallService } from './services';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: CallTransactionService,
          useValue: { getTransaction: () => of({ data: { calldata: [] } }) }
        },
        {
          provide: CallReportService,
          useValue: { postQOS: () => of({ rtcp: { data: [] }, rtp: { data: [] } }) }
        },
        {
          provide: SearchCallService,
          useValue: {}
        }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
