import type { Article } from "@/types";

export const amAnfangStehtDasStaunen: Article = {
  slug: "am-anfang-steht-das-staunen",
  locale: "en",
  editorial: {
    isSample: true,
    unreviewedTranslation: true,
    note: "Sample essay written by the editors. Quotations are sourced.",
  },
  title: "In the Beginning Is Wonder",
  subtitle: "Why Plato and Aristotle saw the origin of philosophy in a feeling",
  excerpt:
    "Not doubt, not curiosity, but wonder was regarded in antiquity as the beginning of philosophy. What does that mean – and is it still true?",
  publishedAt: "2026-11-04",
  author: { name: "Denkwelten editorial team" },
  categories: ["antike", "erkenntnistheorie"],
  tags: ["Wonder", "Origin of philosophy", "Knowledge"],
  philosophers: ["platon", "aristoteles", "sokrates"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "Where does philosophy begin? One might think: with a question, a problem, a contradiction. The two most influential thinkers of antiquity give a surprisingly different answer. For them, philosophy begins not with a method but with a state of mind – wonder.",
    },
    {
      type: "quote",
      text: "For this is above all the condition of a philosopher: wonder. There is no other beginning of philosophy than this.",
      attribution: "Plato",
      source: { work: "Theaetetus", locator: "155d" },
    },
    {
      type: "paragraph",
      text: "In the dialogue Theaetetus, Socrates speaks these words to a young mathematician who has just noticed that seemingly simple questions make his head spin. For Socrates, this dizziness is no sign of failure. It shows that someone has begun to find the self-evident no longer self-evident.",
    },
    { type: "heading", text: "From puzzle to inquiry" },
    {
      type: "paragraph",
      text: "Aristotle, Plato's pupil, takes up the thought at the beginning of his Metaphysics and gives it a turn of his own. People, he writes, began to philosophise out of wonder – first about obvious puzzles, then gradually about greater ones, such as the phenomena of the heavens and the origin of the whole.",
    },
    {
      type: "quote",
      text: "For it is through wonder that people begin to philosophise, now as at the very first.",
      attribution: "Aristotle",
      source: { work: "Metaphysics", locator: "I 2, 982b12–13" },
    },
    {
      type: "paragraph",
      text: "For Aristotle, wonder is the starting point of a path that is meant to end in knowledge. Whoever wonders notices that they do not understand something. And whoever notices their ignorance begins to search. At the end of this path, ideally, stands insight into the causes – and with it the original wonder disappears.",
    },
    { type: "heading", text: "Two ways of wondering" },
    {
      type: "paragraph",
      text: "Here a subtle but momentous difference emerges. One can understand wonder as a transitional stage, an impulse that is overcome by knowledge. But one can also understand it as a basic attitude that always accompanies thinking: as a readiness to let the world surprise us, even when we know a great deal about it.",
    },
    {
      type: "list",
      items: [
        "Wonder as impulse: it sets the inquiry in motion and ends with the explanation.",
        "Wonder as attitude: it persists and keeps thinking open to what cannot be explained.",
      ],
    },
    {
      type: "paragraph",
      text: "Perhaps philosophy needs both. Without the will to explain, wonder would remain a mere feeling. But without the ability to wonder, knowledge would become complacent – and stop asking questions.",
    },
    { type: "heading", text: "And today?" },
    {
      type: "paragraph",
      text: "In a world in which almost every question finds an answer within seconds, wonder seems almost old-fashioned. But that is precisely why it is worth looking back. The ancient thinkers remind us that answers only mean something when a genuine question preceded them – and that a genuine question begins at the moment when the familiar becomes strange to us.",
    },
  ],
  sources: [
    { author: "Plato", work: "Theaetetus", locator: "155d" },
    { author: "Aristotle", work: "Metaphysics", locator: "Book I, ch. 1–2" },
  ],
};
