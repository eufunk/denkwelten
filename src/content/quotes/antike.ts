import type { Quote } from "@/types";

/**
 * Zitate aus der antiken Philosophie.
 * Deutsche Fassungen sind redaktionelle Übersetzungen aus dem Altgriechischen.
 * Stellenangaben folgen der Stephanus- (Platon) bzw. Bekker-Paginierung (Aristoteles).
 */
export const antiqueQuotes: Quote[] = [
  {
    id: "sokrates-apologie-38a",
    locale: "de",
    philosopher: "sokrates",
    text: "Ein ungeprüftes Leben ist für den Menschen nicht lebenswert.",
    rendering: "editorial",
    original: { text: "ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ", language: "grc" },
    source: { author: "Platon", work: "Apologie des Sokrates", locator: "38a" },
    categories: ["antike", "ethik", "sinn-des-lebens"],
    note: "Sokrates' Worte in Platons Darstellung seiner Verteidigungsrede.",
    featured: true,
  },
  {
    id: "sokrates-apologie-21d",
    locale: "de",
    philosopher: "sokrates",
    text: "Was ich nicht weiß, das glaube ich auch nicht zu wissen.",
    rendering: "editorial",
    original: { text: "ἃ μὴ οἶδα οὐδὲ οἴομαι εἰδέναι", language: "grc" },
    source: { author: "Platon", work: "Apologie des Sokrates", locator: "21d" },
    categories: ["antike", "erkenntnistheorie"],
    note: "Die verbreitete Kurzformel „Ich weiß, dass ich nichts weiß“ ist eine spätere Zuspitzung; in dieser Form steht sie nicht bei Platon.",
  },
  {
    id: "platon-theaitetos-155d",
    locale: "de",
    philosopher: "platon",
    text: "Denn gerade das ist der Zustand eines Philosophen: das Staunen. Es gibt keinen anderen Anfang der Philosophie als diesen.",
    rendering: "editorial",
    original: {
      text: "μάλα γὰρ φιλοσόφου τοῦτο τὸ πάθος, τὸ θαυμάζειν· οὐ γὰρ ἄλλη ἀρχὴ φιλοσοφίας ἢ αὕτη",
      language: "grc",
    },
    source: { author: "Platon", work: "Theaitetos", locator: "155d" },
    categories: ["antike", "erkenntnistheorie"],
    note: "Im Dialog spricht Sokrates diese Worte zu Theaitetos.",
  },
  {
    id: "platon-politeia-473c",
    locale: "de",
    philosopher: "platon",
    text: "Wenn nicht entweder die Philosophen in den Städten Könige werden oder die jetzt so genannten Könige und Machthaber echt und gründlich philosophieren […], gibt es kein Ende der Übel für die Städte.",
    rendering: "editorial",
    source: { author: "Platon", work: "Politeia", locator: "473c–d" },
    categories: ["antike", "gesellschaft-und-politik"],
    note: "Gekürzt; die Auslassung ist markiert.",
  },
  {
    id: "aristoteles-metaphysik-980a",
    locale: "de",
    philosopher: "aristoteles",
    text: "Alle Menschen streben von Natur aus nach Wissen.",
    rendering: "editorial",
    original: { text: "Πάντες ἄνθρωποι τοῦ εἰδέναι ὀρέγονται φύσει.", language: "grc" },
    source: { author: "Aristoteles", work: "Metaphysik", locator: "I 1, 980a21" },
    categories: ["antike", "erkenntnistheorie", "metaphysik"],
    featured: true,
  },
  {
    id: "aristoteles-metaphysik-982b",
    locale: "de",
    philosopher: "aristoteles",
    text: "Denn durch das Staunen haben die Menschen jetzt wie zuerst zu philosophieren begonnen.",
    rendering: "editorial",
    original: {
      text: "διὰ γὰρ τὸ θαυμάζειν οἱ ἄνθρωποι καὶ νῦν καὶ τὸ πρῶτον ἤρξαντο φιλοσοφεῖν",
      language: "grc",
    },
    source: { author: "Aristoteles", work: "Metaphysik", locator: "I 2, 982b12–13" },
    categories: ["antike", "erkenntnistheorie"],
  },
  {
    id: "aristoteles-politik-1253a",
    locale: "de",
    philosopher: "aristoteles",
    text: "Der Mensch ist von Natur aus ein politisches Lebewesen.",
    rendering: "editorial",
    original: { text: "ὁ ἄνθρωπος φύσει πολιτικὸν ζῷον", language: "grc" },
    source: { author: "Aristoteles", work: "Politik", locator: "I 2, 1253a2–3" },
    categories: ["antike", "gesellschaft-und-politik"],
    note: "„Politisch“ meint hier: auf das Leben in der Polis, der Bürgergemeinschaft, angelegt. Häufig auch übersetzt als „staatenbildendes Lebewesen“.",
  },
  {
    id: "aristoteles-nikomachische-ethik-1098a",
    locale: "de",
    philosopher: "aristoteles",
    text: "Denn eine Schwalbe macht noch keinen Frühling, und auch nicht ein einziger Tag. So macht auch ein Tag oder eine kurze Zeit niemanden glücklich und selig.",
    rendering: "editorial",
    original: {
      text: "μία γὰρ χελιδὼν ἔαρ οὐ ποιεῖ, οὐδὲ μία ἡμέρα· οὕτω δὲ οὐδὲ μακάριον καὶ εὐδαίμονα μία ἡμέρα οὐδ᾽ ὀλίγος χρόνος.",
      language: "grc",
    },
    source: { author: "Aristoteles", work: "Nikomachische Ethik", locator: "I, 1098a18–20" },
    categories: ["antike", "ethik", "sinn-des-lebens"],
  },
];
