import { useState, type FormEvent } from "react";
import {
  emptyQuote,
  missingQuoteFields,
  quoteMessage,
  serviceTypes,
  whatsappLink,
  type QuoteRequest,
} from "../lib/mara-content";

export function MaraQuoteForm() {
  const [quote, setQuote] = useState<QuoteRequest>(emptyQuote);
  const [error, setError] = useState("");
  const [link, setLink] = useState("");
  const field = (key: keyof QuoteRequest) => ({
    name: key,
    value: quote[key],
    onChange: (event: { target: { value: string } }) =>
      setQuote((current) => ({ ...current, [key]: event.target.value })),
  });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const missing = missingQuoteFields(quote);
    const first = missing[0];
    if (first) {
      setLink("");
      setError(`Merci de renseigner : ${missing.map((item) => item.label).join(", ")}.`);
      const input = event.currentTarget.elements.namedItem(first.key);
      if (input instanceof HTMLElement) input.focus();
      return;
    }
    const url = whatsappLink(quoteMessage(quote));
    setError("");
    setLink(url);
    window.open(url, "_blank", "noopener");
  }
  return (
    <form id="qf" noValidate onSubmit={submit}>
      <div className="ey" style={{ margin: 0 }}>
        Votre demande de devis
      </div>
      <div className="fm">
        <label>
          Nom complet *
          <input {...field("nom")} required autoComplete="name" />
        </label>
        <label>
          Téléphone / WhatsApp *
          <input
            {...field("tel")}
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="+221 …"
          />
        </label>
        <label>
          Ville ou région *
          <input {...field("ville")} required placeholder="Dakar, Louga, Thiès…" />
        </label>
        <label>
          Type de prestation *
          <select {...field("type")} required>
            <option value="">Choisir…</option>
            {serviceTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="f">
          Description du besoin *
          <textarea {...field("desc")} rows={3} required />
        </label>
        <label>
          Quantité
          <input {...field("qte")} inputMode="numeric" />
        </label>
        <label>
          Dimensions ou support souhaité
          <input {...field("dim")} />
        </label>
      </div>
      <p className="fm-note">
        Pour joindre des fichiers (logo, références), envoyez-les sur WhatsApp après votre demande.
      </p>
      <p id="qe" role="alert" className={link ? "ok" : undefined}>
        {error}
        {link && (
          <>
            Votre message est prêt dans WhatsApp : appuyez sur « Envoyer » pour transmettre votre
            demande.{" "}
            <a href={link} target="_blank" rel="noopener noreferrer">
              Ouvrir WhatsApp
            </a>
          </>
        )}
      </p>
      <button className="btn bc" type="submit">
        Envoyer ma demande sur WhatsApp
      </button>
    </form>
  );
}
