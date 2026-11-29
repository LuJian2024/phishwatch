import { PhishingReport } from "./report.model";

export const MOCK_REPORTS: PhishingReport[] = [
    {
        id: 1, url: 'https://dhl-paket-status.example/login', targetBrand: 'DHL',
        status: 'new', source: 'citizen', reportedAt: '2026-11-20T09:15:00Z'
    },
    {
        id: 2, url: 'https://sparkasse-sicherheit.example/verify', targetBrand: 'Sparkasse',
        status: 'in_review', source: 'company', reportedAt: '2026-11-21T14:02:00Z'
    },
    {
        id: 3, url: 'https://paypal-konto-pruefen.example/', targetBrand: 'PayPal',
        status: 'confirmed', source: 'citizen', reportedAt: '2026-11-22T08:40:00Z'
    },
    {
        id: 4, url: 'https://amazon-sicherheit.example/verify', targetBrand: 'Amazon',
        status: 'false_positive', source: 'company', reportedAt: '2026-11-21T18:02:00Z'
    },
    {
        id: 5, url: 'https://alipay-konto-pruefen.example/', targetBrand: 'Alipay',
        status: 'taken_down', source: 'citizen', reportedAt: '2026-11-22T18:40:00Z'
    },
]