# Configure Skinny by store view

- Date: 2026-12-29
- Status: Accepted

## Context

Installing the add-on previously simplified every Hyvä Loki Checkout. Stores
that share a theme had no way to keep the standard checkout layout in just one
store view without customizing the theme.

## Decision

Add a store-scoped switch, `loki_checkout/hyva_skinny/enable`, with an enabled
default to preserve existing behavior. Append a dedicated layout handle only
when the Loki layout handler has selected a Hyvä checkout and the effective
store setting is enabled. This gates both the template override and block
removals together, instead of hiding individual elements after layout merge.

## Consequences

- Merchants can opt out per store view without disabling the module or changing a theme.
- The Skinny layout instructions move from `hyva_checkout_index_index` to
  `hyva_loki_checkout_skinny`. The generic Hyvä checkout handle and
  `LokiCheckout_HyvaSkinny::html/header.phtml` remain available.
- The module's Tailwind configuration scans the replacement template so its
  utility classes can be included in the theme build.
- Installations on Loki Checkout Core older than 2.4 or Loki Components older
  than 2.3 must upgrade those dependencies before upgrading Skinny. The
  store-view gate uses their layout handler integration.

## Upgrade notes

Theme layout instructions meant to apply only while Skinny is active should
target `hyva_loki_checkout_skinny`. Rebuild the theme CSS after upgrading.
