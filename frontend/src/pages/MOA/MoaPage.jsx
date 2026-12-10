import Layout from "../../components/Template/Layout";
import "./MoaPage.css";
import { useState } from "react";
const blocsCompetences = [
  {
    id: "bloc-1",
    title: "Recueillir et analyser le besoin métier",
    gridCols: 3,
    columns: [
      {
        heading: "Acquérir et formaliser la connaissance métier",
        items: [
          "Acquérir la connaissance métier du client pour faire en sorte que les applications de son SI soient adaptées à son métier et le servent au mieux.",
          "Structurer et mettre en forme cette connaissance avec les outils adaptés pour que les équipes projet l'exploitent facilement.",
          "Identifier les acteurs et l'enchaînement de leurs actions pour définir précisément les processus métier.",
          "Vérifier auprès du client que le recueil est correct, pour disposer d'une connaissance validée.",
        ],
      },
      {
        heading: "Cadrer le besoin ou le projet",
        items: [
          "Affiner de façon itérative le besoin initial, pour définir un objectif atteignable, vérifiable, précis, inscrit dans le temps et apportant de la valeur à l'entreprise.",
          "Déterminer les parties prenantes du projet et leurs attentes pour ajuster l'objectif du projet et anticiper l'accompagnement au changement.",
          "Réaliser l'état des lieux autour du projet pour identifier les impacts de celui-ci sur son environnement, notamment les applications existantes, et tirer parti du travail déjà effectué sur le sujet.",
          "Estimer les enjeux et les risques du projet pour aider à décider de sa réalisation ou non.",
          "Identifier les grandes fonctionnalités pour délimiter le projet et aider à estimer la charge et le délai requis.",
          "Trouver et évaluer les solutions envisageables pour choisir la plus convenable.",
          "Synthétiser tous ces éléments dans une note de cadrage pour aider à décider de lancer ou pas le projet.",
        ],
      },
      {
        heading: "Recueillir et formaliser les besoins du client",
        items: [
          "Organiser et conduire des réunions et interviews avec des référents métier pour élaborer les spécifications.",
          "Animer une réunion d'affinage du besoin (en méthodes agiles) pour fixer l'objectif de la prochaine itération.",
          "Identifier les rôles des utilisateurs de l'application et leurs relations pour préciser les fonctionnalités offertes à chacun.",
          "Transcrire un besoin textuel en scénarios utilisateur pour couvrir les cas normal, alternatif et d'échec des fonctionnalités à développer.",
          "Organiser les cas d'utilisation en précisant leur contour et leurs relations pour définir des fonctionnalités facilement compréhensibles et validables.",
          "Identifier le bénéfice apporté par chaque cas d'utilisation pour les prioriser et centrer l'analyse sur la valeur à produire.",
          "Prioriser les fonctionnalités pour créer le maximum de valeur le plus tôt possible.",
          "Définir les tests fonctionnels des fonctionnalités pour préciser celles-ci et préparer la recette.",
          "Synthétiser le besoin dans un cahier des charges ou un appel d'offres pour établir le périmètre contractuel du projet à mener.",
        ],
      },
    ],
  },
  {
    id: "bloc-2",
    title: "Collaborer avec la maîtrise d'œuvre sur la conception d'applications et l'urbanisation du SI",
    gridCols: 3,
    columns: [
      {
        heading: "Contribuer à la conception d'applications du point de vue fonctionnel",
        items: [
          "Concevoir ou faire évoluer une base données répondant aux besoins fonctionnels, pour valider ou corriger les modèles de données produits par les développeurs.",
          "Spécifier les contraintes d'intégrité des données pour que les développeurs les implémentent dans la base de données ou dans la couche applicative de l'application.",
          "Interroger une base de données avec SQL, pour s'assurer que la base conçue couvre les besoins et pour répondre à des questions non couvertes par les applications actuelles du SI.",
          "Écrire des programmes simples à partir d'opérations de base et maîtriser les concepts de la programmation objet pour comprendre le travail et les productions des développeurs ainsi que les possibilités et limites des langages.",
          "Comprendre les composants logiciels produits par les développeurs pour représenter l'architecture des applications.",
          "Identifier pour chaque fonctionnalité les composants logiciels et la séquence de leurs interactions pour préciser les interfaces avec l'existant et avec les applications prévues dans le futur.",
          "Spécifier les contrats des composants logiciels, pour renforcer leur validité et guider leur réalisation.",
        ],
      },
      {
        heading: "Concevoir des interfaces utilisateurs ergonomiques en tenant compte de l'expérience utilisateur",
        items: [
          "Analyser l'activité des utilisateurs pour identifier leurs tâches, le contexte dans lequel ils les effectuent, les problèmes qu'ils rencontrent et l'utilité qu'ils attendent de l'application.",
          "Évaluer l'expérience utilisateur d'une application existante pour trouver comment l'améliorer.",
          "Évaluer la conformité d'une interface utilisateur aux principes de l'ergonomie et de l'accessibilité et aux standards du Web et des applications mobiles pour la corriger.",
          "Concevoir ou améliorer l'interface de l'application de façon itérative en tenant compte du feedback des utilisateurs et des principes d'ergonomie pour qu'elle leur procure la meilleure expérience possible.",
          "Établir et faire appliquer une charte graphique pour unifier et simplifier les interfaces utilisateur du parc applicatif.",
        ],
      },
      {
        heading: "Faire évoluer l'architecture fonctionnelle du système d'information",
        items: [
          "Modéliser un processus métier pour l'adapter aux évolutions de l'environnement et de la stratégie de l'entreprise.",
          "Obtenir auprès des développeurs et spécialistes de l'exploitation les éléments permettant de rétroconcevoir l'architecture d'applications existantes pour cartographier celles-ci.",
          "Cartographier le parc applicatif pour déterminer quels composants peuvent être impactés par l'évolution ou le développement d'une application et urbaniser le SI.",
          "Définir l'architecture cible d'une application avec les équipes techniques pour l'intégrer avec cohérence dans le parc applicatif.",
          "Modéliser les objets métier sous forme de ressources Web et spécifier précisément leurs services et les contrats de ceux-ci, pour factoriser les applications les mettant en œuvre, notamment les applications mobiles, distribuées ou de type SaaS, et renforcer la validité et la sécurité de celles-ci.",
          "Structurer des données métier sous forme arborescente pour les partager entre applications via des services Web.",
        ],
      },
    ],
  },
  {
    id: "bloc-3",
    title: "Recetter une application informatique",
    rows: [
      {
        gridCols: 3,
        columns: [
          {
            heading: "Élaborer la stratégie de test",
            items: [
              "Organiser et conduire des réunions et interviews pour affiner les spécifications auprès des référents métier.",
              "Définir les tests fonctionnels à partir des spécifications et des entretiens avec les référents métier pour préparer la recette.",
              "Identifier le périmètre des tests (parties du SI touchées par les changements apportés), pour couvrir les nouvelles fonctionnalités, les interfaces avec l'existant et les non régressions de celui-ci.",
              "Détailler sous forme arborescente les fonctionnalités à tester pour estimer finement leur criticité.",
              "Évaluer la criticité des fonctionnalités en fonction de la gravité de leur impact métier, de leur fréquence d'utilisation et de leur complexité, pour élaborer la stratégie de test.",
              "Définir les critères d'arrêt de test pour interrompre la recette dès que l'objectif est atteint.",
              "Élaborer et faire valider par le client une stratégie de test en tenant compte des priorités fonctionnelles, de la criticité des règles de gestion, des coûts et des délais pour couvrir au mieux le périmètre de validation.",
            ],
          },
          {
            heading: "Concevoir le plan de test",
            items: [
              "Définir les scénarios et cas de test en se basant sur les cas d'utilisation et les tests d'acceptation définis dans les spécifications pour couvrir l'ensemble des règles de gestion.",
              "Définir les prérequis et les résultats attendus de chaque cas de test pour spécifier complètement les actions et vérifications à effectuer.",
              "Intégrer les scénarios et cas dans l'arborescence des fonctionnalités pour constituer le plan de test.",
            ],
          },
          {
            heading: "Élaborer les jeux d'essais des tests",
            items: [
              "Définir les jeux de données couvrant les différents cas de test pour en disposer dans la campagne de test.",
              "Extraire et anonymiser les données de production pour avoir un jeu de données conforme à l'existant.",
              "Créer les données répondant au besoin du test en utilisant des outils adaptés pour en disposer lors du test.",
              "Demander au service compétent les données anonymisées pour garantir que l'équipe recette n'a pas accès à des données confidentielles.",
              "Paramétrer ou mettre à jour les données temporelles pour vérifier des règles temporelles lors de la passation des tests.",
              "Constituer des bases de test pour jouer et rejouer les tests.",
            ],
          },
        ],
      },
      {
        gridCols: 2,
        columns: [
          {
            heading: "Définir l'environnement de test",
            items: [
              "Référencer chaque élément (fonctionnalité, test fonctionnel, cas de test, scénarios, jeu de données) et les relier pour pouvoir les tracer tous.",
              "Mettre en place un outil de gestion de la recette ainsi que des anomalies rencontrées pour tracer et exploiter ces données.",
              "Définir l'environnement de recette et la version de l'application à recetter pour s'approcher le plus possible de la configuration de production.",
              "Écrire dans un outil d'automatisation des tests utilisateur les scénarios susceptibles de l'être pour automatiser les tests.",
            ],
          },
          {
            heading: "Effectuer la recette",
            items: [
              "Exécuter les tests en se servant des jeux d'essai pour évaluer le respect des règles de gestion définies dans les spécifications.",
              "Rapporter l'état d'avancement de la campagne de recette aux parties prenantes pour aider à piloter le projet.",
              "Suivre les fiches d'anomalies, depuis leur déclaration jusqu'à la validation de leur correction, pour assurer la prise en charge des anomalies.",
              "Rapporter les résultats dans un procès-verbal de recette pour valider ou pas le résultat du projet ou d'une de ses étapes.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bloc-4",
    title: "Conduire un projet informatique",
    gridCols: 2,
    columns: [
      {
        heading: "Piloter un projet informatique",
        items: [
          "Définir les jalons du projet et identifier avec les spécialistes métier et techniques concernés les tâches, leur charge et leur ordonnancement, pour planifier le projet et anticiper les besoins en ressources.",
          "Budgéter le projet de façon détaillée pour le justifier et aider à arbitrer les priorités.",
          "Prévoir et gérer le recours aux prestataires et équipes internes pour disposer au moment opportun des ressources nécessaires au projet.",
          "Suivre régulièrement l'état du projet (avancement, coût, délai et qualité), pour réagir en cas de dérive.",
          "Gérer les incidents et les risques de dérives sur les coûts, le délai, le contenu ou la qualité, pour limiter celles-ci.",
          "Constituer des tableaux de bord de pilotage pour en rendre compte régulièrement à la direction et aux instances de décision.",
          "Participer aux comités de pilotage, pour arbitrer les décisions et veiller à la cohérence du portefeuille de projets.",
        ],
      },
      {
        heading: "Coordonner le projet",
        items: [
          "Définir les lots et les responsabilités de chacun dans le projet, pour que son organisation soit claire et efficace.",
          "Veiller à ce que les tâches soient attribuées en fonction des compétences, disponibilités et contraintes d'ordonnancement pour faire avancer le projet avec cohérence et efficacité.",
          "Assurer la coordination entre les différentes équipes métier pour garantir la cohérence et la compatibilité des demandes.",
          "Collecter auprès de chaque intervenant les éléments à partager, en s'assurant d'avoir des réponses à jour et cohérentes, pour les partager dans l'équipe et préparer les réunions.",
          "Organiser et animer les différentes réunions (ateliers de conception, réunion d'avancement, rétrospective, arbitrage, ateliers de priorisation...) pour que la collaboration des acteurs du projet soit la plus productive possible.",
          "Rédiger le compte-rendu des réunions et les diffuser aux intervenants pour que chacun ait une synthèse à jour et traçable.",
          "Être le référent des interlocuteurs externes au projet pour assurer la cohérence des informations transmises et protéger l'équipe des perturbations externes.",
        ],
      },
      {
        heading: "Assurer la qualité et l'efficacité du projet avec les méthodes agiles",
        items: [
          "Organiser les itérations en produisant le résultat par incréments réguliers pour pouvoir ajuster le cap du projet avec souplesse et réactivité.",
          "Mettre en œuvre des organisations de travail collaboratives pour accroître la productivité et les compétences du groupe.",
          "Assurer le respect des normes internes et encourager les bonnes pratiques pour développer une culture commune de grande qualité.",
          "Entretenir la culture de la mesure et de l'amélioration continue pour capitaliser les bonnes pratiques de l'équipe et améliorer les pratiques problématiques.",
          "Maintenir à jour et gérer les versions des documents projet, pour assurer leur fiabilité et tracer leur historique.",
          "Centraliser dans un outil en ligne sécurisé la documentation du projet pour que chaque membre y ait accès en fonction de ses droits.",
          "Utiliser et faire utiliser un outil de suivi d'incidents en ligne pour pouvoir les gérer, tracer leur évolution, et obtenir des indicateurs automatiques.",
        ],
      },
      {
        heading: "Manager l'équipe et communiquer efficacement avec les parties prenantes",
        items: [
          "Adapter sa communication écrite et orale à ses interlocuteurs en prenant en compte leurs préoccupations et contraintes pour qu'elle soit efficace.",
          "Saisir la personnalité de ses interlocuteurs pour adapter ses échanges avec eux et établir sa légitimité vis à vis d'eux.",
          "Prévenir les situations difficiles voire conflictuelles pour maintenir la collaboration et la motivation de l'équipe.",
          "Utiliser les techniques de résolution de problèmes en groupe pour bénéficier de l'intelligence collective de l'équipe.",
          "Avoir une vision stratégique de l'environnement et user de diplomatie politique pour assurer le succès global du projet ou du portefeuille de projets et éviter les points d'étranglement.",
        ],
      },
    ],
  },
  {
    id: "bloc-5",
    title: "Accompagner la transformation numérique de l'entreprise",
    gridCols: 2,
    columns: [
      {
        heading: "Exploiter les données du SI pour aider au pilotage de l'entreprise (BI)",
        items: [
          "Diagnostiquer les problèmes métier de l'entreprise en établissant des cartes d'activité pour se fixer des objectifs mesurables de transformation de l'entreprise.",
          "Déterminer les capteurs d'information à mettre en place ou faire évoluer les capteurs existants pour alimenter le référentiel de données en rapport avec les objectifs de l'entreprise.",
          "Définir comment les managers doivent changer dans leur façon de superviser et de contrôler, et les accompagner dans ce changement, pour atteindre les objectifs de l'entreprise.",
          "Sélectionner et modéliser les données métier en rapport avec ces objectifs pour faciliter leur analyse et leur exploitation dans un entrepôt de données.",
          "Définir des tableaux de bords adaptés aux objectifs fixés et aux acteurs les utilisant, en synthétisant des indicateurs pertinents, pour aider ces acteurs dans leur pilotage.",
          "Automatiser la production de ces indicateurs et tableaux de bord avec des outils décisionnels pour aider au pilotage de l'entreprise, à la planification et à la prédiction.",
          "Automatiser la récupération des données de l'ensemble des sources du SI, grâce à des outils ETL (extract, transform and load), pour les réunir dans un entrepôt unique et normalisé.",
          "Comprendre le potentiel et les enjeux des mégadonnées, de la data science et de l'intelligence artificielle pour initier une veille sur ces domaines.",
        ],
      },
      {
        heading: "Prendre en compte la sécurité informatique dans le SI",
        items: [
          "Éviter les manipulations dangereuses, notamment sur Internet, pour sécuriser sa pratique quotidienne.",
          "Intégrer dans les spécifications et la recette la protection contre les failles de sécurité pour renforcer celle-ci.",
          "Travailler avec des experts en sécurité et argumenter pour effectuer les bons choix en matière technique et de politique de sécurité.",
          "Rédiger des politiques de sécurité et chartes utilisateurs pour diffuser les bonnes pratiques.",
          "Sensibiliser les utilisateurs à la sécurité des SI pour améliorer celle-ci dans l'entreprise.",
          "Produire des indicateurs et tableaux de bord sur la sécurité, et les présenter aux décideurs.",
        ],
      },
      {
        heading: "Prendre en compte la transition écologique et la responsabilité sociale et environnementale des entreprises",
        items: [
          "Mesurer l'impact des pratiques numériques de tous les jours et des architectures applicatives sur l'environnement (réchauffement climatique, pollution, dégradation) pour restreindre le plus possible celui-ci.",
          "Inciter les équipes et les décideurs à développer des applications et architectures réduisant le plus possible leur consommation en ressources, à fonctionnalités égales, pour restreindre leur impact environnemental.",
          "Promouvoir les pratiques et les applications responsables pour réduire l'impact environnemental et social du numérique et avoir un effet bénéfique sur ces deux aspects.",
          "Intégrer dans le cadrage des projets leur impact social et environnemental pour qu'ils soient responsables de ces deux points de vue.",
          "Faire une veille sur l'innovation frugale et l'économie circulaire pour en tirer parti dans le domaine de son entreprise.",
        ],
      },
      {
        heading: "Accompagner le changement pour que celui-ci soit un succès",
        items: [
          "Estimer l'impact des changements à venir sur les pratiques et l'organisation pour évaluer les enjeux et les risques associés.",
          "Identifier les freins au changement et les opportunités qu'il ouvre afin de définir les leviers pertinents pour accompagner le changement.",
          "Mobiliser les acteurs en tenant compte de leurs intérêts et de leurs réactions pour qu'ils adhèrent au changement.",
          "Définir un plan d'action pour que le changement soit le plus sûr, le plus réussi et le plus acceptable possible.",
          "Évaluer les résultats attendus et les risques pour mettre en place un suivi de projet.",
          "Élaborer les plans et supports de communication et de formation pour faciliter l'adaptation des acteurs au changement.",
        ],
      },
    ],
  },

];

export default function FormationMoa() {
  // Gestion multi-ouverture pour les blocs de compétences (bloc 1 ouvert par défaut)
  const [openBlocs, setOpenBlocs] = useState({ "bloc-1": true });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const toggleBloc = (id) => {
    setOpenBlocs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allExpanded = blocsCompetences.every((b) => openBlocs[b.id]);

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenBlocs({});
    } else {
      const next = {};
      blocsCompetences.forEach((b) => {
        next[b.id] = true;
      });
      setOpenBlocs(next);
    }
  };

  const handleOpenModal = (e) => {
    e.preventDefault();
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <Layout title={"FORMATION MOA EN SI"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 text-gray-800">
        
        {/* EN-TÊTE DE FORMATION + BADGE PDF RNCP */}
        <div className="relative bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 mb-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#1a56db] border border-blue-200/70">
                750 heures sur une année
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#1a73b8] border border-blue-200/70">
                Financée Région Île-de-France & CPF
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
              Spécialiste en maîtrise d'ouvrage des SI
            </h1>
            <p className="mt-2 text-base sm:text-lg text-gray-700 leading-relaxed">
              <a
                href="#rncp-niveau-7"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("blocs-competences")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#1a56db] hover:text-[#1a73b8] underline decoration-blue-300 underline-offset-4 font-semibold transition-colors"
              >
                Titre RNCP de niveau 7 (bac+5)
              </a>{" "}
              financée par la région ile de France et éligible CPF
            </p>
          </div>

          {/* Carte PDF RNCP Niveau 7 */}
          <a
            href="#pdf-rncp-7"
            onClick={handleOpenModal}
            title="Télécharger la fiche RNCP Niveau 7 (PDF)"
            className="shrink-0 group flex items-center gap-3.5 bg-[#f4f5f7] hover:bg-blue-50/80 border border-gray-200 hover:border-blue-300 rounded-xl px-4 py-3 text-[#1a56db] transition-all duration-200 hover:-translate-y-0.5 shadow-2xs"
          >
            <div className="relative flex items-center justify-center w-11 h-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-11 h-11 text-[#2563eb] group-hover:text-[#1d4ed8] transition-colors"
              >
                <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z" />
                <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
              </svg>
              <span className="absolute bottom-2 text-[9px] font-extrabold tracking-tight text-white">
                PDF
              </span>
            </div>
            <div className="text-left">
              <span className="block text-xs font-bold text-gray-900 group-hover:text-[#1a56db] transition-colors">
                RNCP Niveau 7
              </span>
              <span className="block text-[11px] text-gray-500">
                Fiche programme
              </span>
            </div>
          </a>
        </div>

        {/* ENCART PROCHAINE SESSION */}
        <div className="bg-[#f3f4f6] border border-gray-200 border-l-4 border-l-[#7e22ce] rounded-2xl p-6 sm:p-7 mb-10 shadow-xs transition-all duration-200 hover:shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100/80 text-[#7e22ce] text-xs font-semibold mb-2.5">
              <span className="size-2 rounded-full bg-[#7e22ce] animate-pulse" />
              Inscriptions ouvertes
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#7e22ce] mb-2">
              Prochaine session : le 26 octobre 2026. Contactez-nous dès à présent.
            </h2>
            <div className="text-sm text-gray-800 space-y-0.5 leading-relaxed">
              <p className="font-bold">Le recrutement pour les sessions de 2026 est ouvert,</p>
              <p className="font-bold">prochaine session le 26 octobre 2026 !</p>
              <p className="font-bold">n'hésitez pas à candidater dès à présent !</p>
              <p className="text-gray-600 pt-1">
                Nous sommes disponibles pour répondre à vos différentes questions.
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleOpenModal}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-[#881337] hover:bg-[#9f1239] active:scale-95 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200"
            >
              Postuler
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="size-4"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>

        {/* SECTION 2 COLONNES : ACTIVITÉS & ÉVALUATION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 items-stretch">
          
          {/* Colonne Gauche : Activités */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="size-9 rounded-xl bg-blue-50 text-[#1a73b8] flex items-center justify-center font-bold text-sm">
                  01
                </span>
                <h2 className="text-xl font-bold text-gray-900">Activités</h2>
              </div>
              <p className="text-sm font-medium text-[#1a56db] mb-5">
                La certification couvre 5 activités :
              </p>

              <ol className="space-y-3 text-sm text-gray-800">
                {[
                  "Analyser des besoins du client dans le cadre d'un projet relatif à son système d'information (projet SI)",
                  "Manager un projet SI (Système d'information)",
                  "Préparer et réaliser la recette d'une application informatique",
                  "Collaborer avec",
                  "Intégrer du projet SI dans la transformation numérique de l'entreprise",
                ].map((activite, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#f4f5f7] border border-gray-200/60"
                  >
                    <span className="shrink-0 size-6 rounded-full bg-[#1a73b8] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{activite}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <a
                href="#blocs-competences"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("blocs-competences")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a56db] hover:text-[#1a73b8] hover:underline"
              >
                Ces activités sont détaillées en compétences ci-dessous.
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* Colonne Droite : Évaluation */}
          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="size-9 rounded-xl bg-blue-50 text-[#1a73b8] flex items-center justify-center font-bold text-sm">
                  02
                </span>
                <h2 className="text-xl font-bold text-gray-900">Évaluation</h2>
              </div>
              <p className="text-sm font-medium text-[#1a56db] mb-4">
                Le jury évalue l'ensemble des compétences via :
              </p>

              <p className="text-xs uppercase tracking-wider font-bold text-[#1a56db] mb-3">
                Modalités d'évaluation :
              </p>

              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                  <p className="font-semibold text-[#1a56db]">
                    Évaluation 1 du bloc 1 type d'évaluation :
                  </p>
                  <p className="text-[#1a56db] mt-1 leading-relaxed">
                    Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont, portant sur une demande par un client d'une évolution fonctionnelle de son système d'information.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                  <p className="font-semibold text-[#1a56db]">
                    Évaluation 1 du bloc 2 type d'évaluation :
                  </p>
                  <p className="text-[#1a56db] mt-1 leading-relaxed">
                    Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                  <p className="font-semibold text-[#1a56db]">
                    Évaluation 1 du bloc 3 type d'évaluation :
                  </p>
                  <p className="text-[#1a56db] mt-1 leading-relaxed">
                    Soutenance orale avec remise d'un rapport écrit sur un projet de recette réalisé en amont.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                  <p className="font-semibold text-[#1a56db]">
                    Évaluation 1 du bloc 4 type d'évaluation :
                  </p>
                  <p className="text-[#1a56db] mt-1 leading-relaxed">
                    Soutenance orale avec remise d'un rapport écrit sur un projet SI réalisé en amont, portant sur une demande par un client d'une évolution fonctionnelle de son système d'information.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100">
                  <p className="font-semibold text-[#1a56db]">
                    Evaluation 1 du bloc 5 type d'évaluation :
                  </p>
                  <p className="text-[#1a56db] mt-1 leading-relaxed">
                    Soutenance orale avec remise d'un rapport écrit sur une étude réalisée en amont, portant sur une problématique relative au SI, en lien avec la stratégie de l'entreprise
                  </p>
                </div>
              </div>
            </div>

            <ol className="list-decimal list-outside ml-5 mt-5 pt-4 border-t border-gray-100 text-xs text-gray-600">
              <li>Les évaluations en cours de formation (pour les candidats hors VAE).</li>
            </ol>
          </div>
        </div>

        {/* SECTION 3 COLONNES SYMÉTRIQUES : POSITIONNEMENT / OBJECTIF / PUBLIC */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 items-stretch">
          
          {/* Carte 1 : Positionnement */}
          <div className="flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="bg-[#1a73b8] text-white text-center py-3 px-4 font-semibold text-base tracking-wide">
              Positionnement
            </div>
            <div className="p-6 text-sm text-[#1a56db] space-y-4 leading-relaxed flex-1">
              <p>
                L'informatique d'entreprise est si complexe et technique que les décideurs délèguent à des spécialistes, les{" "}
                <strong className="font-semibold">maîtres d'ouvrage</strong> (MOA), le soin de{" "}
                <em className="italic">communiquer</em> avec les informaticiens, et de{" "}
                <em className="italic">mener les projets</em> avec les méthodes adaptées, notamment les{" "}
                <em className="italic">méthodes agiles</em>.Les MOA prennent en compte l'
                <em className="italic">expérience utilisateur</em> et{" "}
                <em className="italic">conduisent le changement</em> éventuel qui peut impacter les utilisateurs.
              </p>
              <p>
                Enfin, ils visent à ce que le système d'information (SI){" "}
                <em className="italic">crée richesse et emploi</em>, en bouleversant les habitudes, comme le font les géants du Web et les entreprises et organisations innovantes.
              </p>
            </div>
          </div>

          {/* Carte 2 : Objectif */}
          <div className="flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="bg-[#1a73b8] text-white text-center py-3 px-4 font-semibold text-base tracking-wide">
              Objectif
            </div>
            <div className="p-6 text-sm space-y-3 leading-relaxed flex-1">
              <p className="text-[#1a56db]">
                Savoir accompagner ou piloter des projets SI en veillant à la valeur qu'ils apportent.A l'issue de la formation, les stagiaires :
              </p>
              <ul className="space-y-2.5 text-gray-800">
                <li className="flex items-start gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#1a73b8] mt-2 shrink-0" />
                  <span>
                    seront opérationnels en <strong className="font-semibold">pilotage</strong> de projets, notamment en{" "}
                    <strong className="font-semibold">mode agile</strong>, en{" "}
                    <strong className="font-semibold">conception fonctionnelle</strong> et{" "}
                    <strong className="font-semibold">test/validation</strong> ;
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#1a73b8] mt-2 shrink-0" />
                  <span>
                    sauront <strong className="font-semibold">s'adapter</strong> aux domaines fonctionnels, à leurs interlocuteurs et aux technologies ;
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="size-1.5 rounded-full bg-[#1a73b8] mt-2 shrink-0" />
                  <span>
                    seront entraînés à la <strong className="font-semibold">conduite du changement</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Carte 3 : Public */}
          <div className="flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="bg-[#1a73b8] text-white text-center py-3 px-4 font-semibold text-base tracking-wide">
              Public
            </div>
            <div className="p-6 text-sm text-[#1a56db] leading-relaxed flex-1">
              <p>
                Public en reconversion à haut potentiel
                <br />
                (bac+4/5 ou informaticiens souhaitant se tourner vers la maîtrise d'ouvrage).Prérequis : rigueur, curiosité, facilité d'adaptation, bonne communication et sens de la gestion.
              </p>
            </div>
          </div>
        </div>
{/* ACCORDÉON INTERACTIF DES 5 BLOCS DE COMPÉTENCES */}
        <div id="blocs-competences" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">
              Détail des blocs de compétences
            </h2>
            <button
              type="button"
              onClick={handleToggleAll}
              className="self-start sm:self-auto cursor-pointer px-3.5 py-1.5 rounded-xl bg-white border border-gray-200 hover:border-blue-300 text-xs font-semibold text-[#1a56db] hover:bg-blue-50/60 transition-colors shadow-2xs"
            >
              {allExpanded ? "Tout réduire" : "Tout développer"}
            </button>
          </div>

          <div className="border border-gray-200 rounded-2xl overflow-hidden bg-[#f4f5f7] shadow-xs">
            {blocsCompetences.map((bloc, index) => {
              const isOpen = !!openBlocs[bloc.id];
              const isEven = index % 2 === 1;

              return (
                <div
                  key={bloc.id}
                  className={`${index !== 0 ? "border-t border-gray-200" : ""}`}
                >
                  {/* Barre d'en-tête de l'accordéon */}
                  <button
                    type="button"
                    onClick={() => toggleBloc(bloc.id)}
                    aria-expanded={isOpen}
                    className={`w-full cursor-pointer flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                      isOpen
                        ? "bg-white"
                        : isEven
                        ? "bg-[#e5e7eb]/70 hover:bg-gray-200/80"
                        : "bg-[#f4f5f7] hover:bg-gray-200/60"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="shrink-0 size-6 rounded-lg bg-blue-50 text-[#1a56db] font-bold text-sm flex items-center justify-center select-none">
                        {isOpen ? "−" : "+"}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#1a56db]">
                        {bloc.title}
                      </span>
                    </div>

                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      className={`size-4 shrink-0 text-[#1a56db] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>

                  {/* Contenu dépliable fluide */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-6 bg-[#f4f5f7] border-t border-gray-100 space-y-6">
                        {(bloc.rows || [{ gridCols: bloc.gridCols, columns: bloc.columns }]).map(
                          (row, rowIdx) => (
                            <div
                              key={rowIdx}
                              className={`grid grid-cols-1 ${
                                row.gridCols === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"
                              } gap-6`}
                            >
                              {row.columns.map((col) => (
                                <div
                                  key={col.heading}
                                  className="bg-white rounded-xl p-5 border border-gray-200/80 shadow-2xs"
                                >
                                  <h3 className="text-base font-bold text-gray-900 mb-3 pb-2.5 border-b border-gray-100">
                                    {col.heading}
                                  </h3>
                                  <ol className="list-decimal list-outside ml-4 space-y-2 text-xs sm:text-sm text-gray-700 leading-relaxed">
                                    {col.items.map((item, idx) => (
                                      <li key={idx} className="pl-1">
                                        {item}
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              ))}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
</div>
      {/* MODALE DE CANDIDATURE / TÉLÉCHARGEMENT FICHE RNCP */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 cursor-pointer"
              aria-label="Fermer"
            >
              ✕
            </button>

            {isSubmitted ? (
              <div className="text-center py-6 space-y-3">
                <div className="mx-auto size-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xl font-bold">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-gray-900">Candidature transmise !</h3>
                <p className="text-sm text-gray-600">
                  Merci pour votre intérêt pour la formation{" "}
                  <span className="font-semibold text-[#1a56db]">
                    Spécialiste en maîtrise d'ouvrage des SI (Session du 26 octobre 2026)
                  </span>
                  . Notre équipe pédagogique vous recontactera très prochainement.
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="mt-4 px-5 py-2 bg-[#1a73b8] text-white rounded-xl text-sm font-medium cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <>
                <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md bg-blue-50 text-[#1a56db] mb-2">
                  Session du 26 octobre 2026 • RNCP Niveau 7
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  Candidater à la formation MOA en SI
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Complétez ce formulaire pour déposer votre candidature ou recevoir la fiche programme complète.
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Nom & Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Sarah Dupont"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@email.com"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="06 00 00 00 00"
                      className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Financement envisagé
                    </label>
                    <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-[#1a73b8] focus:outline-none">
                      <option>Région Île-de-France / France Travail</option>
                      <option>CPF (Compte Personnel de Formation)</option>
                      <option>Alternance / Contrat de professionnalisation</option>
                      <option>Autre / À définir avec un conseiller</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#881337] hover:bg-[#9f1239] text-white font-semibold text-sm cursor-pointer transition-colors"
                  >
                    Envoyer ma candidature
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}