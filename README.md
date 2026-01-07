# edge-bug

This was only reproducible in certain Windows environment with Microsoft Edge v142.

1.	Download node (standalone or install)
2.	Download http-server-project.zip, unzip it
3.	Run node http-server-project/server.js
4.	Go to http://localhost:3000/
5.	Code does the following: 
    a.	When you go to /, it redirects you to test/index.html with HTTP 307
    b.	When you go to index.html, it redirects you to test/app.html with HTTP 303
    c.	Service worker is registered by app.html under the /test/ scope
6.	Close browser, re-open browser
    a.	Or close tab, stop the registered service worker on edge://serviceworker-internals page
7.	Go to http://localhost:3000/ again
8.	Should hang at this point, SW logs that you are visiting that page but nothing happens
9.	Try changing the SW return to respondWith and reinstall SW. Repeat steps. Should work now.

Redirect request appears to be stuck if a service worker is restarted, and does not handle the request.
