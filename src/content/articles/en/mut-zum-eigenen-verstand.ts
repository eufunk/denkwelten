import type { Article } from "@/types";

export const mutZumEigenenVerstand: Article = {
  slug: "mut-zum-eigenen-verstand",
  locale: "en",
  editorial: {
    isSample: true,
    unreviewedTranslation: true,
    note: "Sample essay written by the editors. Kant is quoted in an editorial translation from the German.",
  },
  title: "The Courage to Use Your Own Understanding",
  subtitle: "What Kant's answer to the question “What is Enlightenment?” can mean today",
  excerpt:
    "In 1784 Immanuel Kant formulated the motto of an era. His short essay is not a historical footnote but a challenge to every present.",
  publishedAt: "2026-11-20",
  author: { name: "Denkwelten editorial team" },
  categories: ["aufklaerung", "gesellschaft-und-politik", "erkenntnistheorie"],
  tags: ["Maturity", "Reason", "The public sphere"],
  philosophers: ["immanuel-kant"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "In December 1784 an essay of just a few pages appeared in the Berlinische Monatsschrift. Its author, the Königsberg professor Immanuel Kant, answered a question that had previously been raised in the journal: what actually is enlightenment?",
    },
    {
      type: "quote",
      text: "Enlightenment is the human being's exit from their self-incurred immaturity. Immaturity is the inability to use one's own understanding without the guidance of another.",
      attribution: "Immanuel Kant",
      source: { work: "An Answer to the Question: What Is Enlightenment?", year: "1784", locator: "AA VIII, 35" },
    },
    { type: "heading", text: "Self-incurred – an uncomfortable word" },
    {
      type: "paragraph",
      text: "Kant does not speak of an immaturity imposed on us from outside but of a self-incurred one. It is self-incurred when its cause lies not in a lack of understanding but in a lack of resolution and courage to use it without guidance.",
    },
    {
      type: "paragraph",
      text: "This is an uncomfortable thought. It says that it is comfortable to be immature: whoever has a book that has understanding for them, a pastor who has a conscience for them, a doctor who judges their diet for them, need not, as Kant puts it in substance, trouble themselves.",
    },
    {
      type: "quote",
      text: "Sapere aude! Have the courage to use your own understanding! – that, then, is the motto of enlightenment.",
      attribution: "Immanuel Kant",
      source: { work: "An Answer to the Question: What Is Enlightenment?", year: "1784", locator: "AA VIII, 35" },
    },
    { type: "heading", text: "The public use of reason" },
    {
      type: "paragraph",
      text: "For Kant, enlightenment is less a matter of individual geniuses than a shared process. What matters is the freedom “to make public use of one's reason in all matters” – that is, to argue before the public as a scholar, to criticise and to examine objections.",
    },
    {
      type: "paragraph",
      text: "Kant distinguishes this public use from the private use someone makes of reason in an office or function. There one may and must abide by rules. But no one should be prevented from discussing these rules in public.",
    },
    { type: "heading", text: "An enlightened age?" },
    {
      type: "paragraph",
      text: "Do we live in an enlightened age, Kant asks at the end, and answers: no, but we do live in an age of enlightenment. The distinction matters. Enlightenment is not a state that one reaches and then possesses, but a task that every generation must take up anew.",
    },
    {
      type: "list",
      items: [
        "Where do we leave judging to others, even though we could do it ourselves?",
        "Which comforts keep us from developing a position of our own?",
        "How do we create public spaces in which arguments count?",
      ],
    },
    {
      type: "paragraph",
      text: "These questions have lost none of their urgency. On the contrary: in a world full of recommendations, rankings and automated answers, the courage to use one's own understanding is perhaps more important than ever.",
    },
  ],
  sources: [
    {
      author: "Immanuel Kant",
      work: "An Answer to the Question: What Is Enlightenment?",
      year: "1784",
      locator: "Berlinische Monatsschrift, December 1784; AA VIII, 33–42",
    },
  ],
};
