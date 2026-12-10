import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Templates from '@/components/Templates';
import GettingStarted from '@/components/GettingStarted';
import Documentation from '@/components/Documentation';
import JsonLd from '@/components/JsonLd';
import { AUTHOR, CLI_VERSION, GITHUB_URL, NPM_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site';
import { templates } from '@/data/templates';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        publisher: { '@id': `${SITE_URL}/#author` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#author`,
        name: AUTHOR.name,
        url: AUTHOR.url,
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: SITE_NAME,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'Project scaffolding CLI',
        operatingSystem: 'Windows, macOS, Linux',
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        downloadUrl: NPM_URL,
        softwareVersion: CLI_VERSION,
        softwareRequirements: 'Node.js >= 18.17.0',
        license: 'https://opensource.org/licenses/MIT',
        author: { '@id': `${SITE_URL}/#author` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        sameAs: [GITHUB_URL, NPM_URL],
        featureList: templates.map((t) => t.seo.h1),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Hero />
      <Features />
      <Templates />
      <GettingStarted />
      <Documentation />
    </>
  );
}
