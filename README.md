# LokiCheckout_HyvaSkinny

<!-- badges.specs.start -->
<div class="github-specs-badges">

![Magento version](https://img.shields.io/badge/Magento-2.4.6%20%7C%202.4.9-orange)
![PHP version](https://img.shields.io/badge/PHP-8.2%E2%80%938.5-777BB4)
![License](https://img.shields.io/badge/License-OSL--3.0-blue)
![Latest Version](https://img.shields.io/packagist/v/loki-checkout/magento2-hyva-skinny)

</div>
<!-- badges.specs.end -->


This add-on simplifies the Hyvä header on Loki Checkout. It keeps the logo and
any content in the header's `additional` slot, hides the newsletter signup and
currency switcher, and leaves Hyvä's checkout scripts in place. It does not
change the cart, other storefront pages, or non-Hyvä themes.

## Installation
Install this package via composer:
```bash
composer require loki-checkout/magento2-hyva-skinny
```

Next, enable this module:
```bash
bin/magento module:enable LokiCheckout_HyvaSkinny
bin/magento setup:upgrade
```

Rebuild and deploy your theme's Tailwind CSS using your normal Hyvä deployment
process, then clean the Magento caches.

## Store-view configuration and rollback

Go to **Stores → Configuration → Loki → Loki Checkout → Hyvä Skinny** and set
**Enable Skinny Checkout**. The default is **Yes**. To restore the standard
Hyvä header and layout in one store view, select that view, clear the inheritance
checkbox and select **No**. Other store views keep their own settings.

The configuration path is `loki_checkout/hyva_skinny/enable`. Set it to **No**
at the default scope to turn Skinny off for all views that inherit that value;
remove or update any explicit overrides separately.

## Theme compatibility

`Hyva/default-csp` is the supported theme baseline. Verify the header, checkout,
and production-built CSS on any custom child theme before enabling Skinny there.
The add-on requires Loki Checkout Core 2.4 or newer within the 2.x series.
The module replaces the `header-content` block's template; it does not preserve
custom header elements outside the `logo` and `additional` child aliases.

[Acceptance criteria](stories/skinny-checkout.md)

## Current status

<!-- badges.test.start -->
<div class="github-pipeline-badges">

![Static Tests](https://img.shields.io/github/actions/workflow/status/LokiCheckout/LokiCheckout_HyvaSkinny/static-tests.yml?label=static-tests)
![Unit Tests](https://img.shields.io/github/actions/workflow/status/LokiCheckout/LokiCheckout_HyvaSkinny/unit-tests.yml?label=unit-tests)
![Integration Tests](https://img.shields.io/github/actions/workflow/status/LokiCheckout/LokiCheckout_HyvaSkinny/integration-tests.yml?label=integration-tests)
![Playwright](https://img.shields.io/github/actions/workflow/status/LokiCheckout/LokiCheckout_HyvaSkinny/playwright.yml?label=playwright)
![DI Compilation](https://img.shields.io/github/actions/workflow/status/LokiCheckout/LokiCheckout_HyvaSkinny/compile.yml?label=compile)

</div>
<!-- badges.test.end -->
