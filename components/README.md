# EyeSupport

A reusable dependency-free support component. Include `support-card.js` and use
`<eye-support locale="ru" project="Boardex"></eye-support>`. English `en` and Armenian
`hy` are supported. Set CSS variables `--support-bg`, `--support-border`,
`--support-text`, `--support-muted`, `--support-accent` to fit a site's colors.

The recipient links are Anton's existing Gumroad, Ko-fi, and T-Bank pages.
The component opens the provider's page directly; no amount is collected,
no payment credentials or API keys are used, and no external widget scripts run.
Receipt availability and payment terms are determined by each provider.

The separate dependency-free `play-cost.js` component calculates cost per session
or per hour: `<play-cost locale="ru" price="12000"></play-cost>`. Price is optional.
All arithmetic happens locally in the browser.
