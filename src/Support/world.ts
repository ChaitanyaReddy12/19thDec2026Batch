
// import { World, setWorldConstructor } from '@cucumber/cucumber';
// import type { Browser, BrowserContext, Page } from 'playwright';
// import { HomePage } from '../pages/HomePage';
// import type { ContactDetails } from '../pages/HomePage';

// export class AutomationWorld extends World {
//   browser?: Browser;
//   context?: BrowserContext;
//   page?: Page;
//   contactDetails?: ContactDetails;
//   homePage?: HomePage;

//   getHomePage(): HomePage {
//     if (!this.homePage) {
//       throw new Error('Home page is not initialized. Check the Before hook.');
//     }
//     return this.homePage;
//   }
// }

// setWorldConstructor(AutomationWorld);