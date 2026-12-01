import { afterEach, describe, expect, it, vi } from "vitest";
import { sendFormSubmission } from "./email-submissions";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("sendFormSubmission", () => {
  it("sends the requester address as EmailJS reply-to", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response("OK"));
    vi.stubGlobal("fetch", fetchMock);

    await sendFormSubmission({
      data: {
        type: "contact",
        firstName: "Camille",
        lastName: "Martin",
        email: "camille@example.com",
        phone: "",
        subject: "Projet d'escalier",
        message: "Je souhaite un devis.",
        consent: true,
      },
    });

    const requestBody = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body)) as {
      service_id: string;
      template_id: string;
      user_id: string;
      template_params: { reply_to: string; subject: string; message: string };
    };

    expect(requestBody).toMatchObject({
      service_id: "service_test",
      template_id: "template_test",
      user_id: "public_test",
      template_params: {
        reply_to: "camille@example.com",
        subject: "Nouveau message depuis le site Hénault Escalier",
      },
    });
    expect(requestBody.template_params.message).toContain("Je souhaite un devis.");
  });

  it("does not send if EmailJS configuration is missing", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
    const fetchMock = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", fetchMock);

    await expect(
      sendFormSubmission({
        data: {
          type: "contact",
          firstName: "Camille",
          lastName: "Martin",
          email: "camille@example.com",
          phone: "",
          subject: "Projet d'escalier",
          message: "Je souhaite un devis.",
          consent: true,
        },
      }),
    ).rejects.toThrow("EmailJS n’est pas configuré sur le site.");
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
