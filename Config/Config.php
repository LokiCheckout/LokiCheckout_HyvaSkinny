<?php
declare(strict_types=1);

namespace LokiCheckout\HyvaSkinny\Config;

use Magento\Framework\App\Config\ScopeConfigInterface;
use Magento\Store\Model\ScopeInterface;

class Config
{
    /**
     * @param ScopeConfigInterface $scopeConfig
     */
    public function __construct(
        private readonly ScopeConfigInterface $scopeConfig,
    ) {
    }

    /**
     * Read the effective setting for the current store view.
     *
     * @return bool
     */
    public function isEnabled(): bool
    {
        return $this->scopeConfig->isSetFlag('loki_checkout/hyva_skinny/enable', ScopeInterface::SCOPE_STORE);
    }
}
