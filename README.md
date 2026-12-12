# TestTaskApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 22.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Mock API server

`npm run mock-server` starts the HTTPS mock API on `https://localhost:3001/` (Node 22.22.3+ / 24 / 26, which run TypeScript natively). A throwaway self-signed certificate is generated in memory at every start, so no key or certificate is stored in the repository. Open `https://localhost:3001/` once in the browser and accept the certificate so the Angular app can call it. `npm run test:server` runs the server smoke test.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `npm test` to execute the unit tests via [Vitest](https://vitest.dev) (`npm run test:all` also runs the server smoke test).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
