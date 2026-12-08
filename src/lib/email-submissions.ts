import { z } from "zod";

const requiredText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max);
const acceptedConsent = z.boolean().refine((accepted) => accepted);

const submissionSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("contact"),
    firstName: requiredText(100),
    lastName: requiredText(100),
    email: z.string().trim().email().max(254),
    phone: optionalText(50),
    subject: requiredText(200),
    message: requiredText(5000),
    consent: acceptedConsent,
  }),
  z.object({
    type: z.literal("quote"),
    zone: requiredText(100),
    department: requiredText(20),
    stairType: requiredText(150),
    material: requiredText(150),
    projectNature: requiredText(150),
    delay: requiredText(150),
    dimensions: optionalText(3000),
    fullName: requiredText(200),
    phone: requiredText(50),
    email: z.string().trim().email().max(254),
    city: requiredText(150),
    consent: acceptedConsent,
  }),
  z.object({
    type: z.literal("appointment"),
    stairType: requiredText(150),
    material: requiredText(150),
    projectNature: requiredText(150),
    delay: requiredText(150),
    dimensions: optionalText(3000),
    city: requiredText(150),
    financing: z.boolean(),
    sector: requiredText(150),
    slot: requiredText(100),
    date: requiredText(30),
    fullName: requiredText(200),
    phone: requiredText(50),
    email: z.string().trim().email().max(254),
    address: requiredText(300),
    notes: optionalText(2000),
    contactConsent: acceptedConsent,
    privacyConsent: acceptedConsent,
  }),
]);

type Submission = z.infer<typeof submissionSchema>;

function getEmailContent(submission: Submission) {
  switch (submission.type) {
    case "contact":
      return {
        subject: "Nouveau message depuis le site Hénault Escalier",
        replyTo: submission.email,
        text: [
          `Prénom : ${submission.firstName}`,
          `Nom : ${submission.lastName}`,
          `E-mail : ${submission.email}`,
          `Téléphone : ${submission.phone || "Non renseigné"}`,
          `Sujet : ${submission.subject}`,
          "",
          "Message :",
          submission.message,
        ].join("\n"),
      };
    case "quote":
      return {
        subject: "Nouvelle demande de devis - Hénault Escalier",
        replyTo: submission.email,
        text: [
          `Secteur : ${submission.zone} (${submission.department})`,
          `Type d’escalier : ${submission.stairType}`,
          `Matériau : ${submission.material}`,
          `Nature du projet : ${submission.projectNature}`,
          `Délai souhaité : ${submission.delay}`,
          `Dimensions / précisions : ${submission.dimensions || "Non renseignées"}`,
          "",
          `Nom : ${submission.fullName}`,
          `Téléphone : ${submission.phone}`,
          `E-mail : ${submission.email}`,
          `Commune / code postal : ${submission.city}`,
        ].join("\n"),
      };
    case "appointment":
      return {
        subject: "Nouvelle demande de devis et rendez-vous - Hénault Escalier",
        replyTo: submission.email,
        text: [
          "PROJET",
          `Type d’escalier : ${submission.stairType}`,
          `Matériau : ${submission.material}`,
          `Nature du chantier : ${submission.projectNature}`,
          `Délai souhaité : ${submission.delay}`,
          `Dimensions / descriptif : ${submission.dimensions || "Non renseignées"}`,
          `Financement ARKEA souhaité : ${submission.financing ? "Oui" : "Non"}`,
          `Commune / code postal : ${submission.city}`,
          "",
          "RENDEZ-VOUS",
          `Secteur d’intervention : ${submission.sector}`,
          `Date indicative : ${submission.date}`,
          `Créneau horaire : ${submission.slot}`,
          `Adresse du chantier : ${submission.address}`,
          `Remarques / accès : ${submission.notes || "Aucune"}`,
          "",
          "COORDONNÉES CLIENT",
          `Nom et prénom : ${submission.fullName}`,
          `Téléphone : ${submission.phone}`,
          `E-mail : ${submission.email}`,
          "",
          "Hénault Escalier - 9 bis rue du Bout de la ville, 41240 Binas",
        ].join("\n"),
      };
  }
}

export async function sendFormSubmission({ data }: { data: Submission }) {
  const submission = submissionSchema.parse(data);
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error("EmailJS n’est pas configuré sur le site.");
  }

  const content = getEmailContent(submission);
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: {
        subject: content.subject,
        message: content.text,
        reply_to: content.replyTo,
      },
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    console.error("EmailJS email delivery failed", {
      status: response.status,
      details,
    });
    throw new Error("EmailJS n’a pas pu envoyer cet e-mail.");
  }
}
