import type { Article } from "@/types";

export const eineSchwalbeMachtNochKeinenFruehling: Article = {
  slug: "eine-schwalbe-macht-noch-keinen-fruehling",
  locale: "en",
  editorial: {
    isSample: true,
    unreviewedTranslation: true,
    note: "Sample essay written by the editors. Translations from ancient Greek are editorial.",
  },
  title: "One Swallow Does Not Make a Spring",
  subtitle: "Aristotle on the flourishing life",
  excerpt:
    "What is happiness? For Aristotle not a fleeting feeling but the shape of an entire life. An introduction to the ethics of eudaimonia.",
  publishedAt: "2026-11-12",
  author: { name: "Denkwelten editorial team" },
  categories: ["antike", "ethik", "sinn-des-lebens"],
  tags: ["Eudaimonia", "Virtue", "Happiness"],
  philosophers: ["aristoteles"],
  body: [
    {
      type: "paragraph",
      text: "Everyone wants to be happy – on that, Aristotle thinks, most people agree. What is disputed is only what this happiness consists in. Some seek it in pleasure, others in honour, still others in wealth. The Nicomachean Ethics begins by examining these answers.",
    },
    { type: "heading", text: "The end of all ends" },
    {
      type: "paragraph",
      text: "Everything we do, we do for the sake of some end. We earn money to buy something; we buy in order to live well. Somewhere this chain must end – with a good that we pursue for its own sake and never merely as a means to something else. Aristotle calls this highest good eudaimonia, a word that “happiness” translates only imperfectly. Perhaps more apt is: the flourishing life.",
    },
    { type: "heading", text: "The function of the human being" },
    {
      type: "paragraph",
      text: "To determine what this flourishing consists in, Aristotle asks what is distinctive of human beings. A flute player is good when he plays the flute well. But what is the characteristic activity of a human being? His answer: the activity of the soul in accordance with reason. A life flourishes when this activity is exercised excellently – that is, in accordance with virtue.",
    },
    {
      type: "quote",
      text: "For one swallow does not make a spring, nor does a single day. Likewise, one day or a short time does not make anyone blessed and happy.",
      attribution: "Aristotle",
      source: { work: "Nicomachean Ethics", locator: "I, 1098a18–20" },
    },
    {
      type: "paragraph",
      text: "The famous comparison makes it clear: eudaimonia is not a mood that comes and goes. It shows itself only over a whole life – just as a single bird does not yet herald a season.",
    },
    { type: "heading", text: "Virtue as habit" },
    {
      type: "paragraph",
      text: "According to Aristotle, virtues of character arise neither by nature nor through instruction alone, but through habituation. One becomes just by acting justly; brave by acting bravely. Ethics here is less a theory than a practice that has to be trained.",
    },
    {
      type: "list",
      items: [
        "Courage lies between cowardice and recklessness.",
        "Generosity lies between meanness and extravagance.",
        "The right mean depends on the person and the situation – it requires judgement.",
      ],
    },
    {
      type: "paragraph",
      text: "Aristotle calls this judgement phronesis, practical wisdom. It cannot be captured in rules that one would merely have to apply. It grows with experience – and this makes it understandable why a good life takes time.",
    },
    { type: "heading", text: "Happiness among others" },
    {
      type: "paragraph",
      text: "Finally, for Aristotle the flourishing life is not a solitary project. He devotes two entire books of the Nicomachean Ethics to friendship, and in the Politics he calls the human being a creature naturally disposed to community. Whoever asks about happiness is always also asking about others.",
    },
  ],
  sources: [
    { author: "Aristotle", work: "Nicomachean Ethics", locator: "Books I–II, VIII–IX" },
    { author: "Aristotle", work: "Politics", locator: "I 2, 1253a" },
  ],
};
