import DilutionCalculator from '@/app/_components/DilutionCalculator';
import ToolAffiliateCard from '@/app/_components/ToolAffiliateCard';
import { affiliations } from '@/lib/affiliations';
import { buildPageMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Calcul de dilution des huiles essentielles',
  description:
    'Combien d’huile essentielle mettre dans un baume, une crème ou un savon maison ? Calcul en grammes et en gouttes selon l’usage, avec les limites de sécurité.',
  path: '/outils/dilution-huiles-essentielles',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Calcul de dilution des huiles essentielles',
      url: `${SITE_URL}/outils/dilution-huiles-essentielles`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      inLanguage: 'fr-FR',
      description: 'Calcul de la quantité d’huile essentielle à ajouter à un cosmétique maison selon l’usage, avec les limites de sécurité.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Outils', item: `${SITE_URL}/outils` },
        { '@type': 'ListItem', position: 3, name: 'Dilution des huiles essentielles', item: `${SITE_URL}/outils/dilution-huiles-essentielles` },
      ],
    },
  ],
};

export default function DilutionPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="tool-hero wrap">
        <span className="formula-eyebrow">huile essentielle = produit × % ÷ 100</span>
        <h1>Combien d’huile essentielle dans un cosmétique maison ?</h1>
        <p className="standfirst">
          Indiquez la quantité de baume, de crème ou de savon et l’usage prévu : l’outil calcule l’huile essentielle en grammes
          et en gouttes, en tenant compte des huiles qui ont une limite plus basse.
        </p>
      </section>

      <section className="wrap">
        <DilutionCalculator />
      </section>

      <section className="wrap tool-editorial">
        <h2>Pourquoi diluer</h2>
        <p>
          Une huile essentielle est un mélange concentré de molécules odorantes, dont certaines irritent ou sensibilisent la peau.
          Le risque de réaction augmente avec la concentration : c’est pour cela qu’on ne l’applique jamais pure et qu’on raisonne
          en pourcentage du produit fini.
        </p>

        <h2>Les repères utilisés</h2>
        <ul>
          <li><strong>1 %</strong> : usage prolongé ou peau sensible.</li>
          <li><strong>2 %</strong> : usage courant chez un adulte en bonne santé.</li>
          <li><strong>3 %</strong> : usage ponctuel et de courte durée.</li>
        </ul>
        <p>
          Ces repères viennent de l’ouvrage de référence <em>Essential Oil Safety</em> de Robert Tisserand et Rodney Young.
          Certaines huiles ont une limite plus basse : le clou de girofle (0,5 %, allergie cutanée), le citron (2 %) et le
          pamplemousse (4 %), à cause de la phototoxicité. 1 % correspond à environ 5 à 6 gouttes pour 30 mL, soit une goutte
          d’environ 0,05 mL, mais la taille d’une goutte varie : pesez dès que possible.
        </p>

        <div className="notice-box">
          <h4>Enfants, grossesse, allaitement</h4>
          <p>
            L’Anses déconseille les huiles essentielles aux enfants et aux femmes enceintes. Conservez les flacons hors de portée
            des enfants, jamais à côté des produits de soin pour bébé, et demandez conseil à un professionnel de santé avant usage.
          </p>
        </div>

        <div className="article-links-block">
          <h4>Les recettes concernées</h4>
          <ul>
            <li><a href="/articles/savon-orange-cannelle">Savon orange-cannelle (huile essentielle d’orange douce à 2 %)</a></li>
            <li><a href="/articles/baume-mains">Baume pour les mains à la cire d’abeille</a></li>
            <li><a href="/articles/beurre-corporel-fouette">Beurre corporel fouetté au karité</a></li>
            <li><a href="/articles/sels-de-bain">Sels de bain maison</a></li>
          </ul>
        </div>

        <ToolAffiliateCard product={affiliations['balance-acct-001g']} label="Voir la balance au 0,01 g" />
        <ToolAffiliateCard product={affiliations['flacons-verre-ambre-250']} label="Voir les flacons" />

        <h2>Sources utilisées</h2>
        <ol className="tool-source-list">
          <li><a href="https://www.anses.fr/en/content/risks-using-essential-oils-and-precautions-be-taken" target="_blank" rel="noopener noreferrer">Anses — Risks in using essential oils and precautions to be taken (2024)</a></li>
          <li><a href="https://www.aromatics.com/blogs/learning-guide-aromatherapy-for-professionals/professional-essential-oil-safety" target="_blank" rel="noopener noreferrer">Aromatics International — Professional essential oil safety, d’après Tisserand et Young, Essential Oil Safety</a></li>
          <li><a href="https://tisserandinstitute.org/essential-oil-dilution-chart/" target="_blank" rel="noopener noreferrer">Tisserand Institute — Essential oil dilution chart</a></li>
          <li><a href="https://tisserandinstitute.org/safety-guidelines/" target="_blank" rel="noopener noreferrer">Tisserand Institute — How to use essential oils safely</a></li>
        </ol>
      </section>
    </main>
  );
}
