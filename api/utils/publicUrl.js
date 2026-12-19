// Copyright (c) 2026 Abdullah Formuli. Licensed under the Apache License, Version 2.0.
/**
 * The public-URL guard lives in src/utils/publicUrl.js, because shipped
 * library code (src/analytics/alerts.js) uses it and api/ is not part of the
 * npm package. This re-export keeps the API's imports unchanged.
 *
 * @author Abdullah Formuli
 * @license Apache-2.0
 */

export { PublicUrlError, isPrivateAddress, assertPublicUrl, resolvePublicUrl, publicFetch } from '../../src/utils/publicUrl.js';
