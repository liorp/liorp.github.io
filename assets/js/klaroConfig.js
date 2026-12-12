window.klaroConfig = {
    version: 2,
    cookieName: 'klaro-i18n',
    lang: 'en',
    acceptAll: true,
    default: false,
    mustConsent: false,
    translations: {
        zz: {
            privacyPolicyUrl: 'https://blog.liorp.dev/terms/',
        },
        en: {
            consentModal: {
                title: 'Consent',
                description:
                    'Allow Google Analytics cookies to help me understand which articles people read.',
            },
            ok: 'OK',
            purposes: {
                analytics: 'Analytics',
            },
            googleAnalytics: {
                description: 'Collection of visitor statistics',
            },
        },
    },
    services: [
        {
            name: 'googleAnalytics',
            title: 'Google Analytics',
            purposes: ['analytics'],
            callback(consent) {
                window['ga-disable-G-6P7DB582X4'] = !consent
            },
        },
    ],
}
