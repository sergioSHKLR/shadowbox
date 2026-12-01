import type { ReactNode } from "react";

const GUESTBOOK = "https://forms.gle/1nprDDo1dLpZnRmn9";
const CONTACT_LINK = "https://forms.gle/2Qnmg5FN7sitW24N9";

/**
 * Contact and Guestbook submit through an embedded Google Form (`viewform?embedded=true`).
 * A no-cors POST to formResponse cannot read Google's reply, so a native site form could
 * thank the visitor after a silent rejection.
 */
export const CONTACT_FORM = {
  formId: "1FAIpQLSeX8qdQdu8q8gP7T9iV0Sduh4tX0eavZcshCzaAeosR_Ro5Og",
};

export const GUESTBOOK_FORM = {
  formId: "1FAIpQLScMaJJCnk2CT0cElS6uy7h3VgBXhF3in3N3qDwASAv3WtYNRg",
};

type Lang = "en" | "pt";

const formEmbedUrl = (formId: string, lang: Lang) =>
  `https://docs.google.com/forms/d/e/${formId}/viewform?embedded=true&hl=${lang}`;

const COPY = {
  en: {
    title: "Contact",
    formLabel: "Contact form",
    alt: "Open in Google Forms",
  },
  pt: {
    title: "Contato",
    formLabel: "Formulário de contato",
    alt: "Abrir no Google Forms",
  },
} as const;

const GB_COPY = {
  en: {
    title: "Guestbook",
    formLabel: "Sign the guestbook",
    alt: "Open in Google Forms",
    notePre: "Messages may be shown publicly after review. For a private message, use the ",
    noteLink: "Contact form",
    notePost: ".",
  },
  pt: {
    title: "Livro de visitas",
    formLabel: "Assinar o livro de visitas",
    alt: "Abrir no Google Forms",
    notePre:
      "As mensagens podem ser exibidas publicamente após revisão. Para uma mensagem privada, use o ",
    noteLink: "formulário de Contato",
    notePost: ".",
  },
} as const;

function GoogleFormCard({
  title,
  formId,
  lang,
  href,
  alt,
  lead,
}: {
  title: string;
  formId: string;
  lang: Lang;
  href: string;
  alt: string;
  lead?: ReactNode;
}) {
  return (
    <section className="site-card guest-card" aria-label={title}>
      {lead}
      <iframe
        className="guest-frame"
        title={title}
        src={formEmbedUrl(formId, lang)}
        loading="lazy"
      />
      <p className="guest-alt quiet">
        <a href={href} target="_blank" rel="noreferrer">
          {alt}
        </a>
      </p>
    </section>
  );
}

/** Contact uses the same card as Guestbook. */
export function Contact({ locale = "en" }: { locale?: string }) {
  const lang: Lang = locale === "pt" ? "pt" : "en";
  const c = COPY[lang];
  return (
    <main className="sheet site-page contact-page" id="contact-form">
      <h1 className="sr-only">{c.title}</h1>
      <GoogleFormCard
        title={c.formLabel}
        formId={CONTACT_FORM.formId}
        lang={lang}
        href={CONTACT_LINK}
        alt={c.alt}
      />
    </main>
  );
}

/** onContact opens the Contact page (in-app navigation; the note's link is a button styled as a link). */
export function Guestbook({
  locale = "en",
  onContact,
}: {
  locale?: string;
  onContact?: () => void;
}) {
  const lang: Lang = locale === "pt" ? "pt" : "en";
  const c = GB_COPY[lang];
  return (
    <main className="sheet site-page guestbook-page">
      <h1 className="sr-only">{c.title}</h1>
      <GoogleFormCard
        title={c.formLabel}
        formId={GUESTBOOK_FORM.formId}
        lang={lang}
        href={GUESTBOOK}
        alt={c.alt}
        lead={
          <p className="gb-privacy quiet" id="guestbook-privacy">
            {c.notePre}
            <button type="button" className="gb-privacy-link" onClick={onContact}>
              {c.noteLink}
            </button>
            {c.notePost}
          </p>
        }
      />
    </main>
  );
}

export function VisitorCount() {
  return null;
}
