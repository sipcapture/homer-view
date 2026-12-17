import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';

@Component({
    standalone: false,
    selector: 'app-message-content',
    templateUrl: './message-content.component.html',
    styleUrls: ['./message-content.component.css']
})
export class MessageContentComponent implements OnInit {
    _data: any;
    raw;
    raw_isJSON = false;
    get data() {
        return this._data;
    }

    
    @Input('data') set data(val) {
        this._data = val;
        this.messageDetaiTableData = this._data.messageDetaiTableData;
        this.raw = this._data.item.raw;
        if (typeof this.raw === 'string') {
            try {
                this.raw = JSON.parse(this.raw);
                this.raw_isJSON = true;
            } catch (e) {
                this.raw_isJSON = false;
            }
        } else {
            this.raw_isJSON = true;
        }
    }

    @Output() close: EventEmitter<any> = new EventEmitter();

    messageDetaiTableData: any;
    constructor() {

    }
    hide() {
        this.close.emit({});
    }
    ngOnInit() { }

}
