import { defaultShareImage, facebookUrl, instagramUrl, siteName, siteUrl } from "./site-config";

import logoColor from "@/assets/brand/brand-logo-color.png";
import logoWhite from "@/assets/brand/brand-logo-white.png";
import logoBlue from "@/assets/brand/brand-logo-blue.png";
import logoSvg from "@/assets/brand/brand-logo.svg";
import pictoColor from "@/assets/brand/brand-picto-color.png";

// Real staircase photos from Hénault's atelier and completed client jobs
import hero1 from "@/assets/photos/stairs/hero-escalier.jpg";
import hero2 from "@/assets/photos/stairs/hero-escalier-2.jpg";
import stairDroit from "@/assets/photos/stairs/droit.jpg";
import stairQuart from "@/assets/photos/stairs/quart-tournant.jpg";
import stairDeuxQuart from "@/assets/photos/stairs/deux-quart-tournant.jpg";
import stairHelicoidal from "@/assets/photos/stairs/helicoidal-limon.jpg";
import stairLimonNoir from "@/assets/photos/stairs/limon-central-noir.jpg";

import stairBois from "@/assets/photos/stairs/bois-massif.jpg";
import stairMetal from "@/assets/photos/stairs/metal-bois.jpg";
import stairVerre from "@/assets/photos/stairs/verre.jpg";
import stairRenovation from "@/assets/photos/stairs/renovation.jpg";
import stairGrandeMarche from "@/assets/photos/stairs/grande-marche.jpg";
import stairDescente from "@/assets/photos/stairs/descente.jpg";
import stairBalustre from "@/assets/photos/stairs/balustre-metal.jpg";

// Real atelier photos
import atelierChene from "@/assets/photos/atelier/chene-brut.jpg";
import atelierDecoupe from "@/assets/photos/atelier/decoupe.jpg";
import atelierEnmarchement from "@/assets/photos/atelier/enmarchement.jpg";
import atelierFabrication from "@/assets/photos/atelier/fabrication.jpg";
import atelierAssemblage from "@/assets/photos/atelier/assemblage.jpg";
import atelierMarche from "@/assets/photos/atelier/marche.jpg";

// Photos of a custom oak staircase being made in the workshop
import atelierStaircase1 from "@/ateliers/esclaier chene marche arrondie.jpeg";
import atelierStaircase2 from "@/ateliers/esclaier avec rambarde metal.jpeg";
import atelierStaircase3 from "@/ateliers/escalier monté dans l'atelier.jpeg";
import atelierStaircase4 from "@/ateliers/escalier en cours de fabrication.jpeg";
import atelierStaircase5 from "@/ateliers/escalier chene avant pose.jpeg";
import atelierStaircase6 from "@/ateliers/escalier bois.jpeg";
import atelierStaircase7 from "@/ateliers/escalier avec contremarche.jpeg";

// Team photos
import equipe1 from "@/assets/Notresequipes/avatar-equipe.png";
import equipe2 from "@/assets/Notresequipes/avatar-equipe2.png";
import equipe3 from "@/assets/Notresequipes/avatar-equipe3.png";
import equipe4 from "@/assets/Notresequipes/avatar-equipe4.png";

// Real custom furniture and verrières photos
import mobilierSousEscalier from "@/assets/photos/mobilier/sous-escalier.jpg";
import mobilierBibliotheque from "@/assets/photos/mobilier/bibliotheque.jpg";
import mobilierClaustra from "@/assets/photos/mobilier/claustra.jpg";
import verriereBois from "@/assets/photos/verriere/verriere-bois.jpg";
import verriereBlanche from "@/assets/photos/verriere/verriere-blanche.jpg";

// Client requested photos from Google Drive
import heroSlide1 from "@/assets/photos/client/hero-slide-1.jpg";
import heroSlide2 from "@/assets/photos/client/hero-slide-2.jpg";
import block2ReplacementPhoto from "@/assets/photos/client/hero-slide-2.png";
import block1BoisContremarche from "@/assets/photos/client/block1-bois-contremarche.jpg";
import block2FabricationContremarche from "@/assets/photos/client/block2-fabrication-contremarche.jpg";
import block3SansContremarche from "@/assets/photos/client/block3-sans-contremarche.jpg";
import block4Escalier2 from "@/assets/photos/client/block4-escalier-2.jpg";

const block2PreviousOnline =
  "https://cdn.builder.io/api/v1/image/assets%2F74c1fb9f8a23400ab85b65d12d18d382%2F9945c6bbf4284827a8464493a522f89b?format=webp&width=800&height=1200";

