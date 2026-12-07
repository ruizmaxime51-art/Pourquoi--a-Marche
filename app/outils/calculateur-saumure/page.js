import BrineCalculator from '@/app/_components/BrineCalculator';
import ToolAffiliateCard from '@/app/_components/ToolAffiliateCard';
import { affiliations } from '@/lib/affiliations';
import { buildPageMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Calculateur de saumure pour la lacto-fermentation',
  description:
    'Combien de sel pour fermenter vos légumes ? Calcul au gramme pour le salage à sec ou la saumure, avec la base de calcul et les repères des sources.',
  path: '/outils/calculateur-saumure',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Calculateur de saumure pour la lacto-fermentation',
      url: `${SITE_URL}/outils/calculateur-saumure`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      inLanguage: 'fr-FR',
      description: 'Calcul du sel pour le salage à sec ou la saumure des légumes lacto-fermentés.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Outils', item: `${SITE_URL}/outils` },
        { '@type': 'ListItem', position: 3, name: 'Calculateur de saumure', item: `${SITE_URL}/outils/calculateur-saumure` },
      ],
    },
  ],
};

export default function BrinePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="tool-hero wrap">
        <span className="formula-eyebrow">sel = base × % ÷ 100</span>
        <h1>Combien de sel pour fermenter vos légumes ?</h1>
        <p className="standfirst">
          Choisissez ce que vous fermentez et la quantité : l’outil calcule le sel au gramme près et vous dit toujours sur quoi
          porte le pourcentage, le poids des légumes ou celui de l’eau.
        </p>
      </section>

      <section className="wrap">
        <BrineCalculator />
      </section>

      <section className="wrap tool-editorial">
        <h2>Pourquoi le pourcentage de sel compte autant</h2>
        <p>
          Le sel fait deux choses : il tire l’eau et les sucres hors des légumes, et il freine la plupart des micro-organismes
          indésirables, alors que les bactéries lactiques le supportent. Ce sont elles qui acidifient le bocal et le conservent.
          Trop peu de sel, et des légumes mous ou une altération deviennent plus probables ; trop, et la fermentation traîne.
        </p>

        <h2>Deux méthodes, deux bases de calcul</h2>
        <ul>
          <li>
            <strong>Salage à sec</strong> : pour le chou émincé, qui rend assez de jus pour se couvrir. Le sel se calcule sur le
            poids des légumes. Le service de conseil de l’université Clemson recommande 2,25 à 2,5 % pour la choucroute.
          </li>
          <li>
            <strong>Saumure</strong> : pour les légumes en morceaux, qui ne se couvrent pas seuls. Le sel se calcule sur le poids
            de l’eau. L’université de l’Illinois indique environ 5 % pour des légumes entiers ou en morceaux et 3 % pour des
            légumes émincés.
          </li>
        </ul>
        <p>
          Une saumure à 5 % ne donne pas un bocal à 5 % : le sel se répartit ensuite dans l’eau des légumes. C’est la
          « salinité finale estimée » affichée par l’outil.
        </p>

        <div className="notice-box">
          <h4>Le sel ne suffit pas à rendre un bocal sûr</h4>
          <p>
            Gardez les légumes immergés, travaillez propre, surveillez l’odeur et l’aspect, et jetez un bocal visqueux, qui sent le
            pourri ou porte une moisissure duveteuse.
          </p>
        </div>

        <div className="article-links-block">
          <h4>Les recettes qui utilisent ce calcul</h4>
          <ul>
            <li><a href="/articles/choucroute-maison">Choucroute maison</a></li>
            <li><a href="/articles/chou-rouge-lacto-fermente">Chou rouge lacto-fermenté à la pomme</a></li>
            <li><a href="/articles/radis-noir-lacto-fermente">Radis noir en saumure</a></li>
            <li><a href="/articles/chou-fleur-lacto-fermente">Chou-fleur fermenté au curcuma</a></li>
            <li><a href="/articles/sauce-piquante-fermentee">Sauce piquante fermentée</a></li>
            <li><a href="/articles/lacto-fermentation-odeur-moisissure">Voile, odeur ou moisissure : faire le bon diagnostic</a></li>
          </ul>
        </div>

        <ToolAffiliateCard product={affiliations['balance-bomata-01g']} label="Voir la balance" />
        <ToolAffiliateCard product={affiliations['bocal-fermentation']} label="Voir le bocal" />
        <ToolAffiliateCard product={affiliations['poids-fermentation']} label="Voir les poids" />

        <h2>Sources utilisées</h2>
        <ol className="tool-source-list">
          <li><a href="https://hgic.clemson.edu/making-sauerkraut/" target="_blank" rel="noopener noreferrer">Clemson Cooperative Extension — Making Sauerkraut</a></li>
          <li><a href="https://extension.illinois.edu/sites/default/files/fermentation_fill_your_pantry_final_2021.08.20_ls.pdf" target="_blank" rel="noopener noreferrer">University of Illinois Extension — Fill Your Pantry : Fermenting Foods (2021)</a></li>
          <li><a href="https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/fermentation" target="_blank" rel="noopener noreferrer">University of Minnesota Extension — Preserving food at home : Fermentation</a></li>
        </ol>
      </section>
    </main>
  );
}
