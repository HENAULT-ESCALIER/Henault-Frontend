export type FaqEntry = {
  question: string;
  answer: string;
};

/**
 * Questions fréquentes affichées sur /faq et publiées en données structurées
 * FAQPage. Garder les réponses factuelles : elles sont aussi lues par les
 * moteurs de recherche et les assistants IA.
 */
export const faqEntries: FaqEntry[] = [
  {
    question: "Combien coûte un escalier sur mesure ?",
    answer:
      "Le prix dépend de la forme de l’escalier (droit, quart tournant, limon central…), des matériaux (bois, métal, verre), des dimensions, des finitions et des contraintes de pose. Chaque projet étant unique, nous établissons un devis gratuit et détaillé après étude de votre volume et de vos besoins.",
  },
  {
    question: "Le devis et l’étude sont-ils gratuits ?",
    answer:
      "Oui. La prise de contact, l’étude de votre projet et le devis sont gratuits et sans engagement. Nous nous déplaçons à domicile dans nos zones d’intervention pour prendre les mesures nécessaires.",
  },
  {
    question: "Quel est le délai de fabrication et de pose ?",
    answer:
      "Le délai varie selon la complexité de l’escalier et le planning de l’atelier. Il comprend l’étude, la fabrication à Binas puis la pose par nos équipes. Un calendrier précis est communiqué dans le devis.",
  },
  {
    question: "Quels types d’escaliers fabriquez-vous ?",
    answer:
      "Nous fabriquons huit familles d’escaliers : encloisonné (droit), quart tournant, limon central, deux quarts tournant, garde-corps métal, métal et bois, garde-corps vitré, ainsi que la rénovation d’escalier existant.",
  },
  {
    question: "Dans quels secteurs intervenez-vous ?",
    answer:
      "Depuis notre atelier de Binas, nous intervenons en Loir-et-Cher (41), Loiret (45), Indre-et-Loire (37), Eure-et-Loir (28) et Yvelines (78) : Blois, Romorantin-Lanthenay, Vendôme, Orléans, Beaugency, Tours, Chartres, Châteaudun, Dreux et Versailles.",
  },
  {
    question: "Fabriquez-vous vos escaliers en France ?",
    answer:
      "Oui. Tous nos escaliers sont conçus et fabriqués dans notre atelier de Binas, en Loir-et-Cher. Nous maîtrisons la conception, l’usinage, l’assemblage et la finition.",
  },
  {
    question: "La pose est-elle réalisée par vos propres équipes ?",
    answer:
      "Oui. La livraison et la pose sont assurées exclusivement par nos compagnons menuisiers salariés, sans sous-traitance. Vous gardez le même interlocuteur tout au long du projet.",
  },
  {
    question: "Quels matériaux et essences de bois proposez-vous ?",
    answer:
      "Nous travaillons principalement le chêne, le hêtre et l’hévéa, associés au métal et au verre. Les teintes, vernis et peintures sont choisies avec vous lors de l’étude.",
  },
  {
    question: "Rénovez-vous les escaliers existants ?",
    answer:
      "Oui. Nous étudions l’état de la structure et proposons l’habillage des marches, le remplacement d’éléments, la mise à jour du garde-corps ou une reprise des finitions, dans le respect de l’ouvrage en place.",
  },
  {
    question: "Proposez-vous des aménagements sous escalier ?",
    answer:
      "Oui. Nous fabriquons des rangements, placards, bibliothèques et claustras sur mesure, ainsi que des verrières d’atelier en bois pour valoriser l’espace sous l’escalier.",
  },
  {
    question: "Quelles garanties offrez-vous ?",
    answer:
      "Nos fabrications sont couvertes par la garantie décennale et notre responsabilité civile professionnelle. Les escaliers sont conçus dans le respect des normes de sécurité et de confort de passage.",
  },
  {
    question: "Comment obtenir un devis ou prendre rendez-vous ?",
    answer:
      "Remplissez le formulaire de contact ou de simulation de devis, appelez le 02 54 82 44 89, ou passez à l’atelier au 9 bis rue du Bout de la ville, 41240 Binas, du lundi au vendredi de 9h00 à 12h30 et de 13h30 à 18h00.",
  },
];
