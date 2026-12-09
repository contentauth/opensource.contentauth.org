const remoteDocs = require('./remote-docs.json');

function getDocId(dest) {
  if (!dest.startsWith('docs/')) return null;
  return dest.replace(/^docs\//, '').replace(/\.(md|mdx|json)$/i, '');
}

function getRemoteSidebarItems(category, excludeIds = []) {
  return remoteDocs.sources
    .filter((s) => s.sidebar?.category === category)
    .sort((a, b) => (a.sidebar.order ?? 0) - (b.sidebar.order ?? 0))
    .map((s) => ({
      type: 'doc',
      id: getDocId(s.dest),
      label: s.sidebar.label,
    }))
    .filter((item) => item.id && !excludeIds.includes(item.id));
}

const sidebars = {
  docs: [
    {
      type: 'doc',
      id: 'introduction',
    },
    {
      type: 'category',
      label: 'Getting started',
      link: { type: 'doc', id: 'getting-started/index' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          label: 'Glossary',
          id: 'getting-started/glossary',
        },
        {
          type: 'doc',
          label: 'Using ACA Inspect',
          id: 'getting-started/inspect',
        },
        {
          type: 'doc',
          label: 'FAQs',
          id: 'getting-started/faqs',
        },
        {
          type: 'doc',
          label: 'General technical FAQs',
          id: 'technical-faqs/tech-faq-general',
        },
      ],
    },
    {
      type: 'category',
      label: 'Understanding manifests',
      link: { type: 'doc', id: 'manifest/understanding-manifest' },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'Reading manifest data',
          link: { type: 'doc', id: 'manifest/reading/reading-index' },
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'manifest/reading/reading-ingredients',
            },
            {
              type: 'doc',
              id: 'manifest/reading/reading-cawg-id',
            },
            {
              type: 'doc',
              id: 'manifest/reading/legacy-manifests',
            },
            {
              type: 'doc',
              id: 'manifest/reading/manifest-validation',
            },
          ],
        },
        {
          type: 'category',
          label: 'Writing manifest data',
          link: { type: 'doc', id: 'manifest/writing/writing-index' },
          collapsed: true,
          items: [
            {
              type: 'doc',
              id: 'manifest/writing/ingredients',
            },
            {
              type: 'doc',
              id: 'manifest/writing/assertions-actions',
            },
          ],
        },
        {
          type: 'doc',
          id: 'manifest/manifest-examples',
          label: 'Examples',
        },
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-manifests',
        },
      ],
    },
    {
      type: 'category',
      label: 'Working with the SDK',
      link: { type: 'doc', id: 'tasks/index' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'tasks/settings',
          label: 'Configuring settings',
        },
        {
          type: 'doc',
          id: 'tasks/read',
          label: 'Reading manifest data',
        },
        {
          type: 'doc',
          id: 'tasks/get-resources',
          label: 'Getting manifest resources',
        },
        {
          type: 'doc',
          id: 'tasks/intents',
          label: 'Using builder intents',
        },
        {
          type: 'doc',
          id: 'tasks/archives',
          label: 'Using working stores and archives',
        },
        {
          type: 'doc',
          id: 'tasks/build',
          label: 'Adding and signing a manifest',
        },
        ...getRemoteSidebarItems('tasks'),
      ],
    },
    {
      type: 'category',
      label: 'Signing and certificates',
      link: { type: 'doc', id: 'signing/signing-and-certs' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          label: 'Using test certificates',
          id: 'signing/test-certs',
        },
        {
          type: 'doc',
          label: 'Getting a certificate',
          id: 'signing/get-cert',
        },
        {
          type: 'doc',
          label: 'Signing with local credentials',
          id: 'signing/local-signing',
        },
        {
          type: 'doc',
          label: 'Using a certificate in production',
          id: 'signing/prod-cert',
        },
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-certificates',
          label: 'Signing certificate FAQs',
        },
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-cawg',
        },
      ],
    },
    {
      type: 'category',
      label: 'C2PA Tool',
      link: { type: 'doc', id: 'sdk-repos/c2patool/readme' },
      collapsed: true,
      items: [
        ...getRemoteSidebarItems('c2patool'),
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-c2pa-tool',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2patool',
        },
      ],
    },
    {
      type: 'category',
      label: 'Rust library',
      link: { type: 'doc', id: 'sdk-repos/c2pa-rs/readme' },
      collapsed: true,
      items: [
        ...getRemoteSidebarItems('c2pa-rs', [
          'sdk-repos/c2pa-rs/readme',
          'sdk-repos/c2pa-rs/docs/release-process',
        ]),
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-rust',
        },
        {
          type: 'category',
          label: 'Release process',
          link: { type: 'doc', id: 'sdk-repos/c2pa-rs/docs/release-process' },
          items: [
            {
              type: 'link',
              label: 'Deprecation policy',
              href: 'https://github.com/contentauth/c2pa-rs/blob/main/docs/deprecation-policy.md',
            },
            {
              type: 'link',
              label: 'Experimental features',
              href: 'https://github.com/contentauth/c2pa-rs/blob/main/docs/experimental-features.md',
            },
            {
              type: 'link',
              label: 'Support tiers',
              href: 'https://github.com/contentauth/c2pa-rs/blob/main/docs/support-tiers.md',
            },
          ],
        },
        {
          type: 'link',
          label: 'API documentation',
          href: 'https://docs.rs/c2pa',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2pa-rs',
        },
      ],
    },
    {
      type: 'category',
      label: 'SDK object reference',
      link: { type: 'doc', id: 'manifest/json-ref/index' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'manifest/json-ref/reader-schema',
          label: 'Reader',
        },
        {
          type: 'doc',
          id: 'manifest/json-ref/builder-schema',
          label: 'Builder',
        },
        {
          type: 'doc',
          id: 'manifest/json-ref/manifest-definition-schema',
          label: 'ManifestDefinition',
        },
        {
          type: 'doc',
          id: 'manifest/json-ref/settings-schema',
          label: 'Settings',
        },
      ],
    },
    {
      type: 'category',
      label: 'Python library',
      link: { type: 'doc', id: 'sdk-repos/c2pa-python/readme' },
      collapsed: true,
      items: [
        ...getRemoteSidebarItems('c2pa-python', [
          'sdk-repos/c2pa-python/readme',
        ]),
        {
          type: 'link',
          label: 'API documentation',
          href: 'https://contentauth.github.io/c2pa-python/api/c2pa/index.html',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2pa-python',
        },
      ],
    },
    {
      type: 'category',
      label: 'C++ library',
      link: { type: 'doc', id: 'sdk-repos/c2pa-cpp/readme' },
      collapsed: true,
      items: [
        ...getRemoteSidebarItems('c2pa-cpp', ['sdk-repos/c2pa-cpp/readme']),
        {
          type: 'link',
          label: 'API documentation',
          href: 'https://contentauth.github.io/c2pa-cpp/annotated.html',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2pa-cpp',
        },
      ],
    },
    {
      type: 'category',
      label: 'JavaScript library',
      link: { type: 'doc', id: 'sdk-repos/c2pa-js/README' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          label: 'c2pa-web',
          id: 'sdk-repos/c2pa-js/packages/c2pa-web/README',
        },
        {
          type: 'doc',
          label: 'Supported media formats',
          id: 'sdk-repos/c2pa-js/supported-formats',
        },
        {
          type: 'doc',
          label: 'c2pa-web change log',
          id: 'sdk-repos/c2pa-js/packages/c2pa-web/CHANGELOG',
        },
        {
          type: 'link',
          label: 'API documentation',
          href: 'https://contentauth.github.io/c2pa-js/web/',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2pa-js/tree/main/packages/c2pa-web',
        },
      ],
    },
    {
      type: 'category',
      label: 'Node.js library',
      link: { type: 'doc', id: 'sdk-repos/c2pa-js/packages/c2pa-node/README' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          label: 'Change log',
          id: 'sdk-repos/c2pa-js/packages/c2pa-node/CHANGELOG',
        },
        {
          type: 'link',
          label: 'API documentation',
          href: 'https://contentauth.github.io/c2pa-js/node/',
        },
        {
          type: 'link',
          label: 'GitHub',
          href: 'https://github.com/contentauth/c2pa-js/tree/main/packages/c2pa-node',
        },
      ],
    },
    {
      type: 'category',
      label: 'Shared JavaScript libraries',
      link: { type: 'doc', id: 'shared-js-libs' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'sdk-repos/c2pa-js/packages/c2pa-types/README',
          label: 'c2pa-types',
        },
        {
          type: 'doc',
          id: 'sdk-repos/c2pa-js/packages/c2pa-wasm/README',
          label: 'c2pa-wasm',
        },
        {
          type: 'doc',
          id: 'sdk-repos/c2pa-js/packages/c2pa-utilities/README',
          label: 'c2pa-utilities',
        },
      ],
    },
    {
      type: 'category',
      label: 'Mobile libraries',
      link: { type: 'doc', id: 'mobile' },
      collapsed: true,
      items: [
        {
          type: 'category',
          label: 'iOS/macOS (Swift)',
          link: { type: 'doc', id: 'sdk-repos/c2pa-swift/README' },
          collapsed: true,
          items: [
            ...getRemoteSidebarItems('c2pa-swift').filter(
              (i) => i.id !== 'sdk-repos/c2pa-swift/README',
            ),
            {
              type: 'link',
              label: 'API documentation',
              href: 'https://contentauth.github.io/c2pa-swift/documentation/c2pa/',
            },
            {
              type: 'link',
              label: 'GitHub',
              href: 'https://github.com/contentauth/c2pa-swift',
            },
          ],
        },
        {
          type: 'category',
          label: 'Android (Kotlin)',
          link: { type: 'doc', id: 'sdk-repos/c2pa-android/README' },
          collapsed: true,
          items: [
            ...getRemoteSidebarItems('c2pa-android').filter(
              (i) => i.id !== 'sdk-repos/c2pa-android/README',
            ),
            {
              type: 'link',
              label: 'API documentation',
              href: 'https://contentauth.github.io/c2pa-android/',
            },
            {
              type: 'link',
              label: 'GitHub',
              href: 'https://github.com/contentauth/c2pa-android',
            },
          ],
        },
        {
          type: 'doc',
          id: 'cawg-mobile',
          label: 'CAWG on mobile',
        },
      ],
    },
    {
      type: 'category',
      label: 'C2PA Conformance Program',
      link: { type: 'doc', id: 'conformance/index' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          id: 'conformance/conformance-impl-guide',
        },
        ...getRemoteSidebarItems('conformance'),
        {
          type: 'doc',
          id: 'conformance/trust-lists',
        },
        {
          type: 'doc',
          id: 'technical-faqs/tech-faq-conformance',
        },
      ],
    },
    {
      type: 'category',
      label: 'Durable Content Credentials',
      link: { type: 'doc', id: 'durable-cr/index' },
      collapsed: true,
      items: [
        {
          type: 'doc',
          label: 'Watermarking and fingerprinting',
          id: 'durable-cr/sb-algs',
        },
        {
          type: 'category',
          label: 'TrustMark watermarking',
          link: { type: 'doc', id: 'durable-cr/trustmark-intro' },
          collapsed: true,
          items: [
            ...getRemoteSidebarItems('trustmark'),
            {
              type: 'link',
              label: 'TrustMark Rust API docs',
              href: 'https://docs.rs/trustmark',
            },
            {
              type: 'doc',
              id: 'durable-cr/tm-faq',
              label: 'FAQ',
            },
            {
              type: 'link',
              label: 'GitHub',
              href: 'https://github.com/adobe/trustmark/',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Community resources',
      link: { type: 'doc', id: 'community-resources' },
      collapsed: true,
      items: [
        {
          type: 'link',
          label: 'Ecosystem Explorer',
          href: 'https://contentauthenticity.org/ecosystem-explorer',
        },
        {
          type: 'link',
          label: 'Learning videos',
          href: 'http://learn.contentauthenticity.org/',
        },
        {
          type: 'link',
          label: 'Discord discussions',
          href: 'https://discord.gg/CAI',
        },
      ],
    },
  ],
};

module.exports = sidebars;
