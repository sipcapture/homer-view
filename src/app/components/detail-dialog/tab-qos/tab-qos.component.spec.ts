import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideCharts, withDefaultRegisterables, BaseChartDirective } from 'ng2-charts';

import { TabQosComponent } from './tab-qos.component';

describe('TabQosComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TabQosComponent],
      imports: [FormsModule, BaseChartDirective],
      providers: [provideCharts(withDefaultRegisterables())],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  it('should create with empty QoS data and keep chart options usable', () => {
    const fixture = TestBed.createComponent(TabQosComponent);
    const component = fixture.componentInstance;
    component.callid = 'test-call';
    component.dataItem = { data: { calldata: [{ sid: 'test-call' }] } };
    component.qosData = { rtcp: { data: [] }, rtp: { data: [] } };

    expect(() => fixture.detectChanges()).not.toThrow();
    expect(component).toBeTruthy();
    expect((component.chartOptions.scales as any)?.y?.beginAtZero).toBe(true);
    expect(component.yAxisFormatter(2048)).toBeTruthy();
  });
});
