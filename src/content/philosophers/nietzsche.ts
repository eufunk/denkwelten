import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const nietzsche: PhilosopherEntry = {
  slug: "friedrich-nietzsche",
  originalName: "Friedrich Wilhelm Nietzsche",
  born: { year: 1844, isoDate: "1844-10-15" },
  died: { year: 1900, isoDate: "1900-08-25" },
  era: "moderne",
  categories: ["existenzphilosophie", "ethik", "metaphysik", "sinn-des-lebens"],
  text: {
    de: {
      editorial: sample,
      name: "Friedrich Nietzsche",
      birthPlace: "Röcken",
      deathPlace: "Weimar",
      orientation: "Moderne · Kulturkritik · Lebensphilosophie",
      summary:
        "Philologe, Kulturkritiker und Stilist, der die Grundlagen von Moral, Religion und Wahrheit radikal befragte.",
      biography: [
        "Friedrich Nietzsche wuchs in einem protestantischen Pfarrhaus auf und studierte klassische Philologie. Bereits 1869, mit 24 Jahren, wurde er Professor in Basel.",
        "Krankheit zwang ihn 1879, die Professur aufzugeben. In den folgenden zehn Jahren lebte er als freier Schriftsteller, meist in Pensionen in der Schweiz, Italien und Südfrankreich, und schrieb in rascher Folge seine Hauptwerke.",
        "Anfang 1889 brach Nietzsche in Turin geistig zusammen; er lebte danach bis zu seinem Tod in der Pflege seiner Mutter und seiner Schwester. Seine Schwester Elisabeth Förster-Nietzsche verwaltete den Nachlass und prägte – teils durch tendenziöse Editionen – die frühe Rezeption. Die kritische Gesamtausgabe von Colli und Montinari hat diese Verzerrungen weitgehend korrigiert.",
      ],
      keyIdeas: [
        {
          title: "Der Tod Gottes",
          text: "Die Formel beschreibt keinen Triumph, sondern eine Diagnose: Der europäische Glaube hat seine verbindliche Kraft verloren, und mit ihm geraten die darauf gegründeten Werte ins Wanken.",
        },
        {
          title: "Genealogie der Moral",
          text: "Moralische Begriffe haben eine Geschichte. Wer fragt, aus welchen Bedürfnissen und Machtverhältnissen sie entstanden sind, kann ihren Geltungsanspruch neu prüfen.",
        },
        {
          title: "Amor fati und Lebensbejahung",
          text: "Das eigene Leben nicht nur zu ertragen, sondern es so zu bejahen, dass man es unverändert wieder wollen könnte – das ist Nietzsches Gegenentwurf zum Nihilismus.",
        },
      ],
      works: [
        { title: "Die Geburt der Tragödie", year: "1872" },
        { title: "Die fröhliche Wissenschaft", year: "1882" },
        { title: "Also sprach Zarathustra", year: "1883–1885" },
        { title: "Jenseits von Gut und Böse", year: "1886" },
        { title: "Zur Genealogie der Moral", year: "1887" },
        { title: "Götzen-Dämmerung", year: "1889" },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Friedrich Nietzsche",
      birthPlace: "Röcken",
      deathPlace: "Weimar",
      orientation: "Modernity · Cultural critique · Philosophy of life",
      summary:
        "Philologist, cultural critic and stylist who radically questioned the foundations of morality, religion and truth.",
      biography: [
        "Friedrich Nietzsche grew up in a Protestant parsonage and studied classical philology. As early as 1869, at the age of 24, he became a professor in Basel.",
        "Illness forced him to give up his professorship in 1879. For the next ten years he lived as an independent writer, mostly in boarding houses in Switzerland, Italy and southern France, and wrote his major works in quick succession.",
        "In early 1889 Nietzsche suffered a mental collapse in Turin; thereafter he lived in the care of his mother and his sister until his death. His sister Elisabeth Förster-Nietzsche administered his literary estate and shaped the early reception – partly through tendentious editions. The critical edition by Colli and Montinari has largely corrected these distortions.",
      ],
      keyIdeas: [
        {
          title: "The death of God",
          text: "The formula describes not a triumph but a diagnosis: European faith has lost its binding force, and with it the values founded upon it begin to falter.",
        },
        {
          title: "Genealogy of morality",
          text: "Moral concepts have a history. Whoever asks from which needs and power relations they arose can examine their claim to validity anew.",
        },
        {
          title: "Amor fati and the affirmation of life",
          text: "Not merely to endure one's own life but to affirm it so fully that one could will it again unchanged – this is Nietzsche's counter-proposal to nihilism.",
        },
      ],
      works: [
        { title: "The Birth of Tragedy", year: "1872" },
        { title: "The Gay Science", year: "1882" },
        { title: "Thus Spoke Zarathustra", year: "1883–1885" },
        { title: "Beyond Good and Evil", year: "1886" },
        { title: "On the Genealogy of Morality", year: "1887" },
        { title: "Twilight of the Idols", year: "1889" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Фридрих Ницше",
      birthPlace: "Рёккен",
      deathPlace: "Веймар",
      orientation: "Модерн · Критика культуры · Философия жизни",
      summary:
        "Филолог, критик культуры и стилист, радикально поставивший под вопрос основания морали, религии и истины.",
      biography: [
        "Фридрих Ницше вырос в доме протестантского пастора и изучал классическую филологию. Уже в 1869 году, в 24 года, он стал профессором в Базеле.",
        "Болезнь вынудила его в 1879 году оставить профессуру. Следующие десять лет он жил как свободный писатель, чаще всего в пансионах Швейцарии, Италии и Южной Франции, и в быстрой последовательности написал свои главные труды.",
        "В начале 1889 года в Турине у Ницше наступило психическое расстройство; после этого он до самой смерти жил на попечении матери и сестры. Сестра, Элизабет Фёрстер-Ницше, распоряжалась его наследием и определяла раннюю рецепцию – отчасти через тенденциозные издания. Критическое собрание сочинений Колли и Монтинари в значительной мере исправило эти искажения.",
      ],
      keyIdeas: [
        {
          title: "Смерть Бога",
          text: "Эта формула описывает не триумф, а диагноз: европейская вера утратила обязывающую силу, и вместе с ней шатаются основанные на ней ценности.",
        },
        {
          title: "Генеалогия морали",
          text: "У моральных понятий есть история. Тот, кто спрашивает, из каких потребностей и отношений власти они возникли, может заново проверить их притязание на значимость.",
        },
        {
          title: "Amor fati и утверждение жизни",
          text: "Не просто выносить собственную жизнь, а утверждать её так, чтобы можно было пожелать её снова без изменений, – таков ответ Ницше на нигилизм.",
        },
      ],
      works: [
        { title: "Рождение трагедии", year: "1872" },
        { title: "Весёлая наука", year: "1882" },
        { title: "Так говорил Заратустра", year: "1883–1885" },
        { title: "По ту сторону добра и зла", year: "1886" },
        { title: "К генеалогии морали", year: "1887" },
        { title: "Сумерки идолов", year: "1889" },
      ],
    },
  },
};
