import {Field, PaymentMethod, PlaceOrderButton, ShippingMethod, SuccessPage} from '@loki-checkout/checkout-objects';
import {stopBeforeLiveTest} from '@loki/helper/env';
import {setupCheckout} from '@loki/setup-checkout';
import {expect, test} from '@loki/test';
import config from './config/config';

const skinnyHeader = '[data-role="skinny-checkout-header"]';

test('switches the Hyvä checkout header without changing the cart, and completes a guest order', async ({page, context}) => {
    await setupCheckout(page, context, {
        ...config,
        config: {...config.config, 'loki_checkout/hyva_skinny/enable': 0},
    });
    await expect(page.locator('#header')).toBeVisible();
    await expect(page.locator(skinnyHeader)).toHaveCount(0);

    const violations: string[] = [];
    await page.exposeFunction('recordSkinnyScriptViolation', (directive: string, blockedURI: string) => {
        violations.push(`${directive}: ${blockedURI}`);
    });
    await page.addInitScript(() => {
        document.addEventListener('securitypolicyviolation', event => {
            if (event.disposition === 'enforce' && event.effectiveDirective.startsWith('script-src')) {
                Reflect.get(window, 'recordSkinnyScriptViolation')(event.effectiveDirective, event.blockedURI);
            }
        });
    });

    await setupCheckout(page, context, config);
    const response = await page.reload();
    const csp = response?.headers()['content-security-policy'] ?? '';
    const scriptPolicy = csp.split(';').find(directive => directive.trim().startsWith('script-src '));
    expect(scriptPolicy).toBeTruthy();
    expect(scriptPolicy).not.toContain("'unsafe-eval'");
    expect(scriptPolicy).not.toContain("'unsafe-inline'");

    const header = page.locator(skinnyHeader);
    await expect(header.locator('a img')).toBeVisible();
    await expect(header.getByRole('searchbox')).toHaveCount(0);
    await expect(page.locator('#newsletter, #switcher-currency')).toHaveCount(0);
    await expect.poll(() => page.evaluate(() => typeof Reflect.get(window, 'Alpine'))).toBe('object');
    await expect.poll(() => page.evaluate(() => typeof Reflect.get(window, 'hyva'))).toBe('object');

    for (const [width, wrap] of [[375, 'wrap'], [1280, 'nowrap']] as const) {
        await page.setViewportSize({width, height: 900});
        await expect(header.locator(':scope > div')).toHaveCSS('flex-wrap', wrap);
        await expect(header).toHaveCSS('position', 'relative');
        const bounds = await header.boundingBox();
        expect(bounds?.width).toBeGreaterThan(0);
        expect((bounds?.x ?? -1) + (bounds?.width ?? 0)).toBeLessThanOrEqual(width + 1);
    }

    const checkoutUrl = page.url();
    await page.goto('/checkout/cart/');
    await expect(page.locator('#header')).toBeVisible();
    await expect(page.locator(skinnyHeader)).toHaveCount(0);
    await page.goto(checkoutUrl);
    await expect(header).toBeVisible();

    for (const [name, value] of Object.entries({
        'customer.email': 'jane@example.com',
        'shipping.firstname': 'Jane',
        'shipping.lastname': 'Doe',
        'shipping.city': 'Baarn',
        'shipping.street0': 'Amalialaan',
        'shipping.street1': '126',
        'shipping.telephone': '0123456789',
    })) {
        await new Field(page, name).fill(value);
    }
    await new ShippingMethod(page, 'flatrate_flatrate').select();
    await new PaymentMethod(page, 'checkmo').select();
    const placeOrder = new PlaceOrderButton(page);
    await expect(placeOrder.getLocator()).toBeEnabled();
    expect(violations).toEqual([]);
    if (stopBeforeLiveTest(test)) return;
    await placeOrder.click();
    await new SuccessPage(page).expectToBeLoaded();
    expect(violations).toEqual([]);
});
