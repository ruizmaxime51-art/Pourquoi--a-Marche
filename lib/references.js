// ─────────────────────────────────────────────────────────────
// SYSTÈME CENTRALISÉ DES SOURCES SCIENTIFIQUES
//
// Toutes les références sont regroupées ici, une seule fois.
// Une même source peut être citée dans plusieurs notions.
//
// Dans un article markdown :
//   {{ref:libretexts-sapo}}   → insère un renvoi numéroté [n]
//   {{references}}            → insère la bibliographie complète
//                               (uniquement les sources citées dans l'article)
//
// Vérification : tester les URL périodiquement (elles peuvent changer).
// ─────────────────────────────────────────────────────────────

export const references = {
  'libretexts-sapo': {
    titre: 'Base-promoted ester hydrolysis (saponification)',
    editeur: 'LibreTexts Chemistry',
    note: 'Mécanisme d\'addition-élimination, intermédiaire tétraédrique, consommation d\'un équivalent d\'hydroxyde.',
    url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_%28Morsch_et_al.%29/21%3A_Carboxylic_Acid_Derivatives-_Nucleophilic_Acyl_Substitution_Reactions/21.06%3A_Chemistry_of_Esters',
  },
  'moc-sapo': {
    titre: 'Saponification of Esters',
    editeur: 'Master Organic Chemistry',
    note: 'Valeurs de pKa (acide carboxylique ≈ 4-5, alcool ≈ 16-18) et caractère irréversible.',
    url: 'https://www.masterorganicchemistry.com/2022/10/27/saponification-of-esters/',
  },
  'dunn-superfat': {
    titre: 'Scientific Soapmaking — étude sur le surgraissage',
    editeur: 'Kevin M. Dunn',
    note: 'Étude RMN : le choix de l\'huile de surgras à froid n\'est pas soutenu ; les insaturés saponifient plus lentement.',
    url: 'https://www.scientificsoapmaking.com/',
  },
  'sciencedirect-sap': {
    titre: 'Standard for Named Vegetable Oils — indices de saponification',
    editeur: 'Codex Alimentarius / FAO-OMS',
    note: 'Définition de l\'indice de saponification, lien avec la masse molaire des acides gras.',
    url: 'https://openknowledge.fao.org/handle/20.500.14283/cd9108en',
  },
  'fnwl-sap': {
    titre: 'Saponification Chart (SAP values)',
    editeur: 'From Nature With Love',
    note: 'Fourchettes d\'indices de saponification, facteurs de conversion KOH/NaOH.',
    url: 'https://www.fromnaturewithlove.com/resources/sapon.asp',
  },
  'soapcalc-oils': {
    titre: 'Oil & Fatty Acid Properties',
    editeur: 'SoapCalc',
    note: 'Composition en acides gras, indices d\'iode, effet sur la dureté du savon.',
    url: 'https://soapcalc.net/calc/SoapCalcWP.asp',
  },
  'pubmed-soap': {
    titre: 'The Effects of Cold Saponification on the Unsaponified Fatty Acid Composition and Sensory Perception of Commercial Natural Herbal Soaps',
    editeur: 'Molecules / PubMed',
    note: 'Étude de savons fabriqués à froid et de leur fraction d’acides gras non saponifiés. DOI : 10.3390/molecules23092356.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6225244/',
  },
  'friedman-soap-chemistry': {
    titre: 'Chemistry of soaps and detergents: Various types of commercial products and their ingredients',
    editeur: 'Clinics in Dermatology',
    note: 'Revue de la chimie générale des savons, de leurs ingrédients et de leurs propriétés d’usage. DOI : 10.1016/0738-081X(95)00102-L.',
    url: 'https://doi.org/10.1016/0738-081X(95)00102-L',
  },
  'jaocs-krafft': {
    titre: 'Solubility and Krafft point of soaps',
    editeur: 'Journal of the American Oil Chemists\' Society',
    note: 'Différence de solubilité et de point de Krafft entre savons de sodium et de potassium.',
    url: 'https://doi.org/10.1007/BF02645899',
  },
  'iupac-surfactants': {
    titre: 'Surfactants and their classification',
    editeur: 'IUPAC / littérature de référence',
    note: 'Structure amphiphile, familles de tensioactifs, tension superficielle.',
    url: 'https://goldbook.iupac.org/terms/view/S06194',
  },
  'cmc-overview': {
    titre: 'Critical micelle concentration',
    editeur: 'IUPAC Gold Book',
    note: 'Définition de la CMC, facteurs de variation (chaîne, charge, sel, température).',
    url: 'https://goldbook.iupac.org/terms/view/C01395',
  },
  'surfactant-micelles-tem-2019': {
    titre: 'Substrate-Assisted Visualization of Surfactant Micelles via Transmission Electron Microscopy',
    editeur: 'Frontiers in Chemistry',
    note: 'Mesure de la CMC par tension superficielle et conductivité, puis observation TEM et AFM de l’évolution morphologique de micelles. DOI : 10.3389/fchem.2019.00242.',
    url: 'https://doi.org/10.3389/fchem.2019.00242',
  },
  'codex-named-oils': {
    titre: 'Standard for Named Vegetable Oils — CXS 210-1999',
    editeur: 'Codex Alimentarius / FAO-OMS',
    note: 'Fourchettes officielles d’indices de saponification des huiles d’amande et de coco.',
    url: 'https://openknowledge.fao.org/handle/20.500.14283/cd9108en',
  },
  'codex-olive-oil': {
    titre: 'Standard for Olive Oils and Olive Pomace Oils — CXS 33-1981',
    editeur: 'Codex Alimentarius / FAO-OMS',
    note: 'Fourchette officielle d’indice de saponification de l’huile d’olive.',
    url: 'https://www.fao.org/input/download/standards/88/CXS_033e_2015.pdf',
  },
  'codex-cocoa-butter': {
    titre: 'Standard for Cocoa Butter — CXS 86-1981',
    editeur: 'Codex Alimentarius / FAO-OMS',
    note: 'Fourchette officielle d’indice de saponification du beurre de cacao.',
    url: 'https://www.fao.org/fao-who-codexalimentarius/codex-texts/all-standards/en/',
  },
  'codex-animal-fats': {
    titre: 'Standard for Named Animal Fats — CXS 211-1999',
    editeur: 'Codex Alimentarius / FAO-OMS',
    note: 'Fourchettes officielles d’indice de saponification du saindoux et du suif.',
    url: 'https://codex.fao.org/codex-committees/commodity-committees/CCFO/related-codex-texts',
  },
  'nf-almond-oil': {
    titre: 'Almond Oil — National Formulary monograph',
    editeur: 'USP-NF',
    note: 'Monographie indiquant une valeur de saponification de 190 à 200 mg KOH/g pour l’huile d’amande.',
    url: 'https://www.pharmacopeia.cn/v29240/usp29nf24s0_m1510.html',
  },
  'anses-diy-soap': {
    titre: 'Savons « faits maison » : des risques liés à la soude caustique',
    editeur: 'Anses — Vigil’Anses n°25',
    note: 'La soude caustique est hautement corrosive ; l’Anses recommande notamment blouse, gants, lunettes et pièce aérée.',
    url: 'https://vigilanses.anses.fr/sites/default/files/VigilAnses_N25.pdf',
  },

  'cdc-bleach-acid': {
    titre: 'Chlorine gas toxicity from mixing bleach and acidic cleaning agents',
    editeur: 'CDC / MMWR',
    note: 'Mélange hypochlorite + acide : libération de chlore gazeux et risques respiratoires.',
    url: 'https://www.cdc.gov/mmwr/preview/mmwrhtml/00015111.htm',
  },
  'wa-doh-bleach-mixing': {
    titre: 'Dangers of mixing bleach with cleaners',
    editeur: 'Washington State Department of Health',
    note: 'Consignes pratiques : ne pas mélanger l’eau de javel avec des acides, de l’ammoniaque ou d’autres nettoyants.',
    url: 'https://doh.wa.gov/community-and-environment/contaminants/bleach-mixing-dangers',
  },
  'calcium-carbonate-acid': {
    titre: 'Removing calcium carbonate scale with citric acid',
    editeur: 'TeachEngineering / Rice University',
    note: 'Dissolution du carbonate de calcium par un acide avec libération de CO₂.',
    url: 'https://www.teachengineering.org/activities/view/rice2-2535-removing-scaling-sources-citric-acid',
  },
  'hypochlorous-speciation-2022': {
    titre: 'Hypochlorous Acid: From Innate Immune Factor and Environmental Toxicant to Chemopreventive Agent Targeting Solar UV-Induced Skin Cancer',
    editeur: 'Frontiers in Oncology',
    note: 'Spéciation de l’acide hypochloreux HOCl et de l’ion hypochlorite OCl⁻ selon le pH, et formation possible de dichlore à bas pH en présence de chlorures. DOI : 10.3389/fonc.2022.887220.',
    url: 'https://doi.org/10.3389/fonc.2022.887220',
  },
  'ph-meter-electrolyzed-water-2021': {
    titre: 'Electrolyzed Water Generated On-Site as a Promising Disinfectant in the Dental Office During the COVID-19 Pandemic',
    editeur: 'Frontiers in Public Health',
    note: 'Exemple photographique d’une mesure de solution légèrement acide avec un pH-mètre numérique. DOI : 10.3389/fpubh.2021.629142.',
    url: 'https://doi.org/10.3389/fpubh.2021.629142',
  },
  'usda-botulism-ph': {
    titre: 'Clostridium botulinum & Botulism',
    editeur: 'USDA Food Safety and Inspection Service',
    note: 'C. botulinum ne se développe pas sous pH 4,6 ; importance du pH pour les aliments acidifiés.',
    url: 'https://www.fsis.usda.gov/food-safety/foodborne-illness-and-disease/illnesses-and-pathogens/botulism',
  },
  'lab-preservation-review': {
    titre: 'Role of Lactic Acid Bacteria in Food Preservation and Safety',
    editeur: 'Foods / PMC',
    note: 'Rôle des bactéries lactiques dans la biopréservation : acidification, compétition et inhibition de pathogènes. DOI : 10.3390/foods11091283.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9099756/',
  },
  'nchfp-fermentation-containers': {
    titre: 'Suitable Containers, Covers, and Weights for Fermenting Food',
    editeur: 'National Center for Home Food Preservation / University of Georgia',
    note: 'Choix de contenants alimentaires, nettoyage et nécessité de maintenir les légumes sous la saumure avec un poids adapté.',
    url: 'https://nchfp.uga.edu/how/ferment/general-information-on-fermenting/suitable-containers-covers-and-weights-for-fermenting-food',
  },
  'umn-home-fermentation': {
    titre: 'Preserving food at home: Fermentation',
    editeur: 'University of Minnesota Extension',
    note: 'Recommandations pratiques sur les bocaux en verre, l’immersion, l’espace libre et les systèmes à sas pour la fermentation domestique.',
    url: 'https://extension.umn.edu/food/preparing/cooking-at-home/food-preservation/fermentation',
  },
  'nchfp-dill-pickles': {
    titre: 'Dill Pickles',
    editeur: 'National Center for Home Food Preservation / University of Georgia',
    note: 'Recette définie de cornichons fermentés : contrôle de la surface et critères de rejet. Ses consignes ne se transposent pas à tous les légumes fermentés.',
    url: 'https://nchfp.uga.edu/how/ferment/recipes/dill-pickles/',
  },
  'kingarthur-starter': {
    titre: 'Sourdough Starter',
    editeur: 'King Arthur Test Kitchen',
    note: 'Protocole pratique de création et d’entretien du levain ; pesées et adaptation à son évolution. Consulté le 10 septembre 2026.',
    url: 'https://www.kingarthurbaking.com/recipes/sourdough-starter-recipe',
  },
  'umn-ph-meter': {
    titre: 'Using a pH meter to test cottage foods',
    editeur: 'University of Minnesota Extension',
    note: 'Choix et étalonnage d’un pH-mètre alimentaire ; précision de 0,01 pH, étalonnage pH 4 et 7 et vérification d’un pH final inférieur ou égal à 4,60.',
    url: 'https://extension.umn.edu/cottage-food/using-ph-meter-test-cottage-foods',
  },
  'vegetable-fermentation-review': {
    titre: 'Advancing Insights into Probiotics during Vegetable Fermentation',
    editeur: 'PMC',
    note: 'Microbiologie des légumes fermentés, succession des populations et conditions de fermentation. DOI : 10.3390/foods12203789.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10606808/',
  },
  'kimchi-salt-pathogens': {
    titre: 'Combined effect of various salt concentrations and lactic acid fermentation on pathogens in kimchi',
    editeur: 'PMC',
    note: 'Effets combinés du sel, de la température et de la fermentation lactique sur la survie de pathogènes alimentaires. DOI : 10.1007/s10068-021-00979-9.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8595448/',
  },

  'csu-kimchi': {
    titre: 'Understanding and Making Kimchi',
    editeur: 'Colorado State University Extension',
    note: 'Méthode de baechu kimchi, hygiène, salage, remplissage du contenant, fermentation à environ 20 °C et contrôle d’un pH inférieur ou égal à 4,6 avant consommation.',
    url: 'https://extension.colostate.edu/resource/understanding-and-making-kimchi/',
  },
  'osu-kimchi-basics': {
    titre: 'Kimchi basics',
    editeur: 'Oregon State University Extension',
    note: 'Recettes domestiques de kimchi, proportions de chou et de sel, fermentation courte à température ambiante puis conservation réfrigérée.',
    url: 'https://extension.oregonstate.edu/catalog/sp50-1007-kimchi-basics',
  },
  'fda-fermented-ph': {
    titre: 'Guide to Inspections of Low Acid Canned Food — fermented foods',
    editeur: 'U.S. Food and Drug Administration',
    note: 'La limite de pH 4,6 est le repère réglementaire utilisé pour distinguer les aliments fermentés acidifiés des aliments peu acides.',
    url: 'https://www.fda.gov/guide-inspections-low-acid-canned-food-2',
  },

  'sourdough-starters-review': {
    titre: 'A review of sourdough starters: ecology, practices, and sensory quality',
    editeur: 'PeerJ / PMC',
    note: 'Écosystème du levain, succession microbienne, entretien du starter et facteurs influençant l’activité. DOI : 10.7717/peerj.11389.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8117929/',
  },
  'sourdough-gluten-celiac': {
    titre: 'Safety for patients with celiac disease of baked goods made of wheat flour hydrolyzed during food processing',
    editeur: 'Clinical Gastroenterology and Hepatology / PMC',
    note: 'Une fermentation au levain ordinaire ne suffit pas à rendre un pain de blé sûr pour une personne atteinte de maladie cœliaque. DOI : 10.1016/j.cgh.2010.09.025.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4425136/',
  },
  'sauerkraut-lab-fingerprint': {
    titre: 'DNA Fingerprinting of Lactic Acid Bacteria in Sauerkraut Fermentations',
    editeur: 'Applied and Environmental Microbiology / PMC',
    note: 'Identification des bactéries lactiques majeures dans la choucroute : Leuconostoc, Lactobacillus, Pediococcus.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2168044/',
  },
  'sauerkraut-dynamics-2022': {
    titre: 'Microbial and metabolic characterization of organic artisanal sauerkraut fermentation and study of gut health-promoting properties of sauerkraut brine',
    editeur: 'Frontiers in Microbiology',
    note: 'Évolution expérimentale du pH, des bactéries lactiques et des espèces isolées pendant 35 jours dans dix cuves de choucroute artisanale. DOI : 10.3389/fmicb.2022.929738.',
    url: 'https://doi.org/10.3389/fmicb.2022.929738',
  },

  'iso-soap-free-caustic': {
    titre: 'ISO 456:1973 — Surface active agents — Analysis of soaps — Determination of free caustic alkali',
    editeur: 'ISO',
    note: 'La soude caustique libre est déterminée par des méthodes de titrage spécifiques, distinctes d’une simple mesure de pH.',
    url: 'https://www.iso.org/standard/4478.html',
  },
  'soap-curing-hardening-study': {
    titre: 'Comparative studies of the curing and hardening process of soaps produced from different oils',
    editeur: 'International Journal of Engineering and Modern Technology',
    note: 'Étude du séchage des savons : perte d’humidité pendant la cure et augmentation parallèle de la dureté.',
    url: 'https://media.neliti.com/media/publications/360693-comparative-studies-of-the-curing-and-ha-56c431c5.pdf',
  },
  'soap-sem-hot-cold-2025': {
    titre: 'Cleaner Processes for Making Laundry Soap from Vegetable Oils and an Essential Oil',
    editeur: 'Applied Sciences / MDPI',
    note: 'Comparaison par microscopie électronique de savons formulés par saponification à chaud et à froid. DOI : 10.3390/app15073821.',
    url: 'https://doi.org/10.3390/app15073821',
  },
  'pubchem-sodium-carbonate': {
    titre: 'Sodium Carbonate — Compound Summary',
    editeur: 'PubChem / NIH',
    note: 'Le carbonate de sodium est notamment classé comme fortement irritant pour les yeux et peut irriter la peau et les voies respiratoires.',
    url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Sodium-Carbonate',
  },

  'libretexts-hard-water': {
    titre: 'Soap and hard water',
    editeur: 'Chemistry LibreTexts',
    note: 'Les ions calcium et magnésium de l’eau dure forment avec les savons des sels insolubles qui se déposent.',
    url: 'https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Organic_Chemistry_III_%28Morsch_et_al.%29/27%3A_Lipids/27.02%3A_Soap',
  },
  'inrs-sodium-hydroxide': {
    titre: 'Hydroxyde de sodium et solutions aqueuses — Fiche toxicologique n°20',
    editeur: 'INRS',
    note: 'Risques corrosifs, protection des yeux, choix de gants et règles de manipulation de la soude caustique.',
    url: 'https://www.inrs.fr/dam/ficheTox/FicheFicheTox/FICHETOX_20-1.pdf',
  },
  'dwk-borosilicate-alkali': {
    titre: 'Glass Types & Properties — Chemical resistance',
    editeur: 'DWK Life Sciences',
    note: 'Le verre borosilicaté résiste bien à de nombreux produits, mais les solutions alcalines attaquent tous les verres ; la résistance dépend notamment de la concentration et de la température.',
    url: 'https://www.dwk.com/technical/glass-types-properties',
  },
  'hunersdorff-937000-specs': {
    titre: 'Hünersdorff Messkanne 937000 — pichet gradué de 2 L',
    editeur: 'Reidl / données fabricant Hünersdorff',
    note: 'La fiche identifie un pichet en polypropylène de 2 L, résistant de -20 à +100 °C et annoncé avec une très bonne résistance chimique aux alcalis, acides, huiles et alcools.',
    url: 'https://www.reidl.de/huenersdorff-messkanne-geschl-griff-2000ml-p885263',
  },
  'thermofisher-pp-compatibility': {
    titre: 'Polypropylene (PP) Labware — Chemical compatibility',
    editeur: 'Thermo Fisher Scientific',
    note: 'Le PP présente une excellente compatibilité générale avec les bases à 20 °C. La température, la durée d’exposition, la concentration et les contraintes mécaniques restent déterminantes.',
    url: 'https://www.thermofisher.com/de/en/home/life-science/lab-plasticware-supplies/plastic-material-selection/polypropylene-pp-labware.html',
  },
  'saraya-nitrile-food': {
    titre: 'SARAYA Nitrile Glove Extend',
    editeur: 'Saraya',
    note: 'Le fabricant décrit ces gants nitrile comme sans poudre, sans latex et conformes à la réglementation japonaise applicable aux ustensiles et emballages alimentaires.',
    url: 'https://saraya.world/professional/professional-products/hand-hygiene-professional/saraya-nitrile-glove-extend',
  },
  'gogglegear-2890-datasheet': {
    titre: '3M GoggleGear 2890 Series Safety Goggles — Technical Datasheet',
    editeur: '3M',
    note: 'Le modèle 2890A possède un oculaire en acétate à résistance chimique accrue, une ventilation indirecte et un marquage de monture EN 166 3 4 FT.',
    url: 'https://multimedia.3m.com/mws/media/1748213O/3m-2890-series-safety-goggles-technical-datasheet-english.pdf',
  },
  'lanon-u100-datasheet': {
    titre: 'U100 PVC Oil Resistant Gloves — chemical protection',
    editeur: 'LANON Protection',
    note: 'La fiche fabricant annonce une certification européenne et cite l’hydroxyde de sodium à 40 % parmi les produits testés ; la durée de contact et la taille restent à vérifier avant usage.',
    url: 'https://www.lanonpro.com/products/u100',
  },
  'inrs-bleach-cleaners': {
    titre: 'Nettoyage et désinfection : risques liés aux produits chimiques',
    editeur: 'INRS',
    note: 'Ne jamais mélanger l’eau de Javel avec un acide ou de l’ammoniaque ; ces mélanges peuvent libérer des gaz toxiques.',
    url: 'https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-152.pdf',
  },

  'anses-deconditionnement-menagers': {
    titre: 'Produits ménagers : les laisser dans leur contenant d’origine !',
    editeur: 'Anses',
    note: 'Les transvasements dans des récipients inadaptés ou mal étiquetés exposent à des confusions et intoxications ; si un transvasement est nécessaire, le contenant doit être chimiquement adapté et clairement identifié.',
    url: 'https://www.anses.fr/fr/content/produits-menagers-les-laisser-dans-leur-contenant-dorigine',
  },
  'thermofisher-hdpe-compatibility': {
    titre: 'High-Density Polyethylene (HDPE) Labware — Chemical compatibility',
    editeur: 'Thermo Fisher Scientific',
    note: 'Compatibilité générale du PEHD avec de nombreux acides dilués, alcools et bases ; la température, la durée de contact et les contraintes mécaniques modifient toutefois la résistance réelle.',
    url: 'https://www.thermofisher.com/fr/en/home/life-science/lab-plasticware-supplies/plastic-material-selection/high-density-polyethylene-hdpe-labware.html',
  },
  'thermofisher-container-selection': {
    titre: 'Nalgene Bottle, Carboy and Vial Selection Guide',
    editeur: 'Thermo Fisher Scientific',
    note: 'Le polymère ne suffit pas à garantir la compatibilité : formulation, concentration, température, durée d’exposition et conception du bouchon ou du pulvérisateur doivent être pris en compte.',
    url: 'https://www.thermofisher.com/us/en/home/life-science/lab-plasticware-supplies/nalgene-bottle-carboy-vial-selection-guide.html',
  },
  'dwk-amber-bottles': {
    titre: 'Laboratory bottles — material and light protection',
    editeur: 'DWK Life Sciences',
    note: 'Le choix du verre ou du plastique dépend de l’application ; les bouteilles ambrées protègent les contenus sensibles à la lumière, sans dispenser de vérifier bouchon et compatibilité chimique.',
    url: 'https://www.dwk.com/laboratory/markets-and-applications/lab-essentials',
  },
  'inrs-etiquetage-transvasement': {
    titre: 'Classification et étiquetage des produits chimiques',
    editeur: 'INRS',
    note: 'Après transvasement ou reconditionnement, l’étiquette doit rester visible, lisible et fournir les informations de danger et de précaution nécessaires.',
    url: 'https://www.inrs.fr/risques/classification-etiquetage-produits-chimiques/explication-reglementation',
  },

  'nist-ph-measurement': {
    titre: 'Standardization of pH measurements',
    editeur: 'NIST',
    note: 'La mesure potentiométrique du pH exige un instrument étalonné et des solutions tampons adaptées.',
    url: 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nbsspecialpublication260-53.pdf',
  },
  'nist-scale-division': {
    titre: 'What is the true meaning of a scale division (d) versus a verification scale division (e)?',
    editeur: 'National Institute of Standards and Technology',
    note: 'La résolution d’une balance est l’écart entre deux indications numériques consécutives ; elle ne suffit pas, à elle seule, à garantir l’exactitude de la mesure.',
    url: 'https://www.nist.gov/news-events/news/2023/09/what-true-meaning-scale-division-d-versus-verification-scale-division-e',
  },

  // — Taches de sang, enzymes et entretien textile —
  'medlineplus-hemoglobin': {
    titre: 'Hemoglobin Test',
    editeur: 'MedlinePlus / U.S. National Library of Medicine',
    note: 'L’hémoglobine est une protéine riche en fer présente dans les globules rouges.',
    url: 'https://medlineplus.gov/lab-tests/hemoglobin-test/',
  },
  'maurer-2004-proteases': {
    titre: 'Detergent proteases',
    editeur: 'Current Opinion in Biotechnology / PubMed',
    note: 'Revue sur les protéases employées dans les détergents et sur les contraintes de stabilité et de compatibilité des formulations. DOI : 10.1016/j.copbio.2004.06.005.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/15296930/',
  },
  'niyonzima-2015-proteases': {
    titre: 'Detergent-Compatible Proteases: Microbial Production, Properties, and Stain Removal Analysis',
    editeur: 'Preparative Biochemistry & Biotechnology / PubMed',
    note: 'Revue des protéases compatibles avec les détergents, de leur stabilité et de l’évaluation de l’élimination des taches protéiques. DOI : 10.1080/10826068.2014.907183.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24678620/',
  },
  'aci-blood-stain-guide': {
    titre: 'Stain Removal Guide — Blood',
    editeur: 'American Cleaning Institute',
    note: 'Guide pratique : eau froide pour une tache de sang fraîche ; prétraitement ou trempage avec un produit enzymatique pour une tache sèche ; contrôle avant le sèche-linge.',
    url: 'https://www.cleaninginstitute.org/cleaning-tips/clothes/stain-removal-guide',
  },
  'dr-beckmann-blood-protein': {
    titre: 'Diable Détacheur Sang & Protéines',
    editeur: 'Dr. Beckmann',
    note: 'Fiche fabricant : formule active à base d’enzymes, temps d’action annoncé de 10 à 15 minutes et exclusions comprenant tapis, cuir et cachemire.',
    url: 'https://www.dr-beckmann.com/fr-fr/entretien-du-linge/detachant-linge/diable-detacheurs/diable-detacheur-sang-proteines-32797-fr/',
  },
  'cdc-soiled-laundry': {
    titre: 'Appendix D — Linen and laundry management',
    editeur: 'Centers for Disease Control and Prevention',
    note: 'Recommandations destinées aux établissements de soins : porter des gants pour le linge souillé, ne pas le secouer et pratiquer l’hygiène des mains.',
    url: 'https://www.cdc.gov/healthcare-associated-infections/hcp/cleaning-global/appendix-d.html',
  },

  // — Percarbonate, blanchiment et entretien du linge —
  'wada-2013-percarbonate': {
    titre: 'Kinetics and Mechanism of the Thermal Decomposition of Sodium Percarbonate: Role of the Surface Product Layer',
    editeur: 'The Journal of Physical Chemistry A / PubMed',
    note: 'Étude cinétique de la décomposition thermique du percarbonate de sodium et du rôle de la couche de produits formée en surface. DOI : 10.1021/jp3123924.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/23402671/',
  },
  'li-wang-2016-spc-cotton': {
    titre: 'Study on Bleaching Technology of Cotton Fabric with Sodium Percarbonate',
    editeur: 'MATEC Web of Conferences',
    note: 'Essais de blanchiment sur maille de coton montrant l’influence du dosage, de la température et du temps ; conditions industrielles non transposables directement à tous les lavages domestiques. DOI : 10.1051/matecconf/20166706048.',
    url: 'https://doi.org/10.1051/matecconf/20166706048',
  },
  'li-2022-activated-spc-cotton': {
    titre: 'Energy-Saving One-Step Pre-Treatment Using an Activated Sodium Percarbonate System and Its Bleaching Mechanism for Cotton Fabric',
    editeur: 'Materials / PubMed',
    note: 'Étude d’un système percarbonate activé au TAED pour le prétraitement du coton ; elle illustre l’effet d’un activateur à basse température, sans valider une recette maison. DOI : 10.3390/ma15175849.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/36079230/',
  },
  'bockmuhl-2019-laundry-hygiene': {
    titre: 'Laundry and textile hygiene in healthcare and beyond',
    editeur: 'GMS Hygiene and Infection Control / PMC',
    note: 'Revue sur l’interaction entre temps, température, mécanique et chimie dans le lavage, ainsi que sur les systèmes de blanchiment oxygéné et l’activation au TAED.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6600116/',
  },
  'santak-2025-stain-temperature': {
    titre: 'Cotton Knitwear as a Carrier of Specific Stains for Evaluation of Temperature-Specific Behavior of Detergents',
    editeur: 'Textiles',
    note: 'Comparaison de quinze salissures de référence sur coton : la performance varie selon la tache, la formulation du détergent et la température. DOI : 10.3390/textiles5040050.',
    url: 'https://doi.org/10.3390/textiles5040050',
  },
  'pusic-2025-stain': {
    titre: 'Ozone-Mediated Washing Process of Reference Stain Textile Monitors',
    editeur: 'Polymers / PubMed',
    note: 'Étude sur coton taché de thé, vin rouge et sang avec un détergent contenant du percarbonate ; le procédé comportait aussi de l’ozone et ne constitue donc pas une recette domestique. DOI : 10.3390/polym17141906.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40732785/',
  },
  'oldfield-2017-blood': {
    titre: 'The efficacy of sodium percarbonate on the removal of dried bloodstains from denim and carpet',
    editeur: 'Australian Journal of Forensic Sciences / UCL Discovery',
    note: 'Étude forensique montrant une amélioration possible de l’élimination du sang avec le percarbonate, mais une forte dépendance au support, à la température et aux conditions de vieillissement. DOI : 10.1080/00450618.2016.1264478.',
    url: 'https://discovery.ucl.ac.uk/id/eprint/1535272/',
  },
  'icsc-1744-sodium-percarbonate': {
    titre: 'ICSC 1744 — Sodium Carbonate Peroxyhydrate',
    editeur: 'Organisation internationale du Travail / OMS',
    note: 'Fiche internationale de sécurité : solide comburant, sévère irritation des yeux, irritation respiratoire, précautions de stockage et incompatibilités.',
    url: 'https://chemicalsafety.ilo.org/dyn/icsc/showcard.display?p_card_id=1744&p_lang=fr&p_version=2',
  },
  'compagnie-bicarbonate-dose': {
    titre: 'Percarbonate de soude — conseils d’emploi et dosage',
    editeur: 'Compagnie du Bicarbonate',
    note: 'Mode d’emploi grand public donnant une équivalence d’environ 15 g par cuillère à soupe et des repères de dosage ; source pratique non scientifique, à subordonner à l’étiquette du produit.',
    url: 'https://www.compagnie-bicarbonate.com/percarbonate-de-sodium-sac-1kg.html',
  },
  'monbicarbonate-dose': {
    titre: 'Percarbonate de soude — utilisations et repères de dosage',
    editeur: 'Mon Bicarbonate',
    note: 'Guide pratique indiquant environ 10 g en machine et 5 g/L en trempage ; repères commerciaux non normalisés, à vérifier sur l’étiquette du produit choisi.',
    url: 'https://www.monbicarbonate.fr/5-choses-a-savoir-sur-le-percarbonate-de-soude-et-10-facons-de-lutiliser/',
  },
  'foods-predictive-microbiology': {
    titre: 'Predictive Modeling of Microbial Behavior in Food',
    editeur: 'Foods',
    note: 'Revue des facteurs intrinsèques et extrinsèques qui modulent la croissance microbienne, notamment température, pH et activité de l’eau. DOI : 10.3390/foods8120654.',
    url: 'https://doi.org/10.3390/foods8120654',
  },
  'krencker-crufiture-patent': {
    titre: 'Procédé de préparation d’une conserve de fruits tartinable — FR3022118A1',
    editeur: 'INPI / Google Patents',
    note: 'Brevet de Fabrice Krencker décrivant le mélange fruits-sucre, l’évaporation à température ambiante, le suivi de la masse, une activité de l’eau cible inférieure à 0,80 et plusieurs formulations comportant du fructose ou un acidifiant. Un brevet décrit une invention ; il ne constitue pas à lui seul une validation indépendante de sécurité domestique.',
    url: 'https://patents.google.com/patent/FR3022118A1/fr',
  },
  'iso-2173-soluble-solids': {
    titre: 'ISO 2173:2003 — Détermination des matières solubles par réfractométrie',
    editeur: 'Organisation internationale de normalisation',
    note: 'Méthode réfractométrique pour les produits à base de fruits et légumes. L’ISO précise que d’autres substances dissoutes rendent le résultat approximatif : le degré Brix n’est donc pas une mesure directe de l’activité de l’eau.',
    url: 'https://www.iso.org/standard/35851.html',
  },
  'fda-water-activity-foods': {
    titre: 'Water Activity (aw) in Foods',
    editeur: 'U.S. Food and Drug Administration',
    note: 'Définition de l’activité de l’eau, rôle des ingrédients, de la température et de la mesure à l’équilibre. La maîtrise de l’aw doit être reliée à une formulation documentée et ne signifie pas que le produit a été stérilisé.',
    url: 'https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods',
  },
  'marvig-zygosaccharomyces-rouxii': {
    titre: 'Growth/no growth models for Zygosaccharomyces rouxii associated with acidic, sweet intermediate moisture food products',
    editeur: 'International Journal of Food Microbiology / PubMed',
    note: 'Modèles de croissance d’une levure osmophile dans des aliments sucrés acides, étudiés entre aw 0,65 et 0,80 et pH 2,5 à 4,0. L’étude montre que certaines levures d’altération tolèrent des milieux très sucrés et acides. DOI : 10.1016/j.ijfoodmicro.2014.09.021.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25306299/',
  },
  'bourdoux-drying-microbial-safety': {
    titre: 'Performance of Drying Technologies to Ensure Microbial Safety of Dried Fruits and Vegetables',
    editeur: 'Comprehensive Reviews in Food Science and Food Safety / PubMed',
    note: 'Revue rappelant qu’un aliment à faible activité de l’eau peut encore permettre la survie de microorganismes et que l’inactivation microbienne par séchage, y compris solaire, reste distincte de la simple réduction de l’aw. DOI : 10.1111/1541-4337.12224.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33401832/',
  },
  'nchfp-uncooked-jam': {
    titre: 'Berry Jam (Uncooked)',
    editeur: 'National Center for Home Food Preservation / University of Georgia',
    note: 'Recette institutionnelle de confiture non cuite conservée au réfrigérateur ou au congélateur. Elle illustre que « sans cuisson » ne signifie pas automatiquement « stable à température ambiante ».',
    url: 'https://nchfp.uga.edu/how/make-jam-jelly/jams/berry-jam-uncooked/',
  },
  'ucdavis-produce-storage': {
    titre: 'Storing Fresh Fruits and Vegetables for Better Taste',
    editeur: 'University of California, Davis — Postharvest Technology Center',
    note: 'Classement pratique des végétaux entre température ambiante et réfrigérateur, effets du froid et consigne de réfrigérer rapidement tout produit coupé.',
    url: 'https://postharvest.ucdavis.edu/sites/g/files/dgvnsk12711/files/inline-files/230110.pdf',
  },
  'postharvest-physiology-2024': {
    titre: 'Postharvest physiology of fruits and vegetables and their management technology: a review',
    editeur: 'The Journal of Animal and Plant Sciences',
    note: 'Revue des mécanismes qui dégradent les végétaux après récolte : respiration, transpiration, production d’éthylène, température et développement des maladies. DOI : 10.36899/JAPS.2024.2.0717.',
    url: 'https://doi.org/10.36899/JAPS.2024.2.0717',
  },
  'ethylene-postharvest-review': {
    titre: 'Biological and postharvest interventions to manage the ethylene in fruit: a review',
    editeur: 'Sustainable Food Technology — Royal Society of Chemistry',
    note: 'Revue expliquant le rôle de l’éthylène dans le mûrissement des fruits climactériques, puis l’accélération du ramollissement et de la sénescence. DOI : 10.1039/D3FB00037K.',
    url: 'https://doi.org/10.1039/D3FB00037K',
  },
  'fruit-cuticle-2024': {
    titre: 'Ripening and rot: How ripening processes influence disease susceptibility in fleshy fruits',
    editeur: 'Journal of Integrative Plant Biology',
    note: 'Revue sur le rôle de l’épiderme, de la cuticule, des cires et des défenses actives du fruit contre la perte d’eau et l’entrée des microorganismes. DOI : 10.1111/jipb.13739.',
    url: 'https://doi.org/10.1111/jipb.13739',
  },
  'fruit-cuticle-lara-2019': {
    titre: 'Shelf Life Potential and the Fruit Cuticle: The Unexpected Player',
    editeur: 'Frontiers in Plant Science',
    note: 'Revue illustrée du rôle de la cuticule dans les échanges d’eau, les propriétés mécaniques de la peau et la conservation des fruits après récolte. DOI : 10.3389/fpls.2019.00770.',
    url: 'https://doi.org/10.3389/fpls.2019.00770',
  },
  'fruit-respiratory-climacteric-2020': {
    titre: 'Beyond Ethylene: New Insights Regarding the Role of Alternative Oxidase in the Respiratory Climacteric',
    editeur: 'Frontiers in Plant Science',
    note: 'Revue comparant les profils de respiration et d’éthylène des fruits climactériques et non climactériques après récolte. DOI : 10.3389/fpls.2020.543958.',
    url: 'https://doi.org/10.3389/fpls.2020.543958',
  },
  'strawberry-microcracking-2023': {
    titre: 'Microcracking of strawberry fruit cuticles: mechanism and factors',
    editeur: 'Scientific Reports',
    note: 'Étude par microscopie et fluorescence des microfissures de la cuticule de fraise et de la perte locale de sa fonction de barrière. DOI : 10.1038/s41598-023-46366-8.',
    url: 'https://doi.org/10.1038/s41598-023-46366-8',
  },
  'potato-periderm-suberin': {
    titre: 'CYP86A33-Targeted Gene Silencing in Potato Tuber Alters Suberin Composition, Distorts Suberin Lamellae, and Impairs the Periderm’s Water Barrier Function',
    editeur: 'Plant Physiology',
    note: 'Étude fonctionnelle du périderme de pomme de terre : la diminution de la subérine désorganise ses lamelles et multiplie la perméabilité à l’eau, confirmant son rôle de barrière. DOI : 10.1104/pp.108.127183.',
    url: 'https://doi.org/10.1104/pp.108.127183',
  },
  'onion-dry-scales-water': {
    titre: 'Water vapour sorption and transmission by onion scale under different temperature and humidity conditions',
    editeur: 'Scientia Horticulturae',
    note: 'Étude des tuniques sèches de l’oignon et de leurs échanges de vapeur d’eau selon la température et l’humidité. DOI : 10.1016/0304-4238(91)90041-V.',
    url: 'https://doi.org/10.1016/0304-4238(91)90041-V',
  },
  'vitamin-c-fruit-storage-2024': {
    titre: 'Variation of vitamin C content and antioxidant capacities during the post-harvest storage of fresh fruits under different temperatures',
    editeur: 'Journal of Stored Products Research',
    note: 'Étude de 31 espèces de fruits à trois températures : le froid limite souvent la dégradation de l’acide ascorbique et la sénescence, mais la réponse dépend de l’espèce et du stade de maturité. DOI : 10.1016/j.jspr.2024.102426.',
    url: 'https://doi.org/10.1016/j.jspr.2024.102426',
  },
  'tomato-flavor-storage': {
    titre: 'Tomato Flavor and Aroma Quality as Affected by Storage Temperature',
    editeur: 'Journal of Food Science',
    note: 'Étude sensorielle et analytique montrant une perte d’arôme mûr et de composés volatils chez des tomates stockées au froid, particulièrement à 5 °C. DOI : 10.1111/j.1365-2621.2000.tb10270.x.',
    url: 'https://doi.org/10.1111/j.1365-2621.2000.tb10270.x',
  },
  'cherry-bruising-ucdavis': {
    titre: 'Cherry: Surface Pitting & Bruising',
    editeur: 'University of California, Davis — Postharvest Research and Extension Center',
    note: 'Synthèse physiologique : un choc endommage les cellules proches ou sous l’épiderme, augmente respiration et éthylène, accélère la perte d’acidité et rend le fruit plus sensible à la pourriture.',
    url: 'https://postharvest.ucdavis.edu/disorders/cherry-surface-pitting-bruising',
  },
  'onion-garlic-home-storage': {
    titre: 'How to store onions and garlic to keep them fresh longer and minimise sprouting',
    editeur: 'European Food Information Council',
    note: 'Recommandations domestiques : bulbes entiers au sec, dans l’obscurité et avec de l’air ; l’humidité piégée et les sacs fermés favorisent moisissures et germination.',
    url: 'https://www.eufic.org/en/food-safety/article/how-to-store-onions-and-garlic-to-keep-them-fresh-longer-and-minimise-sprouting',
  },
  'potato-home-storage-2021': {
    titre: 'The impact of home storage conditions on the accumulation of acrylamide precursors in potato tubers',
    editeur: 'Annals of Applied Biology',
    note: 'Étude en conditions domestiques comparant 5 et 18 °C : sur quinze jours, la variété et la provenance expliquaient davantage les sucres réducteurs que la température ; le froid retardait aussi la germination. DOI : 10.1111/aab.12634.',
    url: 'https://doi.org/10.1111/aab.12634',
  },
  'france-chaine-froid': {
    titre: 'Sécurité sanitaire des aliments : tout sur la chaîne du froid',
    editeur: 'Ministère français de l’Agriculture',
    note: 'Principes de continuité de la chaîne du froid et températures réglementaires des principales catégories d’aliments périssables.',
    url: 'https://agriculture.gouv.fr/securite-sanitaire-des-aliments-tout-sur-la-chaine-du-froid',
  },
  'nchfp-safe-canning': {
    titre: 'Ensuring Safe Canned Foods',
    editeur: 'National Center for Home Food Preservation / University of Georgia',
    note: 'Distinction entre aliments acides à pH inférieur ou égal à 4,6 et aliments peu acides, et nécessité d’un procédé thermique validé adapté.',
    url: 'https://nchfp.uga.edu/how/can/general-information/ensuring-safe-canned-foods/',
  },
  'apple-potato-2024': {
    titre: 'Apple fruit as a biological suppressant for potato tuber sprouting during ambient storage',
    editeur: 'Heliyon',
    note: 'Étude à température ambiante montrant une réduction de la germination avec des pommes, mais aussi des modifications des sucres, de la matière sèche et de la pourriture selon les lots. DOI : 10.1016/j.heliyon.2024.e38055.',
    url: 'https://doi.org/10.1016/j.heliyon.2024.e38055',
  },
  'psu-root-storage': {
    titre: 'Preserving Late-Season Fall Vegetables',
    editeur: 'Penn State Extension',
    note: 'Conditions de stockage des légumes-racines en sable humide : local très frais, sombre, hors gel et contrôle régulier.',
    url: 'https://extension.psu.edu/preserving-late-season-fall-vegetables/',
  },
  'france-egg-home': {
    titre: 'Guide de bonnes pratiques d’hygiène du consommateur',
    editeur: 'Ministère français de l’Agriculture',
    note: 'Les œufs sont commercialisés à température ambiante, tandis que l’emballage recommande généralement la conservation au réfrigérateur à domicile afin de ralentir leur vieillissement.',
    url: 'https://agriculture.gouv.fr/sites/default/files/gbph-conso-26082014_1_0.pdf',
  },
  'efsa-egg-storage': {
    titre: 'Scientific Opinion on the public health risks of table eggs due to deterioration and development of pathogens',
    editeur: 'EFSA Journal',
    note: 'Évaluation du risque Salmonella selon la durée et la température ; la réfrigération au détail ou au domicile limite l’augmentation du risque lors d’un stockage prolongé. DOI : 10.2903/j.efsa.2014.3782.',
    url: 'https://doi.org/10.2903/j.efsa.2014.3782',
  },
  'egg-quality-storage-2024': {
    titre: 'Effects of storage temperature and egg washing on egg quality and physicochemical properties',
    editeur: 'Discover Applied Sciences',
    note: 'Étude comparant température ambiante et réfrigération pendant quatre semaines : le froid conserve mieux la hauteur de l’albumen et l’unité de Haugh, indicateurs de qualité interne. DOI : 10.1007/s42452-024-05760-1.',
    url: 'https://doi.org/10.1007/s42452-024-05760-1',
  },
  'umaine-butter-storage': {
    titre: 'Ask Spoonful: How Long Can I Leave Butter Out of the Fridge?',
    editeur: 'University of Maine Cooperative Extension',
    note: 'Recommandation pratique prudente : petite quantité de beurre salé couverte pendant un à deux jours sous environ 21 °C ; beurre doux et beurre cultivé au réfrigérateur.',
    url: 'https://extension.umaine.edu/food-health/2026/05/21/butter/',
  },
  'cheese-pathogens-25c': {
    titre: 'Growth of Listeria monocytogenes, Salmonella spp., Escherichia coli O157:H7, and Staphylococcus aureus on Cheese during Extended Storage at 25°C',
    editeur: 'Journal of Food Protection',
    note: 'La croissance des pathogènes à 25 °C varie fortement selon le fromage, son pH et sa teneur en sel dans l’humidité. DOI : 10.4315/0362-028X.JFP-14-047.',
    url: 'https://doi.org/10.4315/0362-028X.JFP-14-047',
  },
  'evaporative-cooling-review': {
    titre: 'Evaporative cooling system for storage of fruits and vegetables — a review',
    editeur: 'Journal of Food Science and Technology',
    note: 'Revue des dispositifs de refroidissement évaporatif pour végétaux, efficaces surtout en climat sec et incapables de garantir une température de réfrigération. DOI : 10.1007/s13197-011-0311-6.',
    url: 'https://doi.org/10.1007/s13197-011-0311-6',
  },
  'eu-fridge-energy': {
    titre: 'Fridges and Freezers — Ecodesign and Energy Labelling',
    editeur: 'Commission européenne',
    note: 'Consommation moyenne des appareils vendus en 2020 et projection à 2030 dans le cadre des exigences d’écoconception et d’étiquetage énergétique.',
    url: 'https://energy-efficient-products.ec.europa.eu/product-list/fridges-and-freezers_en',
  },
  'uw-silver-tarnish': {
    titre: 'Electrochemistry : removing tarnish from silver using an electrochemical cell',
    editeur: 'Université du Wisconsin-Madison, département de chimie',
    note: "Démonstration : argent terni, papier d'aluminium, sel, bicarbonate et eau bouillante ; le sulfure d'argent est réduit en argent métallique.",
    url: 'https://demolab.chem.wisc.edu/electrochemistry-removing-tarnish-from-silver-using-an-electrochemical-cell/',
  },
  'isu-holiday-stains': {
    titre: 'Common Holiday Stain Removal Guide',
    editeur: 'Iowa State University Extension and Outreach, AnswerLine',
    note: "Méthodes pour le vin rouge, la cire de bougie, les graisses de sauce et les fruits sur textiles, tapis et tissus d'ameublement (revu en mai 2026).",
    url: 'https://blogs.extension.iastate.edu/answerline/tag/wine',
  },
  'ucdavis-anthocyanins': {
    titre: 'Anthocyanins',
    editeur: 'Waterhouse Lab, Université de Californie à Davis',
    note: 'Couleur des anthocyanes selon le pH : rouge en milieu très acide, décolorées puis bleutées quand le pH monte.',
    url: 'https://waterhouse.ucdavis.edu/node/531',
  },
  'whirlpool-glass-etching': {
    titre: 'Etching or Cloudy Glassware',
    editeur: 'Whirlpool, assistance lave-vaisselle',
    note: 'Différence entre dépôt (calcaire, résidus de détergent) et corrosion du verre ; causes : eau très douce, excès de détergent, cycles longs et chauds ; test au vinaigre.',
    url: 'https://producthelp.whirlpool.com/Dishwashers/Dishwasher/Wash_Performance/Glassware/Etching_or_Cloudy_Glassware',
  },
  'kitchenaid-glass-filming': {
    titre: 'Filming or Etching on Glassware',
    editeur: 'KitchenAid, assistance lave-vaisselle',
    note: "Le film (dépôt) s'enlève ; la corrosion donne une matité définitive ; lavage à la main conseillé pour le cristal fragile.",
    url: 'https://producthelp.kitchenaid.com/Dishwashers/Product_Info/Dishwasher_Cleaning_and_Care/Filming_or_Etching_on_Glassware',
  },
  'psu-chutney': {
    titre: 'Chutney',
    editeur: 'Penn State Extension',
    note: "Principes de sécurité : recettes testées pour la mise en conserve, ne jamais réduire le vinaigre, rôle de l'acidité pour les ingrédients peu acides.",
    url: 'https://extension.psu.edu/chutney',
  },
  'nchfp-chutney-principles': {
    titre: 'Preservation principles in chutney',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: 'Rôle du vinaigre, du sucre et de la cuisson dans la conservation des chutneys.',
    url: 'https://nchfp.uga.edu/resources/entry/preservation-principles-in-chutney',
  },
  'richmond-browning': {
    titre: 'Browning reactions : caramelization and Maillard browning',
    editeur: 'Université de Richmond, cours « Chemistry of cooking »',
    note: 'Caramélisation (sucre seul, vers 160-175 °C) et réaction de Maillard (sucres et acides aminés, à plus basse température).',
    url: 'https://blog.richmond.edu/chemistryofcooking/files/2021/04/20S-18.1-Browning-Reactions_Part2.pdf',
  },
  'rsc-bath-bombs': {
    titre: 'Learn how to make fizzing bath bombs by mixing an acid and an alkali',
    editeur: 'Royal Society of Chemistry, Education',
    note: "Bicarbonate et acide citrique ne réagissent pas à sec ; dans l'eau, la réaction libère du dioxyde de carbone. Proportion indicative 2 volumes de bicarbonate pour 1 d'acide.",
    url: 'https://edu.rsc.org/primary-science/making-bath-bombs/4011691.article',
  },
  'pubchem-citric-acid': {
    titre: 'Citric acid — Compound summary',
    editeur: 'PubChem (NIH)',
    note: 'Masse molaire 192,12 g/mol ; triacide ; irritant pour les yeux.',
    url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Citric-Acid',
  },
  'pubchem-sodium-bicarbonate': {
    titre: 'Sodium bicarbonate — Compound summary',
    editeur: 'PubChem (NIH)',
    note: 'Masse molaire 84,01 g/mol ; base faible qui libère du CO₂ avec les acides.',
    url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Sodium-Bicarbonate',
  },
  'eu-1223-2009': {
    titre: 'Règlement (CE) n° 1223/2009 relatif aux produits cosmétiques',
    editeur: 'EUR-Lex, Union européenne',
    note: "Cadre de la mise sur le marché des cosmétiques : personne responsable, évaluation de la sécurité, dossier d'information produit.",
    url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32009R1223',
  },
  'ecfr-vanilla-169': {
    titre: '21 CFR Part 169 — Food dressings and flavorings (§ 169.3 et § 169.175 Vanilla extract)',
    editeur: 'eCFR, réglementation fédérale des États-Unis',
    note: "Extrait de vanille : au moins 35 % d'alcool en volume et l'équivalent de 13,35 onces de gousses (à 25 % d'humidité au plus) par gallon.",
    url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-169',
  },
  'nchfp-orange-marmalade': {
    titre: 'Orange Marmalade',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: "Recette testée : 4 tasses d'écorces, 4 tasses de pulpe, 1 tasse de citron, 6 tasses d'eau et 6 tasses de sucre ; 5 min à l'eau bouillante en pots stérilisés (0-300 m).",
    url: 'https://nchfp.uga.edu/how/make-jam-jelly/marmalades/orange-marmalade',
  },
  'nchfp-pickled-beets': {
    titre: 'Pickled Beets',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: "Recette testée : 7 lb de betteraves, 4 tasses de vinaigre à 5 %, 2 tasses de sucre, 2 tasses d'eau ; 30 min à l'eau bouillante (0-300 m), 35 min (300-900 m).",
    url: 'https://nchfp.uga.edu/how/pickle/vegetable-pickles/pickled-beets/',
  },
  'nchfp-pickled-beets-no-sugar': {
    titre: 'No Sugar Added Pickled Beets',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: 'Variante sans sucre ajouté, avec davantage de vinaigre (6 tasses) et les mêmes temps de traitement.',
    url: 'https://nchfp.uga.edu/how/pickle/pickles-for-special-diets/no-sugar-added-pickled-beets/',
  },
  'nchfp-applesauce': {
    titre: 'Fall into the Season with Home-Canned Applesauce',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: "Procédé testé adapté du guide USDA : ½ tasse d'eau, sucre facultatif, 13 mm de vide, compote bouillante ; 15 min (500 ml) et 20 min (1 L) à l'eau bouillante sous 300 m.",
    url: 'https://nchfp.uga.edu/blog/fall-into-the-season-with-home-canned-applesauce',
  },
  'nchfp-cranberries': {
    titre: 'Using and Preserving Cranberries',
    editeur: 'National Center for Home Food Preservation (Université de Géorgie)',
    note: "Choix et conservation des canneberges fraîches : jusqu'à 4 semaines au réfrigérateur, jusqu'à un an au congélateur.",
    url: 'https://nchfp.uga.edu/resources/entry/using-and-preserving-cranberries',
  },
  'ncsu-refrigerator-pickles': {
    titre: 'How to Make Quick Refrigerator Pickles',
    editeur: 'NC State Extension, Food Safety',
    note: 'Saumure vinaigre-eau 1:1 portée à ébullition 2 minutes, bocaux au réfrigérateur, à consommer sous 2 semaines.',
    url: 'https://foodsafety.ces.ncsu.edu/2020/04/how-to-make-quick-refrigerator-pickles/',
  },
  'missouri-candied-peel': {
    titre: 'Preserve It Fresh, Preserve It Safe — n° 6, novembre-décembre 2026 (hes173)',
    editeur: 'University of Missouri Extension',
    note: "Écorces d'agrumes confites : blanchiments successifs, sirop à parts égales d'eau et de sucre, 15 à 30 min à petits frémissements ; au réfrigérateur une semaine, ou séchées au déshydrateur.",
    url: 'https://extension.missouri.edu/publications/hes173',
  },
  'clemson-no-dairy-canning': {
    titre: 'Canning Controversies : No to Home Canning Dairy Products',
    editeur: 'Clemson Cooperative Extension, Home & Garden Information Center',
    note: "Aucune méthode scientifiquement validée n'existe pour mettre en conserve à la maison le lait, le beurre ou les autres produits laitiers, aliments peu acides.",
    url: 'https://hgic.clemson.edu/canning-controversies/',
  },
  'extension-quince-paste': {
    titre: 'Quince paste did not set',
    editeur: 'Ask Extension (réseau des services de conseil des universités américaines)',
    note: "Le coing est riche en pectine mais pauvre en acide ; ne pas ajouter de pectine, cuire jusqu'à ce que la pâte tienne sur la cuillère ; tranches emballées au réfrigérateur.",
    url: 'https://ask.extension.org/kb/faq.php?id=922182',
  },
  'clemson-sauerkraut': {
    titre: 'Making Sauerkraut',
    editeur: 'Clemson Cooperative Extension, Home & Garden Information Center',
    note: "3 c. à soupe de sel pour 5 lb de chou (2,25 à 2,5 %), saumure d'appoint, chou immergé ; 5 à 6 semaines entre 15 et 18 °C, 3 à 4 semaines entre 21 et 24 °C ; pH final 4,6 ou moins.",
    url: 'https://hgic.clemson.edu/making-sauerkraut/',
  },
  'clemson-preserved-lemons': {
    titre: 'Traditional Preserved Lemons : How to Make and Use Preserved Lemons at Home',
    editeur: 'Clemson Cooperative Extension, Home & Garden Information Center',
    note: "10 citrons (5 en quartiers, 5 pressés), ½ tasse de sel pour un bocal d'environ 1 L ; 2 semaines au frais et à l'obscurité, puis réfrigérateur jusqu'à 6 mois.",
    url: 'https://hgic.clemson.edu/traditional-preserved-lemons-how-to-make-and-use-preserved-lemons-at-home/',
  },
  'csu-yogurt': {
    titre: 'Making Yogurt at Home (fiche 9.336)',
    editeur: 'Colorado State University Extension',
    note: "Lait pasteurisé chauffé à 85-93 °C (tenu 10 à 20 min à 85 °C), refroidi à 46 °C, ¼ de tasse de yaourt par litre environ, incubation à 43 °C (±3 °C) 4 à 12 h jusqu'à pH 4,6 ; 10 à 14 jours au réfrigérateur.",
    url: 'https://extension.colostate.edu/docs/pubs/foodnut/09336.pdf',
  },
  'uga-kombucha': {
    titre: "What's the Word on Homemade Kombucha?",
    editeur: 'University of Georgia Cooperative Extension (C 1312)',
    note: "Éviter les contenants en céramique émaillée qui peuvent relarguer des métaux en milieu acide ; jeter en cas de taches sèches et duveteuses ; jusqu'à 4 onces liquides (≈ 120 ml) par jour pour un adulte en bonne santé ; déconseillé pendant la grossesse.",
    url: 'https://fieldreport.caes.uga.edu/publications/C1312/whats-the-word-on-homemade-kombucha/',
  },
  'vt-kombucha': {
    titre: 'What do I need to know to sell kombucha at the farmers market? (FST-297)',
    editeur: 'Virginia Cooperative Extension, Virginia Tech',
    note: "Contenant non métallique, 10 % de liquide de départ, fermentation de 7 à 10 jours jusqu'à un pH de 4,2 ou moins, alcool à surveiller.",
    url: 'https://www.pubs.ext.vt.edu/content/pubs_ext_vt_edu/en/FST/FST-297/FST-297.html',
  },
  'lynch-water-kefir-2021': {
    titre: 'An update on water kefir : microbiology, composition and production',
    editeur: 'Lynch, Wilkinson, Daenen et Arendt — International Journal of Food Microbiology, 2021',
    note: 'Boisson pétillante et légèrement acide obtenue en fermentant une solution de saccharose et des fruits secs avec des grains de kéfir : bactéries lactiques, levures et bactéries acétiques dans une matrice de polysaccharide.',
    url: 'https://research.ucc.ie/en/publications/an-update-on-water-kefir-microbiology-composition-and-production/',
  },
  'psu-cider-vinegar': {
    titre: 'Making Cider Vinegar at Home',
    editeur: 'Penn State Extension',
    note: 'Deux fermentations (alcoolique puis acétique), entre 16 et 27 °C, récipients remplis aux trois quarts et couverts sans serrer, 3 à 4 semaines ; pasteurisation entre 60 et 71 °C ; acidité variable, à ne pas utiliser pour les conserves.',
    url: 'https://extension.psu.edu/making-cider-vinegar-at-home',
  },
  'fao-butter-making': {
    titre: 'Small-scale dairy farming manual — Technology unit 10.2 : small scale butter making',
    editeur: 'FAO, Organisation des Nations unies pour l’alimentation et l’agriculture',
    note: "Maturation de la crème avec un levain lactique ou du babeurre (environ 50 ml par litre, 24 h à 18 °C), barattage jusqu'à des grains « comme des petits pois », lavage à l'eau froide, environ 10 g de sel par kg de beurre.",
    url: 'https://www.fao.org/4/t1265e/t1265e13.htm',
  },
  'illinois-fermenting': {
    titre: 'Fill Your Pantry : Fermenting Foods',
    editeur: 'University of Illinois Extension, 2021',
    note: "Saumure à environ 5 % (45 g de sel par quart d'eau, ≈ 0,95 L) pour les légumes entiers ou en morceaux, 3 % pour les légumes émincés ; légumes maintenus 2,5 à 5 cm sous la saumure ; 20 à 22 °C ; jeter si visqueux ou odeur de pourri.",
    url: 'https://extension.illinois.edu/sites/default/files/fermentation_fill_your_pantry_final_2021.08.20_ls.pdf',
  },
  'askext-hot-sauce': {
    titre: 'Fermented hot sauce : is there a tested recipe ?',
    editeur: 'Ask Extension (réseau des services de conseil des universités américaines)',
    note: "Il n'existe pas de recette testée de sauce piquante fermentée pour la conservation à température ambiante ; mesurer le pH de chaque lot, et garder la sauce au réfrigérateur.",
    url: 'https://ask.extension.org/kb/faq.php?id=819582',
  },
  'ka-sourdough-bread': {
    titre: 'Naturally Leavened Sourdough Bread',
    editeur: 'King Arthur Baking',
    note: "454 g de levain actif, 600 g de farine blanche, 85 g de farine complète, 397 g d'eau, 15 g de sel ; repos 20 min, pétrissage, 2 × 1 h de pointage avec un rabat, façonnage, apprêt 2 h à 2 h 30 ; cuisson à 230 °C, 20 min couvert puis 10 à 15 min découvert en cocotte. 2 pains.",
    url: 'https://www.kingarthurbaking.com/recipes/naturally-leavened-sourdough-bread-recipe',
  },
  'eurofins-anhydrous': {
    titre: 'Waterless (anhydrous) beauty : solving the microbiological stability puzzle',
    editeur: 'Eurofins CRL',
    note: "Les produits sans eau ont souvent une activité de l'eau inférieure à 0,6, qui empêche presque toute croissance microbienne ; le risque revient quand de l'eau entre dans le produit (mains mouillées, vapeur de la salle de bain).",
    url: 'https://www.eurofinsus.com/crlresearchlabs/media-center/blog/waterless-anhydrous-beauty-solving-the-microbiological-stability-puzzle/',
  },
  'lin-plant-oils-2017': {
    titre: 'Anti-Inflammatory and Skin Barrier Repair Effects of Topical Application of Some Plant Oils',
    editeur: 'Lin, Zhong et Santiago — International Journal of Molecular Sciences, 2017',
    note: "Les huiles végétales forment un film occlusif qui limite la perte d'eau de la peau ; tournesol et coco bien tolérés ; l'huile d'olive peut fragiliser la barrière cutanée en usage répété.",
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5796020',
  },
  'ucanr-preserving-citrus': {
    titre: 'Preserving Citrus',
    editeur: 'UC Agriculture and Natural Resources, Master Food Preservers, 2025',
    note: "Sel aux agrumes : zestes d'un citron et d'un citron vert pour une tasse de gros sel, séchés à 52 °C (125 °F) 6 à 8 h au déshydrateur ou au four, puis mixés.",
    url: 'https://ucanr.edu/sites/default/files/2025-10/10112025%20Preserving%20Citrus_FINAL_v1.pdf',
  },
  'uga-infused-oils': {
    titre: 'How to Safely Make Infused Oils (C 1334)',
    editeur: 'University of Georgia Cooperative Extension',
    note: "Botulisme : risque des aromates frais dans l'huile. Méthode non acidifiée : huile chauffée à 82 °C (180 °F), réfrigérée et jetée après 4 jours, ou congelée. Méthode acidifiée : ail ou herbes trempés 24 h dans 1 c. à soupe d'acide citrique pour 2 tasses d'eau (ail 1:3, herbes 1:10), pH ≤ 4,2, puis 1 part pour 10 parts d'huile.",
    url: 'https://fieldreport.caes.uga.edu/publications/C1334/how-to-safely-make-infused-oils/',
  },
  'clemson-fruit-syrups': {
    titre: 'Fruit Syrups & Honeys',
    editeur: 'Clemson Cooperative Extension, Home & Garden Information Center',
    note: "Sirop de baies : 1 ¼ tasse de jus, 1 ½ tasse de sucre, ¼ tasse de sirop de maïs, 1 c. à soupe de jus de citron en bouteille ; ébullition 1 min ; bocaux de 250 ml, 6 mm d'espace libre, 10 min au bain-marie bouillant.",
    url: 'https://hgic.clemson.edu/factsheet/fruit-syrups-honeys/',
  },
  'grober-transdermal-mg-2017': {
    titre: 'Myth or Reality — Transdermal Magnesium ?',
    editeur: 'Gröber, Werner, Vormann et Kisters — Nutrients, 2017',
    note: "Revue : la peau limite fortement le passage des ions magnésium ; les preuves d'une absorption par le bain de sel d'Epsom sont faibles ; les auteurs ne recommandent pas le magnésium transdermique.",
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5579607',
  },
  'james-axillary-odour-2013': {
    titre: 'Microbiological and biochemical origins of human axillary odour',
    editeur: 'James, Austin, Cox, Taylor et Calvert — FEMS Microbiology Ecology, 2013',
    note: "La sueur fraîche est inodore ; des bactéries de l'aisselle, surtout des corynébactéries et des staphylocoques, transforment des précurseurs inodores en acides gras volatils et thioalcools malodorants.",
    url: 'https://academic.oup.com/femsec/article/83/3/527/594524',
  },
  'lambers-skin-ph-2006': {
    titre: 'Natural skin surface pH is on average below 5, which is beneficial for its resident flora',
    editeur: 'Lambers, Piessens, Bloem, Pronk et Finkel — International Journal of Cosmetic Science, 2006',
    note: 'Le pH naturel de la surface de la peau est en moyenne inférieur à 5, ce qui favorise sa flore résidente.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18489300/',
  },
  'cfr-347-oatmeal': {
    titre: '21 CFR Part 347 — Skin protectant drug products for over-the-counter human use',
    editeur: 'Food and Drug Administration (États-Unis)',
    note: "Avoine colloïdale reconnue comme protecteur cutané : 0,007 % minimum dans le bain ; bain de 15 à 30 minutes ; « protège temporairement et aide à soulager les irritations et démangeaisons mineures » dues aux éruptions, à l'eczéma ou aux piqûres d'insectes ; tapis antidérapant conseillé.",
    url: 'https://chanrobles.com/usa/uslaws/cfr/title21/21-5.0.1.1.21.php',
  },
  'uga-green-cleaning': {
    titre: 'Green Cleaning : Recipes for a Healthy Home (HACE-E-73-1)',
    editeur: 'University of Georgia Cooperative Extension, Turner et Gibson, révisé en 2018',
    note: "Recettes de nettoyants maison : vitres (¼ tasse de vinaigre blanc, 1 c. à soupe de fécule, 1 quart d'eau tiède), réfrigérateur (2 c. à soupe de bicarbonate par quart d'eau), canalisations (½ tasse de bicarbonate, 1 tasse de vinaigre, eau bouillante), cire pour meubles (¼ tasse de cire d'abeille, 1 tasse d'huile d'olive, 1 c. à café de citron), cuivre et laiton (sel et fécule à parts égales, jus de citron).",
    url: 'https://site.extension.uga.edu/greenway/files/2024/09/10.18_Green-Clean-Booklet_update.pdf',
  },
  'illinois-candle-safety': {
    titre: 'Candle Safety',
    editeur: "Office of the Illinois State Fire Marshal, d'après les données NFPA 2015-2019",
    note: "Bougies : 2 % des incendies domestiques ; 20 par jour en moyenne aux États-Unis ; 60 % quand un objet inflammable est trop près ; pics en décembre et janvier. Garder 30 cm de distance, éteindre en quittant la pièce, ne pas laisser brûler jusqu'au fond du contenant.",
    url: 'https://sfm.illinois.gov/currentfocus/candle-safety.html',
  },
  'nfpa-cooking-fires-2019': {
    titre: 'Home Cooking Fires',
    editeur: 'Ahrens, NFPA Research, National Fire Protection Association, 2019',
    note: 'La cuisson sans surveillance est la première cause des incendies de cuisine (31 % des incendies, 48 % des décès) ; même pour un plat qui mijote, rester à la maison et vérifier régulièrement.',
    url: 'https://www.maine.gov/future/sites/maine.gov.dps.fmo/files/inline-files/nfpa_home_cooking_fires.pdf',
  },
  'decret-pain-1993': {
    titre: 'Décret n° 93-1074 du 13 septembre 1993 concernant certaines catégories de pains',
    editeur: 'Légifrance',
    note: 'Article 3 : la mention « au levain » est réservée aux pains présentant un pH maximal de 4,3 et une teneur en acide acétique endogène de la mie d’au moins 900 ppm.',
    url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000727617',
  },
  'inbp-levain-2019': {
    titre: 'Spécial levain, encart technique',
    editeur: 'INBP (Institut national de la boulangerie-pâtisserie), n° 992, 15 décembre 2019',
    note: 'Critères du pain au levain (pH ≤ 4,3, acide acétique ≥ 900 ppm ; code des usages 1988 : pH 4,1 ± 0,1) ; acide lactique 5 à 10 fois plus abondant que l’acétique ; pH < 4 : baisse d’activité des levures et bactéries ; mesure par bandelettes (3,8–5,5, jugées insuffisantes) ou pH-mètre (10 g de mie + 90 g d’eau distillée, sonde ~20 s, étalonnage pH 4 et 7) ; acide acétique dosé en laboratoire.',
    url: 'https://www.inbp.com/wp-content/uploads/2020/03/2019-02-encart-technique-inbp-boulangerie-special-levain.pdf',
  },
  'arora-ph-tta-2024': {
    titre: 'Determination of pH and titratable acidity',
    editeur: 'Arora & Di Cagno, Methods and Protocols in Food Science, Humana Press, 2024',
    note: 'Protocole de mesure du pH et de l’acidité titrable totale (TTA) d’un levain, à partir d’environ 10 g d’échantillon ; le choix de l’électrode conditionne la reproductibilité. DOI : 10.1007/978-1-0716-3706-7_5.',
    url: 'https://doi.org/10.1007/978-1-0716-3706-7_5',
  },
  'trioleine-pubchem': {
    titre: 'Triolein (C57H104O6)',
    editeur: 'PubChem, National Library of Medicine',
    note: 'Formule brute C57H104O6, masse molaire 885,4 g/mol ; triglycéride de l’acide oléique, majoritaire dans l’huile d’olive.',
    url: 'https://pubchem.ncbi.nlm.nih.gov/compound/Triolein',
  },
  'thakur-pectin-1997': {
    titre: 'Chemistry and uses of pectin — A review',
    editeur: 'Thakur, Singh & Handa, Critical Reviews in Food Science and Nutrition, 1997',
    note: 'Pectines faiblement méthylées : gel par ponts calcium entre groupes carboxyle de chaînes voisines ; pectines hautement méthylées : réseau de liaisons hydrogène et d’interactions hydrophobes, favorisé par le sucre et un pH bas. DOI : 10.1080/10408399709527767.',
    url: 'https://doi.org/10.1080/10408399709527767',
  },
  'uga-pectin-c1373': {
    titre: 'Pectin for Home Food Preservation (Circular 1373)',
    editeur: 'University of Georgia Extension',
    note: 'Pectine HM (≥ 50 % de méthylation) : gel avec beaucoup de sucre et un pH d’environ 2,8 à 3,5, le sucre abaissant l’activité de l’eau et l’acidité réduisant la répulsion entre carboxyles ; pectine LM (< 50 %) : gel par ponts calcium (modèle « boîte à œufs »).',
    url: 'https://fieldreport.caes.uga.edu/publications/C1373/pectin-for-home-food-preservation/',
  },
  'nchfp-jelly-point': {
    titre: 'Testing Jelly without Added Pectin — Temperature Test',
    editeur: 'National Center for Home Food Preservation',
    note: 'Point de gélification : 220 °F (≈ 104,4 °C), soit 8 °F (≈ 4,4 °C) au-dessus de l’ébullition de l’eau au niveau de la mer ; la valeur baisse avec l’altitude.',
    url: 'https://nchfp.uga.edu/how/make-jam-jelly/jams-jellies-general-information/testing-jelly-without-added-pectin',
  },
  'nap-sodium-preservation': {
    titre: 'Strategies to Reduce Sodium Intake in the United States — ch. 4, Preservation and Physical Property Roles of Sodium in Foods',
    editeur: 'Institute of Medicine, National Academies Press, 2010',
    note: 'Le sel conserve surtout en abaissant l’activité de l’eau ; il peut aussi limiter la solubilité de l’oxygène, gêner des enzymes cellulaires ou obliger les cellules à dépenser de l’énergie pour exclure le sodium.',
    url: 'https://www.nap.edu/read/12818/chapter/6',
  },
  'ucanr-water-activity-2025': {
    titre: 'Water Activity and its Role in Food Preservation',
    editeur: 'UC Master Food Preserver Program, University of California, mars 2025',
    note: 'L’activité de l’eau mesure l’eau disponible, pas la teneur en eau ; la plupart des bactéries ont besoin d’une aw supérieure à 0,91 ; sel et sucre sont des humectants qui abaissent l’aw.',
    url: 'https://ucanr.edu/program/uc-master-food-preserver/article/water-activity-and-its-role-food-preservation-march-2025',
  },
  'hlb-review-2010': {
    titre: 'The HLB system and the selection of emulsifiers (revue)',
    editeur: 'Journal of Society of Cosmetic Chemists of Japan, vol. 44 n° 1, 2010, p. 2-22',
    note: 'Revue du système HLB, des indices de compatibilité entre huile et émulsionnant, et des tests de stabilité accélérée des émulsions cosmétiques.',
    url: 'https://www.jstage.jst.go.jp/article/sccj/44/1/44_1_2/_article/-char/en',
  },
  'tadros-polymeric-emulsions': {
    titre: 'Polymeric surfactants in disperse systems (émulsions H/E et E/H)',
    editeur: 'Journal of Cosmetic Science, vol. 57 n° 2',
    note: 'Les émulsions cosmétiques ne sont stables que cinétiquement ; la coalescence résulte de l’amincissement et de la rupture du film entre gouttelettes ; une inversion de phase peut survenir.',
    url: 'https://library.scconline.org/v057n02/55',
  },
  'barouh-tocopherols-2022': {
    titre: 'Tocopherols as antioxidants in lipid-based systems (revue)',
    editeur: 'Barouh et al., Comprehensive Reviews in Food Science and Food Safety, 2022',
    note: 'L’oxydation des lipides est déclenchée par l’oxygène en présence d’initiateurs (chaleur, UV, métaux de transition, radicaux) ; trois voies : autoxydation radicalaire, photo-oxydation, oxydation enzymatique.',
    url: 'https://agritrop.cirad.fr/599829/1/Barouh%20et%20al%20review%20Tocopherols%20CRFST%202022.pdf',
  },
  'vo-oxidation-review-2025': {
    titre: 'Vegetable oils: lipid oxidation and its prevention (revue)',
    editeur: 'PubMed Central, 2025',
    note: 'Les huiles riches en acides gras insaturés s’oxydent plus vite ; la lumière et la chaleur favorisent la formation de radicaux libres.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12146556/',
  },
  'ecoconso-durete': {
    titre: 'La dureté de l’eau',
    editeur: 'Écoconso (Belgique)',
    note: 'Eau dure : chargée en ions calcium et magnésium ; 1 °f = 4 mg de Ca²⁺/L = 2,4 mg de Mg²⁺/L = 10 mg de CaCO₃/L ; le carbonate de calcium dissous tend à précipiter.',
    url: 'https://ecoconso.be/fr/node/1727/printable/pdf',
  },
  'seb-yg661500-fiche': {
    titre: 'Fiche technique yaourtière Multidélices Express 12 pots YG661500',
    editeur: 'SEB (fiche distributeur)',
    note: 'Yaourts, fromages faisselle et desserts lactés ; 5 programmes ; 12 pots en verre de 140 ml ; minuteur ; sans bisphénol ; 600 W.',
    url: 'https://www.u-techno.fr/media/g0/06/f8/1710406367/Fiche-technique-Yaourtiere-YG661500.pdf',
  },
  'lagrange-ligne-fiche': {
    titre: 'Yaourtière-fromagère Ligne 459602',
    editeur: 'Lagrange',
    note: 'Programmable jusqu’à 25 h, écran rétroéclairé, arrêt automatique, signal sonore, 9 pots en verre de 185 g ; 4 pots faisselle ; 18 W ; fabriquée en France.',
    url: 'https://lagrange.fr/en/yogurt-maker/136-yogurt-and-cheese-maker-ligne-lagrange-459602.html',
  },
  'quechoisir-ym400e': {
    titre: 'Test Cuisinart YM400E',
    editeur: 'UFC-Que Choisir',
    note: 'Yaourtière-fromagère avec 6 pots en verre de 125 ml et 2 pots en plastique de 250 ml avec égouttoir.',
    url: 'https://www.quechoisir.org/comparatif-yaourtieres-n103574/cuisinart-ym400e-p258690/',
  },
  'quechoisir-cocotte-guide': {
    titre: 'Comment bien choisir sa cocotte en fonte',
    editeur: 'UFC-Que Choisir',
    note: 'Fonte traditionnelle ou fonte d’aluminium ; vérifier poids, capacité, revêtement, poignées, compatibilité induction et température maximale admise au four ; une grande cocotte pleine devient lourde.',
    url: 'https://www.quechoisir.org/guide-d-achat-cocotte-n178130/',
  },
  'meilleurtest-cocottes': {
    titre: 'Comparatif cocottes en fonte',
    editeur: 'Meilleurtest',
    note: 'Caractéristiques déclarées : Puricon PR-01231026 ronde 5,2 L, 26 × 20 × 12 cm ; Staub 40509-366-0 ovale 5,5 L.',
    url: 'https://meilleurtest.fr/comparatif-cocotte-fonte/',
  },
  'meilleurtest-thermometres': {
    titre: 'Comparatif thermomètres de cuisson',
    editeur: 'Meilleurtest',
    note: 'Caractéristiques déclarées : Deiss PRO et Doqaus, −50 à 300 °C, sonde de 11,5 cm, ±1 °C ; ThermoPro TP04, sonde filaire avec alarme.',
    url: 'https://meilleurtest.fr/comparatif-thermometre-de-cuisson/',
  },
  'amazingribs-tp04': {
    titre: 'ThermoPro TP-04 Digital Food Thermometer (revue)',
    editeur: 'AmazingRibs',
    note: 'Thermomètre monocanal à sonde filaire ; le fabricant indique qu’il n’est pas conçu comme thermomètre de four, la précision n’étant pas garantie au-delà de 93 °C (200 °F).',
    url: 'https://amazingribs.com/thermometers/thermopro-tp-04-digital-food-thermometer/',
  },
  'kitchenchef-zj280td': {
    titre: 'Stérilisateur traiteur gamme inox ZJ_280TD',
    editeur: 'Kitchen Chef',
    note: '28 L, robinet de vidange, maintien en température, minuterie 120 min, thermostat 0 à 100 °C, protection contre la surchauffe.',
    url: 'https://www.kitchenchef.fr/sterilisateurs/129-sterilisateur-traiteur-gamme-inox-zj280td-3485619828004.html',
  },
  'meilleurtest-sterilisateurs': {
    titre: 'Comparatif stérilisateurs à bocaux électriques',
    editeur: 'Meilleurtest',
    note: 'Kitchen Move Redwood : 32 L, 8 bocaux de 1 L ou 16 de 0,5 L (diamètre < 85 mm), 2000 W, 100 °C max, minuterie 120 min, robinet ; Kochstar K99102035 : 27 L, 14 bocaux de 750 ml, 1800 W, minuterie 120 min.',
    url: 'https://meilleurtest.fr/comparatif-sterilisateur-de-bocaux/',
  },
  'kilner-5l-fiche': {
    titre: 'Distributeur de boissons en verre Kilner 5 litres',
    editeur: 'Cuisinstore (fiche produit)',
    note: 'Verre sodocalcique, robinet en PVC, 5 L, diamètre 18 cm, hauteur 32 cm, fermeture hermétique à clip ; lavage à la main, ne pas verser d’eau bouillante.',
    url: 'https://www.cuisinstore.com/kilner-distributeur-de-boissons-en-verre-kilner-5-litres-prd6091.html',
  },
  'inrae-feuilletage-2023': {
    titre: 'Séminaire de gastronomie moléculaire — le feuilletage régulier (janvier 2023)',
    editeur: 'Centre international de gastronomie moléculaire AgroParisTech-INRAE (compte rendu diffusé par l’académie de Versailles)',
    note: 'Chaque tour simple multiplie par trois le nombre de couches de beurre (six tours : 729 couches) ; à la cuisson, l’eau s’évapore, la vapeur écarte les feuillets de détrempe, qui sèchent et deviennent croustillants ; 1 g d’eau donne environ 1,5 L de vapeur.',
    url: 'https://www.hotellerie-restauration.ac-versailles.fr/IMG/pdf/sem_jan_23_feuilletage_regulier.pdf',
  },
  'inrae-feuilletage-epaisseur-2025': {
    titre: 'Séminaire de gastronomie moléculaire — l’épaisseur des feuilletages (mars 2025)',
    editeur: 'INRAE — ICMPG',
    note: 'C’est l’eau qui, en s’évaporant, fait gonfler les pâtes feuilletées ; la quantité d’eau disponible diminue quand la pâte est très amincie.',
    url: 'https://icmpg.hub.inrae.fr/Media/activite-fr/seminaires/cr-sem-24-25/sem-mars-25-feuilletage-epaisseur.pdf',
  },
  'reglement-ue-1308-2013': {
    titre: 'Règlement (UE) n° 1308/2013 portant organisation commune des marchés des produits agricoles, annexe VII',
    editeur: 'EUR-Lex',
    note: 'Dénomination « beurre » : matière grasse laitière d’au moins 80 % et de moins de 90 %, teneur maximale en eau de 16 %.',
    url: 'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32013R1308',
  },
  'inrae-repos-crepes-2006': {
    titre: 'Séminaire de gastronomie moléculaire n° 54 — le repos de la pâte à crêpes (février 2006)',
    editeur: 'INRAE — ICMPG',
    note: 'Témoignages de crêpiers : une pâte préparée la veille donne des crêpes plus souples ; on observe un épaississement et un changement de viscosité, pas de gonflement.',
    url: 'https://icmpg.hub.inrae.fr/Media/activite-fr/cr-sem/cr-sem-2005-06/cr-54-fev-06-repos-crepes.pdf',
  },
  'haumont-crepes': {
    titre: 'Nos secrets pour réussir de délicieuses crêpes',
    editeur: 'Allodocteurs — Raphaël Haumont',
    note: 'Un grumeau est un bloc de farine dont l’amidon de surface a absorbé l’eau en formant une couche collante ; au repos, amidon et gluten absorbent de l’eau et la pâte épaissit ; crêpes cuites : 3 à 4 jours au réfrigérateur, filmées, ou au congélateur.',
    url: 'https://www.allodocteurs.fr/alimentation/nos-secrets-pour-reussir-de-delicieuses-crepes_30683.html',
  },
  'kitchn-batters-rest': {
    titre: 'Food Science: Why Some Batters Need to Rest',
    editeur: 'The Kitchn',
    note: 'Pendant le repos, l’amidon s’hydrate, le gluten formé au mélange se détend et les bulles d’air remontent : la crêpe cuit plus fine et plus régulière.',
    url: 'https://www.thekitchn.com/food-science-why-some-batters-76098',
  },
  'conversation-bicarbonate-vinaigre-2024': {
    titre: 'Vinegar and baking soda: a cleaning hack or just a bunch of fizz?',
    editeur: 'The Conversation (republié par Phys.org, mars 2024)',
    note: 'Le mélange produit eau, dioxyde de carbone et acétate de sodium, une base plus faible que le bicarbonate ; la chimie ne soutient pas l’intérêt du mélange, sauf quand l’effervescence a un effet mécanique, par exemple dans une canalisation.',
    url: 'https://phys.org/news/2024-03-vinegar-soda-hack-bunch-fizz.html',
  },
  'livescience-bicarbonate-vinaigre': {
    titre: 'Why are vinegar and baking soda so good for cleaning?',
    editeur: 'Live Science',
    note: 'Le bicarbonate (base, pH ≈ 9) dissout les salissures organiques et grasses ; le vinaigre (acide, pH ≈ 2) dissout les dépôts minéraux. Ils agissent à deux bouts opposés de l’échelle de pH.',
    url: 'https://www.livescience.com/why-baking-soda-vinegar-clean.html',
  },
  'ademe-air-sain': {
    titre: '11 solutions pour respirer un air sain chez soi',
    editeur: 'ADEME — Agir pour la transition',
    note: 'Aérer 5 à 10 minutes le matin et le soir ; vérifier la ventilation.',
    url: 'https://agirpourlatransition.ademe.fr/particuliers/proteger-sante/eviter-polluants/respirer-air-sain-chez-soi',
  },
  'ademe-humidite-40-60': {
    titre: 'Parfums d’intérieur : quels dangers pour la santé ?',
    editeur: 'ADEME — Agir pour la transition',
    note: 'L’idéal est de maintenir un taux d’humidité compris entre 40 et 60 % et une température entre 18 et 22 °C.',
    url: 'https://agirpourlatransition.ademe.fr/particuliers/maison/menage/parfums-dinterieur-danger-sante',
  },
  'ademe-aerer-tous-les-jours': {
    titre: 'Pourquoi est-il conseillé d’aérer son logement tous les jours ?',
    editeur: 'ADEME — Agir pour la transition',
    note: 'Avec des fenêtres ouvertes de part et d’autre du logement, l’air se renouvelle en 2 à 5 minutes ; aérer la salle de bain après la douche et la cuisine après avoir fait bouillir de l’eau.',
    url: 'https://agirpourlatransition.ademe.fr/particuliers/maison/pourquoi-conseille-daerer-logement-tous-jours',
  },
  'ademe-fausses-idees': {
    titre: '5 fausses bonnes idées pour assainir la maison',
    editeur: 'ADEME — Agir pour la transition',
    note: 'Même en hiver, aérer 5 à 10 minutes par jour pour évacuer l’humidité en excès ; ne jamais obstruer une bouche d’extraction ou une grille d’aération, et les dépoussiérer.',
    url: 'https://agirpourlatransition.ademe.fr/particuliers/amenager-maison/entretenir/idees-fausses-assainissement-maison',
  },
  'ademe-ventilation-guide': {
    titre: 'La ventilation (guide pratique)',
    editeur: 'ADEME (diffusé par la Région Occitanie)',
    note: 'Un renouvellement insuffisant de l’air peut entraîner condensation, humidité dans les murs, moisissures et dégradation des menuiseries.',
    url: 'https://www.laregion.fr/IMG/pdf/un_air_sain_chez_soi.pdf',
  },
  'futura-point-rosee': {
    titre: 'Point de rosée : qu’est-ce que c’est ?',
    editeur: 'Futura Sciences',
    note: 'Température à laquelle l’humidité de l’air se condense en gouttelettes ; plus l’air est humide, plus le point de rosée est élevé ; une surface plus froide que ce point se couvre de rosée ou de givre.',
    url: 'https://www.futura-sciences.com/planete/definitions/meteorologie-point-rosee-7393/',
  },
  'henkel-aero360-tabs': {
    titre: 'Fiche produit Rubson AERO 360° Tab 450 g',
    editeur: 'Henkel',
    note: 'La recharge transforme l’humidité en solution saline recueillie dans le bac ; jusqu’à 3 mois dans une pièce de 20 m², selon l’humidité et la température.',
    url: 'https://datasheets.tdx.henkel.com/RUBSON-AERO360-tabs-neutral-fr_BE.pdf',
  },
  'henkel-aero360-appareil': {
    titre: 'Fiche produit Rubson AERO 360° appareil 20 m²',
    editeur: 'Henkel',
    note: 'Recharge au chlorure de calcium ; consignes d’usage : hors de portée des enfants et des animaux, ne pas vider le bac près des plantes ni dans une fosse septique.',
    url: 'https://datasheets.tdx.henkel.com/RUBSON-Aero360--Device-20-m2-fr_BE.pdf',
  },
  'temppro-tp49': {
    titre: 'TP49 Indoor Thermometer Hygrometer — spécifications',
    editeur: 'TempPro (ex-ThermoPro)',
    note: 'Précision annoncée : ±1 °C en température et ±2 à 3 % d’humidité relative ; plage 10 à 99 % HR.',
    url: 'https://temppro.com/products/tp49b-indoor-thermometer-hygrometer',
  },
  'aaa-deicer': {
    titre: 'How to de-ice your car’s windshield',
    editeur: 'AAA',
    note: 'Dégivrant maison : une part d’alcool isopropylique pour deux parts d’eau ; jamais d’eau chaude (choc thermique, risque de fissure) ni de grattoir métallique.',
    url: 'https://ww1.aaa.com/autorepair/articles/how-to-deice-your-cars-windshield',
  },
  'aaa-deicer-mn': {
    titre: 'How to de-ice your car windshield',
    editeur: 'AAA Minneapolis',
    note: 'Ne jamais utiliser de grattoir métallique, qui raye le verre et abîme les balais ; l’eau chaude peut fissurer le pare-brise par choc thermique.',
    url: 'https://www.minneapolis.aaa.com/magazine/automotive/how-deice-your-car-windshield',
  },
  'alliance-ipa-deicer': {
    titre: 'DIY windshield de-icer: the rubbing alcohol recipe',
    editeur: 'Alliance Chemical',
    note: 'L’alcool isopropylique à 70 % a un point d’éclair en vase clos d’environ 18 °C : ses vapeurs peuvent s’enflammer à température ambiante ; étiqueter le flacon « inflammable ».',
    url: 'https://alliancechemical.com/blogs/articles/diy-windshield-de-icer-rubbing-alcohol-recipe',
  },
};

// Rendu de la bibliographie (uniquement les clés fournies, dans l'ordre d'apparition)
export function renderReferences(orderedKeys) {
  if (!orderedKeys || orderedKeys.length === 0) return '';
  const items = orderedKeys
    .map((key, i) => {
      const r = references[key];
      if (!r) return '';
      const link = r.url
        ? ` <a href="${r.url}" target="_blank" rel="noopener">${r.editeur}</a>`
        : ` ${r.editeur}`;
      return `<li id="ref-${key}"><strong>${r.titre}</strong> —${link}. ${r.note}</li>`;
    })
    .filter(Boolean)
    .join('\n');
  return `<div class="references">
<h2>Sources &amp; références</h2>
<ol>
${items}
</ol>
</div>`;
}
