import type { Article } from "@/types";

export const nachDemTodGottes: Article = {
  slug: "nach-dem-tod-gottes",
  locale: "en",
  editorial: {
    isSample: true,
    unreviewedTranslation: true,
    note: "Sample essay written by the editors. Nietzsche is quoted in an editorial translation from the German.",
  },
  title: "After the Death of God",
  subtitle: "Nietzsche's most famous formula – and why it is no announcement of victory",
  excerpt:
    "“God is dead” is one of the most quoted sentences in philosophy. Read in context, it is less a provocation than a disquieting diagnosis.",
  publishedAt: "2026-12-01",
  author: { name: "Denkwelten editorial team" },
  categories: ["moderne", "metaphysik", "sinn-des-lebens"],
  tags: ["Nihilism", "Values", "Religion"],
  philosophers: ["friedrich-nietzsche"],
  body: [
    {
      type: "paragraph",
      text: "Hardly any sentence in the history of philosophy has been written on so many posters, T-shirts and walls as this one. And hardly any is so often misunderstood. For whoever reads it merely as an atheist slogan overlooks the scene in which Nietzsche has it spoken.",
    },
    { type: "heading", text: "The scene in the marketplace" },
    {
      type: "paragraph",
      text: "In section 125 of “The Gay Science” (1882), a “madman” runs into the marketplace in the bright morning with a lantern, crying that he is looking for God. The bystanders, who themselves do not believe in God, laugh at him. Then he leaps into their midst.",
    },
    {
      type: "quote",
      text: "God is dead! God remains dead! And we have killed him!",
      attribution: "Friedrich Nietzsche",
      source: { work: "The Gay Science", year: "1882", locator: "§ 125" },
    },
    {
      type: "paragraph",
      text: "It is remarkable who is being mocked here: not the believers, but the unbelievers who have not grasped what their unbelief means. The madman finally realises that he has come too early. The event has happened, but its significance has not yet reached people.",
    },
    { type: "heading", text: "What disappears with God" },
    {
      type: "paragraph",
      text: "Nietzsche is not concerned with a proof of God's existence or its refutation. He is concerned with a cultural diagnosis: belief in God has lost its binding force in Europe. With it, however, the values that rested on this belief also begin to falter – ideas of truth, of good and evil, of a meaning in history.",
    },
    {
      type: "paragraph",
      text: "Nietzsche calls the danger he sees in this nihilism: the condition in which the highest values devalue themselves and nothing takes their place. Human beings lose their orientation without at first noticing it.",
    },
    { type: "heading", text: "A task, not an answer" },
    {
      type: "paragraph",
      text: "Nietzsche's work can be read as an attempt to respond to this situation without falling back into old certainties. The formula “Become who you are”, which he takes from the Greek poet Pindar, points the way: when no order any longer prescribes who we should be, shaping one's own life becomes the task.",
    },
    {
      type: "quote",
      text: "If one has one's own why? of life, one can get along with almost any how?",
      attribution: "Friedrich Nietzsche",
      source: { work: "Twilight of the Idols", year: "1889", locator: "Maxims and Arrows, 12" },
    },
    {
      type: "paragraph",
      text: "Whether Nietzsche's answers are convincing remains disputed to this day. What is indisputable, however, is the sharpness of his question: on what do we ground our values when no beyond guarantees them any longer? Almost every philosophy after him has grappled with this question.",
    },
  ],
  sources: [
    { author: "Friedrich Nietzsche", work: "The Gay Science", year: "1882", locator: "§§ 125, 270" },
    { author: "Friedrich Nietzsche", work: "Twilight of the Idols", year: "1889", locator: "Maxims and Arrows, 12" },
  ],
};
