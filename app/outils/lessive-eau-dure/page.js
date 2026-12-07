import HardWaterLaundryTool from '@/app/_components/HardWaterLaundryTool';
import { affiliations } from '@/lib/affiliations';
import { buildPageMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Lessive au savon et eau dure : calculateur',
  description:
    'Calculez combien de savon le calcaire de votre eau neutralise à chaque lavage, selon la dureté en °f, le volume d’eau et la dose de savon.',
  path: '/outils/lessive-eau-dure',
});

const faq = [
  {
    question: 'Comment connaître la dureté de mon eau ?',
    answer:
      'Les résultats du contrôle sanitaire de l’eau du robinet sont publiés commune par commune par le ministère chargé de la santé. Cherchez le « titre hydrotimétrique » (TH), exprimé en degrés français (°f). Un testeur en bandelettes donne aussi un ordre de grandeur.',
  },
  {
    question: 'Pourquoi ajouter plus de savon ne suffit pas ?',
    answer:
      'Le savon ajouté réagit d’abord avec le calcium et le magnésium de l’eau. Tant que ces ions ne sont pas neutralisés, il se transforme en savon calcaire insoluble, qui se dépose sur le linge et dans la machine.',
  },
  {
    question: 'Combien d’eau utilise une machine à laver ?',
    answer:
      'Cela dépend du modèle et du programme. L’outil prend par défaut 15 litres pour la phase de lavage, où agit le savon. Consultez la notice de votre machine pour une valeur plus précise.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      name: 'Calculateur lessive au savon et eau dure',
      url: `${SITE_URL}/outils/lessive-eau-dure`,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      browserRequirements: 'Requires JavaScript',
      isAccessibleForFree: true,
      inLanguage: 'fr-FR',
      description:
        'Calcul de la quantité de savon neutralisée par le calcium et le magnésium de l’eau, selon la dureté, le volume d’eau et la dose.',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Outils', item: `${SITE_URL}/outils` },
        { '@type': 'ListItem', position: 3, name: 'Lessive au savon et eau dure', item: `${SITE_URL}/outils/lessive-eau-dure` },
      ],
    },
  ],
};

export default function HardWaterToolPage() {
  const tester = affiliations['testeur-durete-agualeve'];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <section className="tool-hero wrap">
        <span className="formula-eyebrow">Ca²⁺ + 2 RCOO⁻ → (RCOO)₂Ca ↓</span>
        <h1>Lessive au savon : combien votre eau calcaire en gaspille-t-elle ?</h1>
        <p className="standfirst">
          Indiquez la dureté de votre eau, le volume du lavage et votre dose de savon : l’outil calcule
          la part du savon que le calcaire neutralise avant même de laver.
        </p>
      </section>

      <section className="wrap">
        <HardWaterLaundryTool />
      </section>

      <section className="wrap tool-editorial">
        <h2>Ce que fait le calcaire au savon</h2>
        <p>
          Un savon est formé d’anions carboxylates, la partie qui lave, associés à du sodium ou du
          potassium. Dans une eau dure, les ions calcium et magnésium prennent la place du sodium :
          il se forme un savon de calcium, insoluble, qui ne lave plus et se dépose. C’est le voile
          gris sur le linge et la crasse dans le tambour.
        </p>

        <div className="tool-formula-box">
          <strong>Le calcul</strong>
          <code>
            1 °f = 0,1 mmol/L de Ca²⁺ + Mg²⁺ · chaque ion immobilise 2 molécules de savon (≈ 300 g/mol) ·
            soit ≈ 60 mg de savon par litre et par °f
          </code>
        </div>

        <p>
          Exemple : une eau à 30 °f et 15 litres de lavage neutralisent environ 27 g de savon. Avec une
          dose de 30 g, il ne reste presque rien pour laver. C’est pourquoi la même recette de lessive au savon
          peut très bien marcher avec une eau douce et tout griser avec une eau calcaire.
        </p>

        <h2>Que faire si le résultat est mauvais</h2>
        <ul>
          <li>Vérifier la dureté réelle de votre eau plutôt qu’une moyenne régionale.</li>
          <li>Passer à une lessive à base de tensioactifs synthétiques, beaucoup moins sensibles au calcaire.</li>
          <li>Ou ajouter un adoucissant de lavage qui capte le calcium avant le savon.</li>
          <li>Ne pas augmenter la dose de savon : cela augmente surtout le dépôt.</li>
        </ul>

        <div className="article-links-block">
          <h4>Comprendre le résultat et corriger le problème</h4>
          <ul>
            <li><a href="/articles/lessive-maison-traces-blanches">Pourquoi la lessive maison laisse des traces blanches</a></li>
            <li><a href="/articles/notion-tensioactifs">Comment un savon lave, et pourquoi le calcaire le bloque</a></li>
            <li><a href="/articles/percarbonate-de-soude-linge">Raviver le linge gris au percarbonate</a></li>
            <li><a href="/articles/quelle-balance-recettes-maison">Choisir une balance pour doser correctement</a></li>
          </ul>
        </div>

        <div className="cta-block" id="mat-testeur-durete">
          <div className="cta-text">
            <strong>{tester.nom}</strong>
            <span>{tester.descriptif}</span>
          </div>
          <div className="cta-action">
            <a className="cta-button" href={tester.url} target="_blank" rel="nofollow sponsored noopener noreferrer">
              Voir le testeur →
            </a>
            <span className="cta-reassurance">{tester.reassurance}</span>
          </div>
        </div>

        <h2>Questions fréquentes</h2>
        {faq.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}

        <h2>Sources utilisées</h2>
        <ol className="tool-source-list">
          <li>
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F664" target="_blank" rel="noopener noreferrer">
              Service-Public.fr — Comment obtenir des informations sur la qualité de l’eau du robinet ?
            </a>
          </li>
          <li>
            <a href="https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_III_%28Morsch_et_al.%29/27%3A_Lipids/27.02%3A_Soap" target="_blank" rel="noopener noreferrer">
              Chemistry LibreTexts — Soap : précipitation des savons par le calcium et le magnésium
            </a>
          </li>
        </ol>
      </section>
    </main>
  );
}