// Legacy assets fallback
import legacyHero from "@/assets/hero-home-banner.jpg";
import legacyTradition from "@/assets/escalier-tradition-henault-et-cie.jpg";
import stairEnclosedCardPhoto from "@/assets/typeEscalier/escalierDroit/WhatsApp Image 2026-12-02 at 20.09.01.jpeg";
import verriereAtelierPhoto from "@/assets/Site/verriere/verriere blanche.jpeg";

const typeEscalierImages = import.meta.glob("@/assets/typeEscalier/**/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

export function getStairTypePhotos(folders: string[]) {
  return Object.entries(typeEscalierImages)
    .filter(([path]) => {
      const relativePath = path.split("/typeEscalier/")[1] ?? "";
      const folder = relativePath.includes("/") ? (relativePath.split("/")[0] ?? "") : "";
      return folders.includes(folder);
    })
    .sort(([pathA], [pathB]) => pathA.localeCompare(pathB, "fr"))
    .map(([, image]) => image);
}

const stairEnclosedPhoto = stairEnclosedCardPhoto;

export const assets = {
  logo: logoColor,
  whiteLogo: logoWhite,
  blueLogo: logoBlue,
  logoSvg,
  picto: pictoColor,
  client: {
    heroSlide1,
    heroSlide2,
    block2ReplacementPhoto,
    block2PreviousOnline,
    block1: block1BoisContremarche,
    block2: block2FabricationContremarche,
    block3: block3SansContremarche,
    block4: block4Escalier2,
  },
  hero: hero1,
  heroSecondary: hero2,
  tradition: stairDeuxQuart,
  metal: stairMetal,
  about: atelierFabrication,
  quality: stairBois,
  stairs: {
    hero1,
    hero2,
    droit: stairDroit,
    quartTournant: stairQuart,
    deuxQuartTournant: stairDeuxQuart,
    helicoidal: stairHelicoidal,
    limonNoir: stairLimonNoir,

    bois: stairBois,
    metal: stairMetal,
    verre: stairVerre,
    renovation: stairRenovation,
    grandeMarche: stairGrandeMarche,
    descente: stairDescente,
    balustre: stairBalustre,
  },
  atelier: {
    chene: atelierChene,
    decoupe: atelierDecoupe,
    enmarchement: atelierEnmarchement,
    fabrication: atelierFabrication,
    assemblage: atelierAssemblage,
    marche: atelierMarche,
    staircasePhotos: [
      atelierStaircase1,
      atelierStaircase2,
      atelierStaircase3,
      atelierStaircase4,
      atelierStaircase5,
      atelierStaircase6,
      atelierStaircase7,
    ],
  },
  stairCards: {
    droit: stairEnclosedPhoto,
    quartTournant:
      "https://cdn.builder.io/api/v1/image/assets%2Ff7b1a2299aed471aac89d3d912c3a107%2Facb7e17201164a0c953d988e66c135cb?format=webp&width=800&height=1200",
    gardeCorpsMetal:
      "https://cdn.builder.io/api/v1/image/assets%2Ff7b1a2299aed471aac89d3d912c3a107%2Fba1bd8c512e1442b9f79e4ce88cff209?format=webp&width=800&height=1200",
  },
  team: {
    christian: equipe1,
    david: equipe2,
    cyprien: equipe3,
    nathan: equipe4,
  },
  complementary: {
    sousEscalier: mobilierSousEscalier,
    bibliotheque: mobilierBibliotheque,
    claustra: mobilierClaustra,
    verriereAtelier: verriereAtelierPhoto,
    verriereBois,
    verriereBlanche,
  },
  gallery: [
    stairDroit,
    stairQuart,
    stairHelicoidal,
    stairBois,
    stairMetal,
    stairVerre,
    stairRenovation,
    stairGrandeMarche,
    stairDeuxQuart,
    stairLimonNoir,
    stairDescente,
    atelierFabrication,
    atelierDecoupe,
    mobilierSousEscalier,
    mobilierBibliotheque,
    verriereBois,
    verriereBlanche,
    legacyHero,
    legacyTradition,
  ],
};

export { defaultShareImage, facebookUrl, instagramUrl, siteName, siteUrl } from "./site-config";

export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteUrl}/#business`,
  name: siteName,
  legalName: "SARL ETS HENAULT ET CIE",
  taxID: "34025843300036",
  description:
    "Fabricant d'escaliers sur mesure en bois, métal et verre à Binas depuis 1931. Conception en atelier et pose organisée selon chaque projet.",
  url: `${siteUrl}/`,
  logo: new URL(assets.logo, siteUrl).href,
  image: defaultShareImage,
  hasMap: "https://www.google.com/maps/search/?api=1&query=9+bis+rue+du+Bout+de+la+ville+41240+Binas",
  telephone: "+33254824489",
  email: "secretariat.henaultescalier@gmail.com",
  priceRange: "€€",
  foundingDate: "1931",
  slogan: "Fabricant d’escaliers sur mesure depuis 1931",
  knowsAbout: [
    "Escalier sur mesure",
    "Escalier en bois massif",
    "Escalier métal et bois",
    "Escalier avec garde-corps en verre",
    "Rénovation d’escalier",
    "Aménagement sous escalier",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Escaliers sur mesure",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier encloisonné",
          url: `${siteUrl}/escaliers/droit`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier quart tournant",
          url: `${siteUrl}/escaliers/quart-tournant`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier à limon central",
          url: `${siteUrl}/escaliers/limon-central`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier deux quarts tournant",
          url: `${siteUrl}/escaliers/double-quart-tournant`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier avec garde-corps métal",
          url: `${siteUrl}/escaliers/garde-corps-metal`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier métal et bois",
          url: `${siteUrl}/escaliers/metal`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Escalier avec garde-corps vitré",
          url: `${siteUrl}/escaliers/garde-corps-verre`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Rénovation d’escalier",
          url: `${siteUrl}/escaliers/renovation`,
        },
      },
    ],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "9 bis rue du Bout de la ville",
    addressLocality: "Binas",
    postalCode: "41240",
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.915178,
    longitude: 1.479866,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "12:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "13:30",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "49",
    bestRating: "5",
  },
  sameAs: [facebookUrl, instagramUrl],
  areaServed: [
    "Romorantin-Lanthenay",
    "Blois",
    "Vendôme",
    "Orléans",
    "Beaugency",
    "Tours",
    "Chartres",
    "Châteaudun",
    "Dreux",
    "Versailles",
  ],
};

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type PageHeadOptions = {
  /** Current route pathname, used for the canonical and og:url tags. */
  path?: string | undefined;
  breadcrumbs?: BreadcrumbItem[] | undefined;
  /** Adds a Service structured-data entry for the page's main offering. */
  service?: { name: string; description: string } | undefined;
  /** Adds a FAQPage structured-data entry for the visible questions. */
  faq?: FaqItem[] | undefined;
  noindex?: boolean | undefined;
  type?: "website" | "article" | undefined;
};

