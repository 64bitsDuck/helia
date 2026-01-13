import { NavItem, Testimonial, Plan } from './types';

export const APP_NAME = "Hélia";
export const API_BASE_URL = import.meta.env.VITE_API_URL;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', path: '/' },
  { label: 'Nos Offres', path: '/pricing' },
  { label: 'À propos', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Marie-Thérèse, 78 ans",
    role: "Utilisatrice Senior",
    content: "Grâce à Hélia, je reçois des nouvelles de mes petits-enfants chaque jour sur ma tablette simplifiée. C'est un rayon de soleil.",
    avatar: "https://picsum.photos/id/338/150/150"
  },
  {
    id: 2,
    name: "Famille Dubois",
    role: "Abonnés depuis 2 ans",
    content: "L'interface est si intuitive que même mon père, réticent à la technologie, l'a adoptée en une semaine. Le lien n'a jamais été aussi fort.",
    avatar: "https://picsum.photos/id/1011/150/150"
  },
  {
    id: 3,
    name: "EHPAD Les Tilleuls",
    role: "Partenaire Institutionnel",
    content: "Une solution clé en main pour nos résidents. La gestion administrative automatisée nous fait gagner un temps précieux.",
    avatar: "https://picsum.photos/id/1059/150/150"
  }
];

export const MOCK_PLANS: Plan[] = [
  {
    id: 'plan_freemium',
    name: 'Freemium',
    priceCents: 0, // 0€ / mois
    interval: 'month',
    features: [
      'Toutes les fonctionnalités du forfait Familial',
      'Durée limitée : 4 semaines'
    ]
  },
  {
    id: 'plan_famille',
    name: 'Offre Familiale',
    priceCents: 8.99, // 8€ / mois
    interval: 'month',
    features: [
      'Accès complet à l’IA HELIA',
      'Scanning d’écran en temps réel',
      'Personnalisation des préférences',
      'Support illimité',
      'Offre freemium incluse'
    ]
  },
  {
    id: 'plan_ehpad',
    name: 'Offre Professionnelle',
    priceCents: 4.49, // 4,49€ / résident / mois
    interval: 'month',
    features: [
      'Prix indiqué pour 1 résident – tarif dégressif selon le nombre de résidents',
      'Tableau de bord administrateur',
      'Formation du personnel',
      'Assistance technique prioritaire',
      'Solution clé en main',
    ]
  },
  {
    id: 'plan_collectivites',
    name: 'Offre Institutionnelle',
    priceCents: 2000, // à partir de 2 000€ / an
    interval: 'year',
    features: [
      'Licence annuelle (2 000€ à 10 000€)',
      'Intégration sur sites municipaux',
      'Widgets personnalisés',
      'API dédiée',
      'Accompagnement sur-mesure'
    ]
  }
];