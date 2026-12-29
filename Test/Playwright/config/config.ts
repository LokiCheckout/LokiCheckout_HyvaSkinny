import coreConfig from '@loki-checkout/config';
import merge from '@loki/util/merge';

export default merge(coreConfig, {
    theme: 'Hyva/default-csp',
    modules: ['LokiCheckout_Hyva', 'LokiCheckout_HyvaSkinny'],
    profile: 'netherlands',
    sku: 'hyva-skinny-checkout-test',
    product: {sku: 'hyva-skinny-checkout-test'},
    config: {
        'loki_checkout/general/enable': 1,
        'loki_checkout/hyva_skinny/enable': 1,
        'carriers/flatrate/active': 1,
        'payment/checkmo/active': 1,
        'csp/mode/storefront_checkout_index_index/report_only': 0,
        'csp/policies/storefront_checkout_index_index/scripts/eval': 0,
        'csp/policies/storefront_checkout_index_index/scripts/inline': 0,
    },
});
