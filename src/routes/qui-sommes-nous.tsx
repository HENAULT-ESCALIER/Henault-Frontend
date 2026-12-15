import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Hammer,
  HeartHandshake,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import { assets, pageHead } from "@/lib/site-assets";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/qui-sommes-nous")({
  head: ({ match }) =>
    pageHead(
      "Qui sommes-nous ? | Hénault Escalier depuis 1931",
      "Découvrez Hénault Escalier, fabricant artisanal d'escaliers sur mesure à Binas depuis 1931. Atelier sur place et pose coordonnée selon chaque projet.",
      assets.atelier.fabrication,
      {
        path: match.pathname,
        breadcrumbs: [
          { name: "Accueil", path: "/" },
          { name: "Qui sommes-nous", path: "/qui-sommes-nous" },
        ],
      },
    ),
  component: About,
});

function About() {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const staircasePhotos = [
    {
      src: assets.atelier.staircasePhotos[0],
      alt: "Découpe d'une pièce de bois dans l'atelier",
    },
    {
      src: assets.atelier.staircasePhotos[1],
      alt: "Préparation des planches en bois dans l'atelier",
    },
    {
      src: assets.atelier.staircasePhotos[2],
      alt: "Escalier en bois en cours de fabrication dans l'atelier",
    },
    {
      src: assets.atelier.staircasePhotos[3],
      alt: "Escalier en bois avec rambarde en métal dans l'atelier",
    },
    {
      src: assets.atelier.staircasePhotos[4],
      alt: "Fabrication des pièces de bois pour un escalier",
    },
    {
      src: assets.atelier.staircasePhotos[5],
      alt: "Préparation des marches d'escalier dans l'atelier",
    },
    {
      src: assets.atelier.staircasePhotos[6],
      alt: "Assemblage d'un escalier avec garde-corps dans l'atelier",
    },
  ];

  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhotoIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedPhotoIndex((current) =>
          current === null ? null : (current - 1 + staircasePhotos.length) % staircasePhotos.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedPhotoIndex((current) =>
          current === null ? null : (current + 1) % staircasePhotos.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = oldOverflow;
    };
  }, [selectedPhotoIndex, staircasePhotos.length]);

  return (
    <main>
      {/* Intro hero band */}
      <section className="about-band">
        <div className="about-inner">
          <div className="about-copy">
            <p className="eyebrow">Notre histoire</p>
            <h1>Une histoire familiale qui se poursuit et un nouvel élan pour l’avenir</h1>
            <span className="rule" />
            <div className="copy-text">
              <p>
                Créée en 1931, l’entreprise HENAULT Escalier a traversé les générations,
                perpétuant depuis près d’un siècle un savoir-faire et une passion pour la
                fabrication d’escaliers.
              </p>
              <p>
                En février 2026, une nouvelle page de son histoire s’est ouverte avec la reprise de
                l’entreprise par Mr Tessier et Mr Dupuis.
              </p>
              <p>
                Animés par la volonté de préserver cet héritage et de faire perdurer l’esprit d’une
                entreprise à taille humaine, tout en conservant ce qui fait son identité : un
                savoir-faire artisanal, une écoute attentive des clients et un véritable
                accompagnement à chaque étape du projet.
              </p>
              <p className="about-story-slogan">
                Une histoire qui se poursuit, des valeurs qui demeurent et de nouvelles ambitions
                pour l’avenir.
              </p>
            </div>
            <div className="cta-row" style={{ justifyContent: "flex-start", marginTop: "24px" }}>
              <Button asChild className="site-cta">
                <Link to="/contact">
                  Nous parler de votre projet <ArrowRight size={15} />
                </Link>
              </Button>
            </div>
          </div>
          <img
            src={assets.atelier.fabrication}
            alt="Artisan menuisier au travail dans l'atelier Hénault Escalier à Binas"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      {/* Atelier & Savoir-faire */}
      <section className="about-band secondary-band">
        <div className="about-inner">
          <img
            src={assets.atelier.chene}
            alt="Sélection de chêne brut massif dans notre parc à bois à Binas"
            loading="lazy"
          />
          <div className="about-copy">
            <p className="eyebrow">Amour du bois & Haute technicité</p>
            <h2>Notre atelier de menuiserie traditionnel</h2>
            <span className="rule" />
            <div className="copy-text">
              <p>
                Dans notre atelier de Binas, le travail est réalisé selon les méthodes de la
                menuiserie traditionnelle, avec le tour de main éprouvé de compagnons expérimentés.
                Nous travaillons principalement le chêne français, le hêtre et l'hévéa, ainsi que le
                métal thermolaqué et le verre securit.
              </p>
              <p>
                Ici, aucun escalier n'est standard ni préfabriqué à la chaîne. Chaque limon, marche,
                balustre ou garde-corps fait l'objet d'un tracé d'épure précis et d'un montage à
                blanc en atelier pour garantir un ajustement millimétrique le jour de la pose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Les 4 piliers Hénault */}
      <section
        style={{
          padding: "80px max(32px, calc((100% - 1040px) / 2)) 90px",
          background: "var(--background)",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 50px" }}>
          <p className="eyebrow">Nos engagements</p>
          <h2 style={{ fontSize: "32px", margin: "0 0 16px" }}>
            Ce qui fait la différence Hénault
          </h2>
          <p style={{ fontFamily: "Georgia, serif", color: "var(--muted-foreground)", margin: 0 }}>
            Des choix clairs et sans compromis au service de la pérennité de votre ouvrage.
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "24px" }}>
          <div
            style={{
              flex: "0 1 calc((100% - 48px) / 3)",
              minWidth: "230px",
              background: "var(--secondary)",
              padding: "30px 24px",
              borderTop: "3px solid var(--accent)",
            }}
          >
            <Trophy size={28} style={{ color: "var(--primary)", marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", margin: "0 0 10px" }}>Depuis 1931</h3>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              Plus de 90 ans d'histoire et de transmissions familiales ininterrompues dans le
              Loir-et-Cher.
            </p>
          </div>

          <div
            style={{
              flex: "0 1 calc((100% - 48px) / 3)",
              minWidth: "230px",
              background: "var(--secondary)",
              padding: "30px 24px",
              borderTop: "3px solid var(--accent)",
            }}
          >
            <Hammer size={28} style={{ color: "var(--primary)", marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", margin: "0 0 10px" }}>100% Atelier local</h3>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              De la découpe des grumes à la finition finale, toute la fabrication est réalisée sur
              place à Binas.
            </p>
          </div>

          <div
            style={{
              flex: "0 1 calc((100% - 48px) / 3)",
              minWidth: "230px",
              background: "var(--secondary)",
              padding: "30px 24px",
              borderTop: "3px solid var(--accent)",
            }}
          >
            <HeartHandshake size={28} style={{ color: "var(--primary)", marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", margin: "0 0 10px" }}>Une pose coordonnée</h3>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              Selon le chantier, la pose est réalisée par nos équipes ou par un professionnel
              indépendant intervenant pour Hénault Escalier.
            </p>
          </div>

          <div
            style={{
              flex: "0 1 calc((100% - 48px) / 3)",
              minWidth: "230px",
              background: "var(--secondary)",
              padding: "30px 24px",
              borderTop: "3px solid var(--accent)",
            }}
          >
            <ShieldCheck size={28} style={{ color: "var(--primary)", marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", margin: "0 0 10px" }}>Garantie décennale</h3>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              Chaque escalier est conçu dans le respect strict des normes de sécurité et de confort
              de passage.
            </p>
          </div>

          <div
            style={{
              flex: "0 1 calc((100% - 48px) / 3)",
              minWidth: "230px",
              background: "var(--secondary)",
              padding: "30px 24px",
              borderTop: "3px solid var(--accent)",
            }}
          >
            <Trophy size={28} style={{ color: "var(--primary)", marginBottom: "16px" }} />
            <h3 style={{ fontSize: "18px", margin: "0 0 10px" }}>Une centaine par an</h3>
            <p
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "13px",
                color: "var(--muted-foreground)",
                margin: 0,
              }}
            >
              Nous fabriquons et posons environ une centaine d'escaliers chaque année.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "0 max(32px, calc((100% - 1040px) / 2)) 90px",
          background: "var(--background)",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 40px" }}>
          <h2 style={{ fontSize: "32px", margin: 0 }}>Notre équipe</h2>
          <p style={{ marginTop: "16px", lineHeight: 1.7 }}>
            Des artisans passionnés, formés à la menuiserie traditionnelle, qui conçoivent et
            fabriquent chaque escalier à Binas.
          </p>
        </div>
        <div className="about-team-grid">
          {[
            { src: assets.team.christian, name: "Christian Tessier", role: "Gérant" },
            { src: assets.team.david, name: "David", role: "Chef d'atelier" },
            { src: assets.team.cyprien, name: "Cyprien", role: "Menuisier" },
            {
              src: assets.team.nathan,
              name: "Nathan",
              role: "Apprenti menuisier-fabricant",
            },
          ].map((member) => (
            <div key={member.name} className="about-team-member">
              <img
                src={member.src}
                alt={`${member.name}, ${member.role} chez Hénault Escalier`}
                loading="lazy"
              />
              <p style={{ margin: "16px 0 0", fontWeight: 700 }}>{member.name}</p>
              <p style={{ margin: "4px 0 0", color: "var(--muted-foreground, #666)" }}>
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Galerie Atelier & Chantier */}
      <section className="about-band" style={{ paddingTop: "0" }}>
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            <img
              src={assets.atelier.decoupe}
              alt="Découpe du bois dans l'atelier de menuiserie"
              style={{ width: "100%", height: "240px", objectFit: "cover" }}
              loading="lazy"
            />
            <img
              src={assets.atelier.enmarchement}
              alt="Usinage des marches et enmarchement"
              style={{ width: "100%", height: "240px", objectFit: "cover" }}
              loading="lazy"
            />
            <img
              src={assets.stairs.hero1}
              alt="Projet achevé chez le client après installation complète"
              style={{ width: "100%", height: "240px", objectFit: "cover" }}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="about-workshop-gallery" aria-labelledby="about-workshop-gallery-title">
        <div className="about-workshop-gallery-inner">
          <div className="about-workshop-gallery-heading">
            <p className="eyebrow">Fabrication artisanale à Binas</p>
            <h2 id="about-workshop-gallery-title">
              Dans nos ateliers : un escalier en chêne en cours de fabrication
            </h2>
          </div>
          <div className="about-workshop-gallery-grid">
            {staircasePhotos.map(({ src, alt }, index) => (
              <button
                key={src}
                type="button"
                className="about-workshop-gallery-item"
                aria-label={`Agrandir la photo : ${alt}`}
                onClick={() => setSelectedPhotoIndex(index)}
              >
                <img src={src} alt={alt} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPhotoIndex !== null && (
        <div
          className="photo-modal"
          role="dialog"
          aria-modal="true"
          aria-label={staircasePhotos[selectedPhotoIndex].alt}
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <Button
            variant="ghost"
            size="icon"
            className="close-photo"
            aria-label="Fermer la galerie"
            autoFocus
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <X />
          </Button>
          <button
            type="button"
            className="photo-modal-arrow photo-modal-arrow-prev"
            aria-label="Photo précédente"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedPhotoIndex(
                (selectedPhotoIndex - 1 + staircasePhotos.length) % staircasePhotos.length,
              );
            }}
          >
            <ChevronLeft />
          </button>
          <div className="photo-modal-image" onClick={(event) => event.stopPropagation()}>
            <img
              src={staircasePhotos[selectedPhotoIndex].src}
              alt={staircasePhotos[selectedPhotoIndex].alt}
            />
            <p>
              {selectedPhotoIndex + 1} / {staircasePhotos.length}
            </p>
          </div>
          <button
            type="button"
            className="photo-modal-arrow photo-modal-arrow-next"
            aria-label="Photo suivante"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedPhotoIndex((selectedPhotoIndex + 1) % staircasePhotos.length);
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </main>
  );
}
