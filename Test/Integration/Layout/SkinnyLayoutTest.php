<?php
declare(strict_types=1);

namespace LokiCheckout\HyvaSkinny\Test\Integration\Layout;

use Loki\Components\Layout\LayoutHandlerComposite;
use Magento\Framework\View\LayoutFactory;
use Magento\Store\Model\StoreManagerInterface;
use Magento\TestFramework\Fixture\AppArea;
use Magento\TestFramework\Fixture\Config;
use Magento\TestFramework\Fixture\DataFixture;
use Magento\TestFramework\Fixture\DbIsolation;
use Magento\TestFramework\Helper\Bootstrap;
use PHPUnit\Framework\TestCase;

#[AppArea('frontend')]
final class SkinnyLayoutTest extends TestCase
{
    #[DbIsolation(true)]
    #[DataFixture('Magento/Store/_files/second_store.php')]
    #[Config('loki_checkout/hyva_skinny/enable', '0', 'store', 'fixture_second_store')]
    public function testStoreViewOptOutOnlyRestoresItsOwnCheckoutLayout(): void
    {
        $storeManager = Bootstrap::getObjectManager()->get(StoreManagerInterface::class);
        self::assertInstanceOf(StoreManagerInterface::class, $storeManager);
        $previousStore = $storeManager->getStore()->getCode();
        $checkout = ['checkout_index_index', 'hyva_checkout_index_index'];

        try {
            $storeManager->setCurrentStore('default');
            $this->assertSkinnyLayout($checkout, true);

            $storeManager->setCurrentStore('fixture_second_store');
            $this->assertSkinnyLayout($checkout, false);

            $storeManager->setCurrentStore('default');
            $this->assertSkinnyLayout($checkout, true);
        } finally {
            $storeManager->setCurrentStore($previousStore);
        }
    }

    public function testHyvaCartDoesNotUseSkinnyLayout(): void
    {
        $this->assertSkinnyLayout(['checkout_cart_index', 'hyva_checkout_cart_index'], false);
    }

    public function testNonHyvaCheckoutDoesNotUseSkinnyLayout(): void
    {
        $this->assertSkinnyLayout(['checkout_index_index', 'luma_checkout_index_index'], false);
    }

    /**
     * @param string[] $handles
     */
    private function assertSkinnyLayout(array $handles, bool $enabled): void
    {
        $objectManager = Bootstrap::getObjectManager();
        $composite = $objectManager->get(LayoutHandlerComposite::class);
        self::assertInstanceOf(LayoutHandlerComposite::class, $composite);
        $handles = $composite->getHandles($handles);
        $layoutFactory = $objectManager->get(LayoutFactory::class);
        self::assertInstanceOf(LayoutFactory::class, $layoutFactory);
        $update = $layoutFactory->create()->getUpdate();
        $update->load($handles);
        $xml = $update->asString();

        foreach ([
            'LokiCheckout_HyvaSkinny::html/header.phtml',
            '<referenceBlock name="form.subscribe" remove="true"',
            '<referenceBlock name="currency-switcher" remove="true"',
        ] as $directive) {
            if ($enabled) {
                self::assertStringContainsString($directive, $xml);
            } else {
                self::assertStringNotContainsString($directive, $xml);
            }
        }
    }
}
