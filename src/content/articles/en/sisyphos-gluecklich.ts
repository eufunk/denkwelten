import type { Article } from "@/types";

export const sisyphosGluecklich: Article = {
  slug: "sisyphos-gluecklich",
  locale: "en",
  editorial: {
    isSample: true,
    unreviewedTranslation: true,
    note: "Sample essay written by the editors. Quotations are sourced; translations from French are editorial.",
  },
  title: "Sisyphus, Happy",
  subtitle: "Albert Camus and the question of how to live without ultimate answers",
  excerpt:
    "A man rolls a stone uphill, and it rolls back down again and again. Camus turns this image of futility into a philosophy of dignity.",
  publishedAt: "2026-12-08",
  author: { name: "Denkwelten editorial team" },
  categories: ["existenzphilosophie", "sinn-des-lebens"],
  tags: ["The absurd", "Revolt", "Question of meaning"],
  philosophers: ["albert-camus"],
  featured: true,
  body: [
    {
      type: "paragraph",
      text: "The gods had condemned Sisyphus to roll a boulder ceaselessly up a mountain, from whose summit the stone would fall back down of its own weight. It seems hard to imagine a more terrible punishment: labour without goal, effort without end, repetition without meaning.",
    },
    {
      type: "paragraph",
      text: "Yet Albert Camus does not begin his 1942 essay “The Myth of Sisyphus” with this myth, but with a sober observation about philosophy itself.",
    },
    {
      type: "quote",
      text: "To judge whether or not life is worth living is to answer the fundamental question of philosophy.",
      attribution: "Albert Camus",
      source: { work: "The Myth of Sisyphus", year: "1942" },
    },
    { type: "heading", text: "What the absurd is" },
    {
      type: "paragraph",
      text: "For Camus, the absurd arises neither from the world alone nor from the human being alone. It arises from their encounter: human beings demand clarity, unity, meaning – and the world answers with silence. This mismatch cannot be resolved without denying one of its two poles.",
    },
    {
      type: "paragraph",
      text: "Camus examines the usual escape routes. One can take refuge in a hope that points beyond this world. One can give up. He considers both to be evasions. His own answer is: to endure the absurd consciously, without glossing over it.",
    },
    { type: "heading", text: "The moment of descent" },
    {
      type: "paragraph",
      text: "Camus is particularly interested in the moment when Sisyphus walks back down into the valley after the stone. In this pause he becomes aware of his situation. Precisely this awareness, which ought to constitute his torment, makes him superior according to Camus: he knows his fate, and he accepts it without submitting to it.",
    },
    {
      type: "quote",
      text: "The very struggle, upwards to the summits, suffices to fill a human heart. One must imagine Sisyphus happy.",
      attribution: "Albert Camus",
      source: { work: "The Myth of Sisyphus", year: "1942", locator: "conclusion" },
    },
    {
      type: "paragraph",
      text: "This happiness is not a state of contentment but an attitude. It consists in leading one's own life with open eyes – in recognising the stone as one's own.",
    },
    { type: "heading", text: "From solitude to solidarity" },
    {
      type: "paragraph",
      text: "In his later work “The Rebel” (1951), Camus develops the thought further. Whoever revolts against injustice does not do so for themselves alone. In revolt, the individual discovers something they share with others. Camus sums this up in a deliberate variation on Descartes' famous sentence: “I rebel – therefore we exist.”",
    },
    {
      type: "paragraph",
      text: "Thus a philosophy of futility becomes an ethics of measure and humanity. For Camus, the meaning of life is not lying somewhere waiting to be found. But there is a way of living that withstands the absence of this meaning – and finds its dignity in doing so.",
    },
  ],
  sources: [
    { author: "Albert Camus", work: "The Myth of Sisyphus", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
    { author: "Albert Camus", work: "The Rebel", originalTitle: "L'Homme révolté", year: "1951" },
  ],
};
