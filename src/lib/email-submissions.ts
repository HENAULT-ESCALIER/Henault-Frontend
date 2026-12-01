import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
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
          "Hénault Escalier - 9 rue du Bout de la ville, 41240 Binas",
        ].join("\n"),
      };
  }
}

export const sendFormSubmission = createServerFn({ method: "POST" })
  .validator((data: Submission) => submissionSchema.parse(data))
  .handler(async ({ data }) => {
    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) {
      throw new Error("L’envoi des e-mails n’est pas configuré sur le serveur.");
    }

    const resend = new Resend(apiKey);
    const content = getEmailContent(data);
    const result = await resend.emails.send({
      from: process.env["RESEND_FROM_EMAIL"] ?? "Hénault Escalier <onboarding@resend.dev>",
      to: process.env["RESEND_TO_EMAIL"] ?? "secretariat.henaultescalier@gmail.com",
      replyTo: content.replyTo,
      subject: content.subject,
      text: content.text,
    });

    if (result.error) {
      console.error("Resend email delivery failed", result.error);
      throw new Error("Resend n’a pas pu envoyer cet e-mail.");
    }
  });
