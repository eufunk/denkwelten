import type { QuoteEntry } from "@/types";

/**
 * Zitate aus der antiken Philosophie.
 * Alle Sprachfassungen sind redaktionelle Übersetzungen aus dem Altgriechischen.
 * Stellenangaben folgen der Stephanus- (Platon) bzw. Bekker-Paginierung (Aristoteles).
 */

const PLATON = { de: "Platon", en: "Plato", ru: "Платон" };
const ARISTOTELES = { de: "Aristoteles", en: "Aristotle", ru: "Аристотель" };
const APOLOGIE = { de: "Apologie des Sokrates", en: "Apology of Socrates", ru: "Апология Сократа" };
const METAPHYSIK = { de: "Metaphysik", en: "Metaphysics", ru: "Метафизика" };

export const antiqueQuotes: QuoteEntry[] = [
  {
    id: "sokrates-apologie-38a",
    philosopher: "sokrates",
    original: { text: "ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ", language: "grc" },
    source: { author: PLATON, work: APOLOGIE, locator: "38a" },
    categories: ["antike", "ethik", "sinn-des-lebens"],
    featured: true,
    translations: {
      de: {
        text: "Ein ungeprüftes Leben ist für den Menschen nicht lebenswert.",
        note: "Sokrates' Worte in Platons Darstellung seiner Verteidigungsrede.",
      },
      en: {
        text: "The unexamined life is not worth living for a human being.",
        note: "Socrates' words in Plato's account of his defence speech.",
      },
      ru: {
        text: "Неисследованная жизнь не стоит того, чтобы человек её жил.",
        note: "Слова Сократа в изложении его защитительной речи Платоном.",
      },
    },
  },
  {
    id: "sokrates-apologie-21d",
    philosopher: "sokrates",
    original: { text: "ἃ μὴ οἶδα οὐδὲ οἴομαι εἰδέναι", language: "grc" },
    source: { author: PLATON, work: APOLOGIE, locator: "21d" },
    categories: ["antike", "erkenntnistheorie"],
    translations: {
      de: {
        text: "Was ich nicht weiß, das glaube ich auch nicht zu wissen.",
        note: "Die verbreitete Kurzformel „Ich weiß, dass ich nichts weiß“ ist eine spätere Zuspitzung; in dieser Form steht sie nicht bei Platon.",
      },
      en: {
        text: "What I do not know, I do not think I know either.",
        note: "The popular short form “I know that I know nothing” is a later sharpening; it does not appear in this form in Plato.",
      },
      ru: {
        text: "Чего я не знаю, того и не думаю, что знаю.",
        note: "Распространённая краткая формула «Я знаю, что ничего не знаю» – позднейшее заострение; в таком виде у Платона её нет.",
      },
    },
  },
  {
    id: "platon-theaitetos-155d",
    philosopher: "platon",
    original: {
      text: "μάλα γὰρ φιλοσόφου τοῦτο τὸ πάθος, τὸ θαυμάζειν· οὐ γὰρ ἄλλη ἀρχὴ φιλοσοφίας ἢ αὕτη",
      language: "grc",
    },
    source: { author: PLATON, work: { de: "Theaitetos", en: "Theaetetus", ru: "Теэтет" }, locator: "155d" },
    categories: ["antike", "erkenntnistheorie"],
    translations: {
      de: {
        text: "Denn gerade das ist der Zustand eines Philosophen: das Staunen. Es gibt keinen anderen Anfang der Philosophie als diesen.",
        note: "Im Dialog spricht Sokrates diese Worte zu Theaitetos.",
      },
      en: {
        text: "For this is above all the condition of a philosopher: wonder. There is no other beginning of philosophy than this.",
        note: "In the dialogue, Socrates speaks these words to Theaetetus.",
      },
      ru: {
        text: "Ведь именно это состояние свойственно философу – удивление. И нет у философии иного начала, кроме этого.",
        note: "В диалоге эти слова Сократ обращает к Теэтету.",
      },
    },
  },
  {
    id: "platon-politeia-473c",
    philosopher: "platon",
    original: {
      text: "ἐὰν μή […] ἢ οἱ φιλόσοφοι βασιλεύσωσιν ἐν ταῖς πόλεσιν ἢ οἱ βασιλῆς τε νῦν λεγόμενοι καὶ δυνάσται φιλοσοφήσωσι γνησίως τε καὶ ἱκανῶς […] οὐκ ἔστι κακῶν παῦλα […] ταῖς πόλεσι",
      language: "grc",
    },
    source: { author: PLATON, work: { de: "Politeia", en: "Republic", ru: "Государство" }, locator: "473c–d" },
    categories: ["antike", "gesellschaft-und-politik"],
    translations: {
      de: {
        text: "Wenn nicht entweder die Philosophen in den Städten Könige werden oder die jetzt so genannten Könige und Machthaber echt und gründlich philosophieren […], gibt es kein Ende der Übel für die Städte.",
        note: "Gekürzt; die Auslassungen sind markiert.",
      },
      en: {
        text: "Unless either philosophers become kings in the cities or those now called kings and rulers genuinely and adequately philosophise […], there will be no end of evils for the cities.",
        note: "Abridged; omissions are marked.",
      },
      ru: {
        text: "Пока в городах не станут царствовать философы или нынешние так называемые цари и властители не начнут подлинно и основательно философствовать […], городам не будет избавления от зол.",
        note: "С сокращениями; пропуски отмечены.",
      },
    },
  },
  {
    id: "aristoteles-metaphysik-980a",
    philosopher: "aristoteles",
    original: { text: "Πάντες ἄνθρωποι τοῦ εἰδέναι ὀρέγονται φύσει.", language: "grc" },
    source: { author: ARISTOTELES, work: METAPHYSIK, locator: "I 1, 980a21" },
    categories: ["antike", "erkenntnistheorie", "metaphysik"],
    featured: true,
    translations: {
      de: { text: "Alle Menschen streben von Natur aus nach Wissen." },
      en: { text: "All human beings by nature desire to know." },
      ru: { text: "Все люди от природы стремятся к знанию." },
    },
  },
  {
    id: "aristoteles-metaphysik-982b",
    philosopher: "aristoteles",
    original: {
      text: "διὰ γὰρ τὸ θαυμάζειν οἱ ἄνθρωποι καὶ νῦν καὶ τὸ πρῶτον ἤρξαντο φιλοσοφεῖν",
      language: "grc",
    },
    source: { author: ARISTOTELES, work: METAPHYSIK, locator: "I 2, 982b12–13" },
    categories: ["antike", "erkenntnistheorie"],
    translations: {
      de: { text: "Denn durch das Staunen haben die Menschen jetzt wie zuerst zu philosophieren begonnen." },
      en: { text: "For it is through wonder that people begin to philosophise, now as at the very first." },
      ru: { text: "Ведь именно благодаря удивлению люди и теперь, и прежде всего начали философствовать." },
    },
  },
  {
    id: "aristoteles-politik-1253a",
    philosopher: "aristoteles",
    original: { text: "ὁ ἄνθρωπος φύσει πολιτικὸν ζῷον", language: "grc" },
    source: { author: ARISTOTELES, work: { de: "Politik", en: "Politics", ru: "Политика" }, locator: "I 2, 1253a2–3" },
    categories: ["antike", "gesellschaft-und-politik"],
    translations: {
      de: {
        text: "Der Mensch ist von Natur aus ein politisches Lebewesen.",
        note: "„Politisch“ meint hier: auf das Leben in der Polis, der Bürgergemeinschaft, angelegt. Häufig auch übersetzt als „staatenbildendes Lebewesen“.",
      },
      en: {
        text: "The human being is by nature a political animal.",
        note: "“Political” here means: oriented towards life in the polis, the community of citizens.",
      },
      ru: {
        text: "Человек по природе своей – существо политическое.",
        note: "«Политическое» здесь означает: предназначенное для жизни в полисе, гражданской общине. Часто переводится также как «общественное животное».",
      },
    },
  },
  {
    id: "aristoteles-nikomachische-ethik-1098a",
    philosopher: "aristoteles",
    original: {
      text: "μία γὰρ χελιδὼν ἔαρ οὐ ποιεῖ, οὐδὲ μία ἡμέρα· οὕτω δὲ οὐδὲ μακάριον καὶ εὐδαίμονα μία ἡμέρα οὐδ᾽ ὀλίγος χρόνος.",
      language: "grc",
    },
    source: {
      author: ARISTOTELES,
      work: { de: "Nikomachische Ethik", en: "Nicomachean Ethics", ru: "Никомахова этика" },
      locator: "I, 1098a18–20",
    },
    categories: ["antike", "ethik", "sinn-des-lebens"],
    translations: {
      de: {
        text: "Denn eine Schwalbe macht noch keinen Frühling, und auch nicht ein einziger Tag. So macht auch ein Tag oder eine kurze Zeit niemanden glücklich und selig.",
      },
      en: {
        text: "For one swallow does not make a spring, nor does a single day. Likewise, one day or a short time does not make anyone blessed and happy.",
      },
      ru: {
        text: "Ведь одна ласточка не делает весны, как и один день. Так и один день или краткое время не делают человека блаженным и счастливым.",
      },
    },
  },
];
