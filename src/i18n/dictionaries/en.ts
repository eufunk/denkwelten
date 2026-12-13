import { plural } from "../plural";
import type { Dictionary } from "./de";

/** English dictionary. Structure must match `de.ts`. */
export const en: Dictionary = {
  site: {
    nameTranslation: "Worlds of Thought",
    tagline: "A Magazine for Philosophy",
    description:
      "Denkwelten is a digital magazine for philosophy, knowledge and insight – with essays, portraits of philosophers, thematic worlds and properly sourced quotations.",
    homeLabel: "Home",
  },

  nav: {
    mainLabel: "Main navigation",
    footerLabel: "Footer navigation",
    menuOpen: "Menu",
    menuClose: "Close",
    items: {
      philosophy: { label: "Philosophy", description: "Eras, movements and fundamental questions" },
      philosophers: { label: "Philosophers", description: "Life, work and central ideas" },
      articles: { label: "Essays", description: "Essays and articles" },
      quotes: { label: "Quotations", description: "Sourced words of great thinkers" },
      about: { label: "About", description: "The Denkwelten project" },
    },
  },

  ui: {
    skipLink: "Skip to content",
    breadcrumbs: "Breadcrumb",
    languageLabel: "Choose language",
    theme: {
      toggle: "Change appearance",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
  },

  footer: {
    about:
      "A place for reflection: on the great questions that have always moved people – and on the answers they have found.",
    explore: "Explore",
    since: (year: number) => `since ${year}`,
    note: "Every quotation is sourced. Editorial texts are labelled as such.",
  },

  content: {
    readingTime: (minutes: number) => `${minutes} min read`,
    sources: "Sources",
    era: "Era",
    field: "Discipline",
    rendering: {
      original: "Original wording",
      editorial: "Editorial translation",
    },
    counts: {
      philosophers: (n: number) => plural("en", n, { one: "philosopher", other: "philosophers" }),
      articles: (n: number) => plural("en", n, { one: "essay", other: "essays" }),
    },
  },

  editorial: {
    label: "Editorial note",
    defaultNote: "This text was written by the editors and serves as sample content.",
    profileNote: "Profile written by the editors on the basis of established biographical facts.",
    introductionNote: "Introduction written by the editors.",
    unreviewedTranslation: "This language version is a translation that has not yet been editorially reviewed.",
  },

  home: {
    eyebrow: "Philosophy · Knowledge · Insight",
    intro:
      "A magazine for everyone who enjoys asking questions and thinking things through. We explore the great questions of life, the movements of philosophy and the thoughts of the people who shaped them.",
    ctaPrimary: "Read the essays",
    ctaSecondary: "Explore the themes",
    motto: "Guiding thought",
    featured: { eyebrow: "Selected essays", title: "Essays to think further", action: "All essays" },
    categories: {
      eyebrow: "Thematic worlds",
      title: "From antiquity to the present",
      description: "Philosophy can be explored historically – or along the questions that still drive it today.",
      action: "All themes",
      fieldsHeading: "Fundamental questions and disciplines",
    },
    philosophers: {
      eyebrow: "Featured",
      title: "Philosophers in portrait",
      description:
        "Life, work and central ideas – from conversations in the agora to the philosophy of the absurd.",
      action: "All philosophers",
    },
    quotes: { title: "Inspiring quotations", action: "To the collection" },
    latest: { eyebrow: "Latest essays", title: "Recently published", action: "To the archive" },
  },

  philosophyPage: {
    title: "Philosophy",
    description:
      "Eras, movements and fundamental questions of philosophy – from antiquity and the Enlightenment to existentialism and the present.",
    eyebrow: "Thematic worlds",
    lead: "Philosophy is not a finished doctrine but a conversation spanning millennia. You can enter it historically – through eras and movements – or along the great questions that still drive it today.",
    eras: {
      eyebrow: "Historical",
      title: "Eras and movements",
      description: "How thinking has changed over the course of history.",
    },
    fields: {
      eyebrow: "Systematic",
      title: "Disciplines and fundamental questions",
      description: "The questions asked across all eras.",
    },
  },

  categoryPage: {
    philosophers: { eyebrow: "Thinkers", title: "Philosophers" },
    articles: { eyebrow: "Essays", title: "Essays on this topic" },
    quotes: { eyebrow: "Quotations", title: "Voices on this topic" },
    empty: "Portraits and essays on this topic are currently in preparation.",
    moreEras: "Other eras",
    moreFields: "Other disciplines",
  },

  philosophersPage: {
    title: "Philosophers",
    description:
      "Portraits of major philosophers: dates, biography, philosophical orientation, central ideas and principal works.",
    eyebrow: "Portraits",
    lead: "People who asked questions we are still thinking about today. In chronological order – from the agora of ancient Athens to the debates of the twentieth century.",
  },

  philosopherPage: {
    born: "Born",
    died: "Died",
    orientation: "Orientation",
    categories: "Topics",
    life: "Life",
    keyIdeas: "Central ideas",
    works: "Principal works",
    quotes: "Quotations",
    articles: "Essays",
  },

  articlesPage: {
    title: "Essays",
    description:
      "Essays and articles on philosophy, knowledge, ethics and the meaning of life – clearly written and properly sourced.",
    eyebrow: "Essays & articles",
    lead: "Longer pieces for reflection: on individual thinkers, on concepts that shape our lives, and on questions that have no quick answers.",
    allArticles: "All essays",
    categories: "Categories",
    tags: "Keywords",
  },

  articlePage: {
    philosophers: "Philosophers in this essay",
    tags: "Keywords",
    readMore: "Read more",
  },

  quotesPage: {
    title: "Quotations",
    description:
      "Philosophical quotations from Socrates to Camus – each with a precise source and a note on whether it is the original wording or a translation.",
    eyebrow: "Collection",
    lead: "Words that invite reflection – exactly as they have been handed down. Every quotation is referenced by work and passage.",
    legend: {
      original: {
        term: "Original wording",
        description: "Quoted from the source in its original language; the spelling of older German texts has been cautiously modernised.",
      },
      editorial: {
        term: "Editorial translation",
        description: "Our own translation from the original language – the original wording is always shown alongside.",
      },
    },
    byPhilosopher: "Quotations by philosopher",
  },

  aboutPage: {
    title: "About",
    description:
      "What Denkwelten is, what it aims to achieve and the principles by which we write about philosophy.",
    eyebrow: "The project",
    heading: "About Denkwelten",
    lead: "Denkwelten is a digital magazine for philosophy – a quiet place online where questions matter more than headlines.",
    idea: {
      title: "The idea",
      paragraphs: [
        "Everyone philosophises – at the latest when they ask what makes a good life, whether we are free, or what remains after death. These questions are older than any science and yet never settled.",
        "Denkwelten aims to open a way into these questions: through essays that invite further thought, through portraits of the people who asked them, and through quotations that open whole worlds in a few words.",
      ],
    },
    goals: {
      title: "What we want",
      items: [
        "To encourage independent thinking rather than offer ready-made opinions.",
        "To make philosophical movements and their connections understandable – from antiquity to the present.",
        "To make the thoughts of great philosophers accessible in the original and in context.",
        "To show that old questions demand new answers in our time.",
      ],
    },
    principles: {
      title: "Our principles",
      items: [
        {
          title: "Sourced, not asserted",
          text: "Quotations appear only with work and passage. Where we translate, we say so – and show the original wording. We point out common misattributions.",
        },
        {
          title: "Clear, not simplified",
          text: "Philosophy should be accessible without prior knowledge. We explain concepts instead of presupposing them – without flattening the ideas.",
        },
        {
          title: "Open to disagreement",
          text: "We present positions, not certainties. For us, a good text does not end with an answer but with a better question.",
        },
        {
          title: "Transparent",
          text: "Texts written by the editors are labelled as such, so it is always clear what is source and what is interpretation.",
        },
      ],
    },
    outlook: {
      title: "A beginning",
      text: "Denkwelten is growing. Step by step, more essays, portraits, reading recommendations and thematic worlds will be added – among them medieval philosophy and the questions of consciousness and identity.",
      action: "To the essays",
    },
  },

  notFound: {
    eyebrow: "Error 404",
    title: "This page has not yet been thought.",
    text: "Perhaps it never existed, perhaps it has moved. Either way, a good occasion to take a different path.",
    suggestions: "Suggestions",
    home: "To the home page",
    articles: "Read the essays",
    philosophy: "Explore the themes",
  },
};
