# SoarUp

[Open the live demo](https://miguelpogio.github.io/SoarUp/)

GitHub Actions publishes the static export from web/out when web changes land on main. Set NEXT_PUBLIC_BASE_PATH=/SoarUp when building for Pages. Leave it unset for local development.

Sport-specific training, nutrition and recovery for athletes and coaches.

## Web

Use Node.js 24. From the web folder run:

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open http://localhost:3000. The prototype uses simulated authentication and browser-local journals. Use sample data only. The demo login is `demo@athlete.app` with password `Demo1234`.

## Mobile

The Expo app displays the same web interface. Start the web server on port 3000, connect both devices to the same Wi-Fi, then run `npm ci` and `npx expo start` from the mobile folder. For a hosted site set `EXPO_PUBLIC_STRIDE_URL` to the HTTPS origin.

## Project notes

[Design and setup notes](Stride.md) and [proposed SQL schema](schema.sql) include earlier backend plans. No database is needed for the current prototype.
