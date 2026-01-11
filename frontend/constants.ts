import { NavItem, Testimonial, Plan } from "./types";

export const APP_NAME = "Hélia";

export const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", path: "/" },
  { label: "Nos Offres", path: "/pricing" },
  { label: "À propos", path: "/about" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Marie-Thérèse, 78 ans",
    role: "Utilisatrice Senior",
    content:
      "Grâce à Hélia, je reçois des nouvelles de mes petits-enfants chaque jour sur ma tablette simplifiée. C'est un rayon de soleil.",
    avatar: "https://picsum.photos/id/338/150/150",
  },
  {
    id: 2,
    name: "Famille Dubois",
    role: "Abonnés depuis 2 ans",
    content:
      "L'interface est si intuitive que même mon père, réticent à la technologie, l'a adoptée en une semaine. Le lien n'a jamais été aussi fort.",
    avatar: "https://picsum.photos/id/1011/150/150",
  },
  {
    id: 3,
    name: "EHPAD Les Tilleuls",
    role: "Partenaire Institutionnel",
    content:
      "Une solution clé en main pour nos résidents. La gestion administrative automatisée nous fait gagner un temps précieux.",
    avatar: "https://picsum.photos/id/1059/150/150",
  },
];

export const MOCK_PLANS: Plan[] = [
  {
    id: "plan_basic",
    name: "Essentiel",
    priceCents: 999, // 9.99€
    interval: "month",
    features: ["1 Compte Senior", "Partage illimité", "Support email"],
  },
  {
    id: "plan_family",
    name: "Famille",
    priceCents: 1999, // 19.99€
    interval: "month",
    features: [
      "3 Comptes Seniors",
      "Partage vidéo HD",
      "Support prioritaire 7/7",
    ],
  },
];

export interface Feature {
  icon: React.ComponentType<{ className?: string }>; // Add this
  title: string;
  description: string;
  video: string;
}