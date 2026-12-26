# StartupB2B AutoReception Mini App V0.3

Mobile-first frontend package in a separate folder. APK #186, backend, bots, webhooks, Lockbox and cloud infrastructure were not changed.

## Included
- Four-step mobile form with touch-friendly controls, responsive layout, safe-area support and progress indicator.
- Vehicle make/model catalog with manual fallback for rare vehicles.
- Required vehicle details, optional VIN/FRAME, issue, delivery method, location, date/time, phone and privacy consent.
- GPS location capture via the browser Geolocation API over HTTPS; address is optional when coordinates are available.
- Coordinates are included as latitude/longitude and can open directly in Yandex Maps or Google Maps.
- Clear permission, unavailable-signal and timeout guidance with retry.
- Telegram WebApp ready/expand/fullscreen and sendData path for compatible keyboard-button launches.
- Official MAX Bridge CDN, ready/closing confirmation/openLink; MAX API submit intentionally disabled until backend contract and signed initData validation are confirmed.
- PWA manifest, icon, service worker for HTTPS hosting.
- Browser mode explicitly does not claim that a request was sent.

## Not yet production-connected
1. Telegram sendData requires the bot webhook to consume web_app_data. For main-app/direct-link launch modes, use backend validation of Telegram initData and route into the central employee cabinet.
2. MAX requires server-side validation of the original WebApp.initData string. apiBaseUrl is blank intentionally.
3. The central intake architecture is the employee cabinet/common backend; do not create separate independent request stores per messenger.
4. HTTPS hosting and bot Mini App URL configuration are still required. Neither has been performed.
5. The SVG icon is a temporary app mark, not the uploaded official raster avatar. Official avatar asset still needs to be added.

## Test
Open from HTTPS on a phone inside MAX and Telegram. GPS requires HTTPS and the user's permission; browser file:// is not a valid Mini App test environment.