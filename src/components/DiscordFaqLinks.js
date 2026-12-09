import { useLocation } from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';

const faqPages = [
  { slug: 'tech-faq-general', label: 'General technical FAQs' },
  { slug: 'tech-faq-manifests', label: 'Manifest FAQs' },
  { slug: 'tech-faq-certificates', label: 'Claim-signing certificate FAQs' },
  { slug: 'tech-faq-cawg', label: 'CAWG identity FAQs' },
  { slug: 'tech-faq-conformance', label: 'C2PA conformance FAQs' },
  { slug: 'tech-faq-rust', label: 'Rust library FAQs' },
  { slug: 'tech-faq-c2pa-tool', label: 'C2PA Tool FAQs' },
];

export default function DiscordFaqLinks() {
  const { pathname } = useLocation();
  const currentPage = pathname.replace(/\/+$/, '').split('/').pop();
  const faqBaseUrl = useBaseUrl('/docs/technical-faqs');

  return (
    <div
      style={{ float: 'right', fontSize: '90%' }}
      className="conformance-box"
    >
      See also:
      <ul>
        {faqPages
          .filter(({ slug }) => slug !== currentPage)
          .map(({ slug, label }) => (
            <li key={slug}>
              <a href={`${faqBaseUrl}/${slug}`}>{label}</a>
            </li>
          ))}
      </ul>
    </div>
  );
}
