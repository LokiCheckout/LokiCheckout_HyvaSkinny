%title: Simplify the Hyvä checkout
%status: complete
---

**As a** merchant using Hyvä and Loki Checkout,\
**I want to** simplify the checkout header per store view,\
**So that** shoppers can focus on completing their orders and I can restore
the standard header where needed.

## Acceptance criteria

### when-skinny-is-enabled-on-hyva-checkout

**Given** a store view using `Hyva/default-csp` and the default Skinny setting\
**When** a shopper opens Loki Checkout\
**Then** the header shows the store logo and any content from its additional slot\
**And** the standard header controls, newsletter signup, and currency switcher
are not shown.

### when-a-store-view-opts-out

**Given** two Hyvä store views inherit Skinny enabled\
**When** the merchant disables Skinny in one store view\
**Then** its standard checkout layout is restored\
**And** the other store view keeps its simplified checkout layout.

### when-the-shopper-is-outside-hyva-checkout

**Given** Skinny is enabled\
**When** a shopper opens the Hyvä cart or checks out on a non-Hyvä theme\
**Then** Skinny does not replace the header or remove layout blocks.

### when-a-guest-places-an-order-under-strict-csp

**Given** Skinny is enabled on `Hyva/default-csp` with production-built CSS\
**When** a guest checks out with a physical product\
**Then** the header fits on mobile and desktop widths\
**And** Hyvä and Alpine initialize without enforced script CSP violations\
**And** the guest reaches the order success page.
