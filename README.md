<img src="https://user-images.githubusercontent.com/1423657/39084356-c723a81e-4574-11e8-963c-d11717789fa3.png" width=200>

# HOMER-View

Stand-Alone Angular Viewer for HOMER API 7.7

![2020-03-18_16-53-40](https://user-images.githubusercontent.com/45398541/76975477-43d15280-693b-11ea-9f3e-e1d1d5c9ca4e.gif)

## Requirements

* This Application requires a Proxy like [HEP Auth Proxy](https://github.com/sipcapture/homer-view/tree/master/proxy) to access the HOMER API.

## 1 Install and configure the Proxy

1. open the proxy config from `proxy/config.js`


2. configure the proxy settings with your HOMER API parameters and the server you want to Proxy the API as shown:

```js
...
var config = {

        // the url of my api
        apiUrl: 'http://[Api Host]/api/v3/',

        // the url of my api auth
        apiSess: 'http://[Api Host]/api/v3/auth',
        
        apiAuthJWT: true, //Activate for Homer7 setup
       
        apiUser: '[api-user]',   // api user
       
        apiPass: '[api-pass]',  // api password

        timeOut: 1800, // seconds

        //my server host where I will run the View and the Proxy
        proxyHost: '[my Homer-view host]',

        // my server Proxy port
        proxyPort: 8765
};

module.exports = config;
...
```

4. start proxy: cd proxy; npm install && npm start ( The proxy will start in the Port you specified, so be sure that you have that port available for the Proxy )


## 2 Install and configure the view

1. `cd homer-view`

2. Run `npm ci` (or `npm install`) to install dependencies. Use the local Angular CLI via `npx ng` / npm scripts — a global CLI install is not required.

3. Configure your `environment.ts` with the correct `apiUrl`

```js
...
import { VERSION } from '../VERSION';
export const environment = {
  production: false,
  environment: VERSION + '(dev)',
  /* MY URL with proxy port*/
  apiUrl: 'http://my.host:8765'
};

...
```

4. `npm run build` to build the Stand-Alone Angular Viewer (output in `dist/homer-view`). Or jump to the next step to run with the default environment.

5. `npm start -- --host=my.server.host --port=4200` to serve the app, replacing `4200` with the port and `my.server.host` with the host you will use for Homer-view.

6. Access the application at `http://my.server.host:4200/`

7. Test the Homer-view app with the parameters of a call stored in your server.

#### Example
* `http://localhost:4200/?id=16697926&callid=3orfbk@127.0.0.1&from=1574632800000&to=1577224799000`

8. If you have errors in the console it should be because now the `?id=` param is needed. And the queries you made before are stored on local storage.

Just clean local storage and refresh the browser.

### URL Parameters
The Application accepts the following URL parameters defining search settings 


 **Required** 
* `id`: id string or array
* `callid`: callid string or array
* `from`: start time in milliseconds
* `to`: stop time in milliseconds

**Optional**
* `tabs`: visibile tabs, options
  * messages
  * qos
  * flow
  * logs
  * export
* `capture_id`: comma-separated capture IDs; filters messages by `captureId` (and related fields)
* `capture_agent_id`: comma-separated values matched against `capturePass` / agent id on each message
* `node`: comma-separated Homer DB node names (same as `location.node` in the API)
* `ips`: comma-separated IP allowlist — show only messages where `srcIp` or `dstIp` is listed (#21)
* `exclude_ips`: comma-separated IPs passed to the API `whitelist` field (those IPs are excluded server-side)
* `limit`: max messages (default 200)
* `protocol_id`: search profile key (default `1_call`)


#### Example
* `http://localhost:4200/?id=16697926&callid=3orfbk@127.0.0.1&from=1574632800000&to=1577224799000`
* `http://localhost:4200/?id=16697926&callid=3orfbk@127.0.0.1&from=1574632800000&to=1577224799000&capture_id=2001&capture_agent_id=myagent&ips=10.0.0.1,10.0.0.2`


-------------

#### Made by Humans
This Open-Source project is made possible by actual Humans without corporate sponsors, angels or patreons.<br>
If you use this software in production, please consider supporting its development with contributions or [donations](https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=donation%40sipcapture%2eorg&lc=US&item_name=SIPCAPTURE&no_note=0&currency_code=EUR&bn=PP%2dDonationsBF%3abtn_donateCC_LG%2egif%3aNonHostedGuest)

[![Donate](https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=donation%40sipcapture%2eorg&lc=US&item_name=SIPCAPTURE&no_note=0&currency_code=EUR&bn=PP%2dDonationsBF%3abtn_donateCC_LG%2egif%3aNonHostedGuest) 

