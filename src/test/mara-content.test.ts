import { describe, expect, it } from "vitest";
import {
  activePromotions,
  categoriesInUse,
  emptyQuote,
  matchesCategory,
  missingQuoteFields,
  normalizeCategory,
  quoteMessage,
  whatsappLink,
  works,
} from "../lib/mara-content";

const count = (category: string) => works.filter((work) => matchesCategory(work, category)).length;

describe("MARA portfolio", () => {
  it("holds the 47 works of the mockup, 6 of them with a video", () => {
    expect(works).toHaveLength(47);
    expect(count("all")).toBe(47);
    expect(count("video")).toBe(6);
  });
  it("filters works by the selected category", () => {
    expect(count("logo")).toBe(5);
    expect(count("affiche")).toBe(5);
    expect(count("depliant")).toBe(3);
    expect(count("cadre")).toBe(5);
  });
  it("lists only used categories, logos first and videos last", () => {
    const keys = categoriesInUse();
    expect(keys[0]).toBe("logo");
    expect(keys.at(-1)).toBe("video");
    expect(keys).not.toContain("flyer");
  });
  it("shows everything for an unknown category", () => {
    expect(normalizeCategory("inconnu")).toBe("all");
    expect(normalizeCategory("packaging")).toBe("packaging");
  });
});

describe("MARA quote request", () => {
  it("addresses the official WhatsApp number", () => {
    expect(new URL(whatsappLink("Bonjour")).pathname).toBe("/221784282776");
  });
  it("requires name, phone, city, service and description", () => {
    expect(missingQuoteFields(emptyQuote).map((field) => field.key)).toEqual([
      "nom",
      "tel",
      "ville",
      "type",
      "desc",
    ]);
    expect(
      missingQuoteFields({
        ...emptyQuote,
        nom: "A",
        tel: "7",
        ville: "Louga",
        type: "Autre",
        desc: "x",
      }),
    ).toEqual([]);
  });
  it("adds quantity and dimensions only when given", () => {
    const base = {
      ...emptyQuote,
      nom: "Awa",
      tel: "77",
      ville: "Dakar",
      type: "Autre",
      desc: "Mugs",
    };
    expect(quoteMessage(base)).toBe(
      "Bonjour MARA DESIGN, je souhaite un devis.\nNom : Awa\nTéléphone : 77\nVille/région : Dakar\nPrestation : Autre\nBesoin : Mugs",
    );
    expect(quoteMessage({ ...base, qte: "50" })).toContain("\nQuantité : 50");
  });
});

describe("MARA promotions", () => {
  const list = [
    { t: "Passée", fin: "2026-01-10" },
    { t: "En cours", debut: "2026-02-01", fin: "2026-02-05" },
    { t: "À venir", debut: "2026-03-01", fin: "2026-03-31" },
  ];
  it("shows a promotion only between its start and end dates", () => {
    const active = activePromotions(list, new Date(2026, 1, 3, 12));
    expect(active.map((item) => item.promotion.t)).toEqual(["En cours"]);
    expect(active[0]?.badge).toBe("Plus que 3 jours");
  });
  it("keeps it through its last day, then hides it", () => {
    expect(activePromotions(list, new Date(2026, 1, 5, 20))[0]?.badge).toBe("Dernier jour !");
    expect(activePromotions(list, new Date(2026, 1, 6, 0, 1))).toEqual([]);
  });
});
