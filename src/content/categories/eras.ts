import type { CategoryEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

/** Epochen und Strömungen. Einführungstexte redaktionell formuliert. */
export const eras: CategoryEntry[] = [
  {
    slug: "antike",
    kind: "era",
    order: 1,
    text: {
      de: {
        editorial: sample,
        title: "Antike Philosophie",
        period: "ca. 600 v. Chr. – 529 n. Chr.",
        guidingQuestion: "Woraus besteht die Welt – und wie soll der Mensch in ihr leben?",
        summary:
          "Von den Vorsokratikern über Sokrates, Platon und Aristoteles bis zu Stoa und Epikureismus: die Geburt des begründenden Denkens im antiken Griechenland und Rom.",
        introduction: [
          "Die Philosophie beginnt dort, wo Menschen sich mit mythischen Erklärungen nicht mehr zufriedengeben. Die frühen griechischen Denker fragten nach dem Urgrund aller Dinge und suchten ihn in Wasser, Luft, Zahl oder Werden.",
          "Mit Sokrates wendet sich das Denken dem Menschen selbst zu: Was ist Tugend, was Gerechtigkeit, was ein gelingendes Leben? Platon und Aristoteles entwerfen daraus umfassende Systeme, die das abendländische Denken bis heute prägen.",
          "Die hellenistischen Schulen – Stoa, Epikureismus, Skepsis – verstehen Philosophie schließlich als Lebenskunst: als Übung, die zu Gelassenheit und innerer Freiheit führen soll.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Ancient Philosophy",
        period: "c. 600 BC – AD 529",
        guidingQuestion: "What is the world made of – and how should we live in it?",
        summary:
          "From the Presocratics through Socrates, Plato and Aristotle to Stoicism and Epicureanism: the birth of reasoned thought in ancient Greece and Rome.",
        introduction: [
          "Philosophy begins where people are no longer satisfied with mythical explanations. The early Greek thinkers asked about the first principle of all things and sought it in water, air, number or becoming.",
          "With Socrates, thought turns to the human being: What is virtue, what is justice, what is a good life? Plato and Aristotle develop comprehensive systems from these questions that shape Western thought to this day.",
          "The Hellenistic schools – Stoicism, Epicureanism, Scepticism – finally understand philosophy as an art of living: a practice meant to lead to equanimity and inner freedom.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Античная философия",
        period: "ок. 600 до н. э. – 529 н. э.",
        guidingQuestion: "Из чего состоит мир – и как человеку в нём жить?",
        summary:
          "От досократиков через Сократа, Платона и Аристотеля к стоицизму и эпикурейству: рождение рационального мышления в Древней Греции и Риме.",
        introduction: [
          "Философия начинается там, где людей перестают удовлетворять мифологические объяснения. Ранние греческие мыслители искали первоначало всех вещей – в воде, воздухе, числе или становлении.",
          "С Сократом мысль обращается к самому человеку: что такое добродетель, что такое справедливость, что такое достойная жизнь? Платон и Аристотель создают на этой основе всеобъемлющие системы, которые определяют западное мышление по сей день.",
          "Эллинистические школы – стоицизм, эпикурейство, скептицизм – понимают философию как искусство жизни: упражнение, ведущее к невозмутимости и внутренней свободе.",
        ],
      },
    },
  },
  {
    slug: "mittelalter",
    kind: "era",
    order: 2,
    text: {
      de: {
        editorial: sample,
        title: "Mittelalterliche Philosophie",
        period: "ca. 400 – 1500",
        guidingQuestion: "Wie verhalten sich Glaube und Vernunft zueinander?",
        summary:
          "Von Augustinus über Anselm von Canterbury bis Thomas von Aquin: das Ringen um die Vereinbarkeit von Offenbarung und vernünftiger Erkenntnis.",
        introduction: [
          "Das Mittelalter gilt oft zu Unrecht als dunkle Zwischenzeit. Tatsächlich entstehen hier präzise Begriffsarbeit, kunstvolle Argumentationsformen und die ersten Universitäten.",
          "Jüdische, christliche und islamische Denker übernehmen das Erbe der Antike – insbesondere Aristoteles – und fragen, wie es sich mit den Lehren ihrer Religionen verbinden lässt.",
          "Debatten wie der Universalienstreit, also die Frage, ob Allgemeinbegriffe eine eigene Wirklichkeit besitzen, wirken bis in die heutige Sprachphilosophie nach.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Medieval Philosophy",
        period: "c. 400 – 1500",
        guidingQuestion: "How are faith and reason related?",
        summary:
          "From Augustine through Anselm of Canterbury to Thomas Aquinas: the struggle to reconcile revelation with rational knowledge.",
        introduction: [
          "The Middle Ages are often wrongly regarded as a dark interlude. In fact, this period produced precise conceptual work, sophisticated forms of argument and the first universities.",
          "Jewish, Christian and Islamic thinkers took up the legacy of antiquity – Aristotle in particular – and asked how it could be reconciled with the teachings of their religions.",
          "Debates such as the problem of universals – the question of whether general concepts have a reality of their own – still resonate in today's philosophy of language.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Средневековая философия",
        period: "ок. 400 – 1500",
        guidingQuestion: "Как соотносятся вера и разум?",
        summary:
          "От Августина через Ансельма Кентерберийского к Фоме Аквинскому: стремление согласовать откровение и разумное познание.",
        introduction: [
          "Средневековье часто несправедливо считают тёмным промежутком. На самом деле именно тогда возникают точная работа с понятиями, искусные формы аргументации и первые университеты.",
          "Иудейские, христианские и исламские мыслители принимают наследие Античности – прежде всего Аристотеля – и спрашивают, как соединить его с учениями своих религий.",
          "Такие споры, как спор об универсалиях – вопрос о том, обладают ли общие понятия собственной реальностью, – отзываются и в современной философии языка.",
        ],
      },
    },
  },
  {
    slug: "aufklaerung",
    kind: "era",
    order: 3,
    text: {
      de: {
        editorial: sample,
        title: "Aufklärung",
        period: "ca. 1680 – 1800",
        guidingQuestion: "Was darf der Mensch aus eigener Vernunft erkennen und entscheiden?",
        summary:
          "Das Zeitalter der Kritik: Vernunft, Mündigkeit und Menschenrechte werden zu Leitbegriffen – von Locke und Hume bis zu Kant.",
        introduction: [
          "Die Aufklärung stellt Autoritäten unter Begründungspflicht. Weder Tradition noch Kirche noch Krone sollen fraglos gelten; maßgeblich ist, was sich vor der Vernunft rechtfertigen lässt.",
          "Zugleich fragen die Denker dieser Zeit nach den Grenzen der Vernunft selbst. Immanuel Kant unternimmt es, systematisch zu bestimmen, was wir wissen können, was wir tun sollen und was wir hoffen dürfen.",
          "Viele Grundlagen moderner Demokratien – Gewaltenteilung, Grundrechte, Toleranz – haben hier ihre philosophischen Wurzeln.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "The Enlightenment",
        period: "c. 1680 – 1800",
        guidingQuestion: "What may we know and decide by our own reason?",
        summary:
          "The age of critique: reason, maturity and human rights become guiding concepts – from Locke and Hume to Kant.",
        introduction: [
          "The Enlightenment obliges authorities to justify themselves. Neither tradition nor church nor crown is to be accepted unquestioned; what counts is what can be justified before reason.",
          "At the same time, the thinkers of this era ask about the limits of reason itself. Immanuel Kant sets out to determine systematically what we can know, what we ought to do and what we may hope.",
          "Many foundations of modern democracies – the separation of powers, fundamental rights, tolerance – have their philosophical roots here.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Просвещение",
        period: "ок. 1680 – 1800",
        guidingQuestion: "Что человек вправе познавать и решать собственным разумом?",
        summary:
          "Век критики: разум, совершеннолетие и права человека становятся ключевыми понятиями – от Локка и Юма до Канта.",
        introduction: [
          "Просвещение требует от авторитетов обоснования. Ни традиция, ни церковь, ни корона не должны приниматься без вопросов; решающим становится то, что можно оправдать перед разумом.",
          "Вместе с тем мыслители этой эпохи спрашивают о границах самого разума. Иммануил Кант берётся систематически определить, что мы можем знать, что мы должны делать и на что мы смеем надеяться.",
          "Многие основы современных демократий – разделение властей, основные права, терпимость – имеют здесь свои философские корни.",
        ],
      },
    },
  },
  {
    slug: "existenzphilosophie",
    kind: "era",
    order: 4,
    text: {
      de: {
        editorial: sample,
        title: "Existenzphilosophie",
        period: "19. – 20. Jahrhundert",
        guidingQuestion: "Wie lässt sich ein Leben führen, für das es keine vorgegebene Bedeutung gibt?",
        summary:
          "Von Kierkegaard über Nietzsche bis zu Sartre, Beauvoir und Camus: das Denken des einzelnen, konkreten Menschen in Freiheit, Angst und Verantwortung.",
        introduction: [
          "Die Existenzphilosophie setzt nicht beim Allgemeinen an, sondern beim Einzelnen, der sein Leben führen muss, ohne dass ihm jemand die Entscheidung abnehmen kann.",
          "Themen wie Angst, Freiheit, Endlichkeit und Verantwortung rücken ins Zentrum. Der Mensch erscheint als ein Wesen, das sich selbst erst entwirft.",
          "Unter diese Überschrift fallen sehr unterschiedliche Positionen – manche ihrer wichtigsten Vertreter, darunter Albert Camus, lehnten das Etikett „Existentialismus“ für sich ausdrücklich ab.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Existential Philosophy",
        period: "19th – 20th century",
        guidingQuestion: "How can one lead a life for which there is no given meaning?",
        summary:
          "From Kierkegaard and Nietzsche to Sartre, Beauvoir and Camus: thinking about the individual, concrete human being in freedom, anxiety and responsibility.",
        introduction: [
          "Existential philosophy does not start from the universal but from the individual who must lead their own life without anyone being able to make the decision for them.",
          "Themes such as anxiety, freedom, finitude and responsibility move to the centre. The human being appears as a being that first has to project itself.",
          "Very different positions fall under this heading – some of its most important representatives, Albert Camus among them, explicitly rejected the label “existentialism” for themselves.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Философия существования",
        period: "XIX – XX века",
        guidingQuestion: "Как прожить жизнь, у которой нет заранее заданного смысла?",
        summary:
          "От Кьеркегора и Ницше до Сартра, Бовуар и Камю: мысль об отдельном, конкретном человеке – в свободе, страхе и ответственности.",
        introduction: [
          "Философия существования исходит не из всеобщего, а из отдельного человека, который должен прожить свою жизнь сам: никто не может принять решение за него.",
          "В центр выходят такие темы, как страх, свобода, конечность и ответственность. Человек предстаёт существом, которое лишь создаёт себя само.",
          "Под этим названием объединяются очень разные позиции – некоторые из важнейших их представителей, в том числе Альбер Камю, прямо отказывались называть себя «экзистенциалистами».",
        ],
      },
    },
  },
  {
    slug: "moderne",
    kind: "era",
    order: 5,
    text: {
      de: {
        editorial: sample,
        title: "Moderne Philosophie",
        period: "19. Jahrhundert – Gegenwart",
        guidingQuestion: "Was bleibt von Wahrheit, Moral und Subjekt nach dem Ende der großen Gewissheiten?",
        summary:
          "Von der Kritik der Metaphysik im 19. Jahrhundert über Phänomenologie und analytische Philosophie bis zu den Debatten der Gegenwart.",
        introduction: [
          "Mit dem 19. Jahrhundert geraten die großen Systeme ins Wanken. Denker wie Nietzsche fragen, welche Bedürfnisse und Machtverhältnisse sich hinter unseren Begriffen von Wahrheit und Moral verbergen.",
          "Im 20. Jahrhundert verzweigt sich die Philosophie: Die Phänomenologie beschreibt die Strukturen des Erlebens, die analytische Philosophie untersucht Sprache und Logik, die Kritische Theorie die Gesellschaft.",
          "Heute stellen Wissenschaft, Technik und globale Krisen neue Fragen – etwa nach künstlicher Intelligenz, Verantwortung gegenüber künftigen Generationen oder der Natur des Bewusstseins.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Modern Philosophy",
        period: "19th century – present",
        guidingQuestion: "What remains of truth, morality and the self after the end of the great certainties?",
        summary:
          "From the critique of metaphysics in the 19th century through phenomenology and analytic philosophy to the debates of the present.",
        introduction: [
          "In the 19th century the great systems begin to falter. Thinkers such as Nietzsche ask which needs and power relations lie hidden behind our concepts of truth and morality.",
          "In the 20th century philosophy branches out: phenomenology describes the structures of experience, analytic philosophy examines language and logic, critical theory examines society.",
          "Today science, technology and global crises raise new questions – about artificial intelligence, responsibility towards future generations or the nature of consciousness.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Философия Нового и Новейшего времени",
        period: "XIX век – наши дни",
        guidingQuestion: "Что остаётся от истины, морали и субъекта после конца великих достоверностей?",
        summary:
          "От критики метафизики в XIX веке через феноменологию и аналитическую философию к спорам современности.",
        introduction: [
          "В XIX веке великие системы начинают шататься. Такие мыслители, как Ницше, спрашивают, какие потребности и отношения власти скрываются за нашими понятиями истины и морали.",
          "В XX веке философия разветвляется: феноменология описывает структуры переживания, аналитическая философия исследует язык и логику, критическая теория – общество.",
          "Сегодня наука, техника и глобальные кризисы ставят новые вопросы – об искусственном интеллекте, об ответственности перед будущими поколениями или о природе сознания.",
        ],
      },
    },
  },
];