function absoluteUrl(pathOrUrl: string) {
  return new URL(pathOrUrl, siteUrl).href;
}

function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function serviceJsonLd(service: { name: string; description: string }, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: absoluteUrl(path),
    serviceType: service.name,
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: businessJsonLd.areaServed,
  };
}

function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function pageHead(
  title: string,
  description: string,
  image?: string,
  options: PageHeadOptions = {},
) {
  const { path, breadcrumbs, service, faq, noindex = false, type = "website" } = options;
  const shareImage = absoluteUrl(image ?? defaultShareImage);
  const canonical = path ? absoluteUrl(path) : undefined;
  const usesDefaultShareImage = shareImage === absoluteUrl(defaultShareImage);

  const meta = [
    { title },
    { name: "description", content: description },
    {
      name: "robots",
      content: noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: siteName },
    { property: "og:locale", content: "fr_FR" },
    { property: "og:image", content: shareImage },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: shareImage },
    { name: "twitter:image:alt", content: title },
    ...(usesDefaultShareImage
      ? [
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
  ];

  if (canonical) {
    meta.push({ property: "og:url", content: canonical });
  }

  const links: Array<{ rel: string; href: string; hrefLang?: string }> = canonical
    ? [
        { rel: "canonical", href: canonical },
        { rel: "alternate", href: canonical, hrefLang: "fr-FR" },
      ]
    : [];

  const scripts: Array<{ type: string; children: string }> = [];
  if (breadcrumbs?.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(breadcrumbJsonLd(breadcrumbs)),
    });
  }
  if (service && path) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(serviceJsonLd(service, path)),
    });
  }
  if (faq?.length) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(faqJsonLd(faq)),
    });
  }

  return {
    meta,
    links,
    ...(scripts.length > 0 ? { scripts } : {}),
  };
}
