<?php
declare(strict_types=1);

namespace LokiCheckout\HyvaSkinny\Layout;

use Loki\Components\Layout\LayoutHandlerInterface;
use LokiCheckout\HyvaSkinny\Config\Config;

class LayoutHandler implements LayoutHandlerInterface
{
    /**
     * @param Config $config
     */
    public function __construct(
        private readonly Config $config,
    ) {
    }

    /**
     * Apply the Skinny layout only to an opted-in Hyvä checkout.
     *
     * @param string[] $handles
     * @return string[]
     */
    public function get(array $handles): array
    {
        if (in_array('hyva_checkout_index_index', $handles, true) && $this->config->isEnabled()) {
            $handles[] = 'hyva_loki_checkout_skinny';
        }

        return $handles;
    }
}
