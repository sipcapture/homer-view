import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { AppModule } from './app.module';
import { AppComponent } from './app.component';
import { CallTransactionService } from './services';
import { CallReportService } from './services/call/report.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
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
        }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
