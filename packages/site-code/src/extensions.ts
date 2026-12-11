import { app } from '@wix/custom-extensions';

import staySafeAntifraudApp from './extensions/site/components/stay-safe-antifraud-app/stay-safe-antifraud-app.extension.ts';

export default app().use(staySafeAntifraudApp);
