import type { CategoryEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

/** Disziplinen und Grundfragen. Einführungstexte redaktionell formuliert. */
export const fields: CategoryEntry[] = [
  {
    slug: "erkenntnistheorie",
    kind: "field",
    order: 1,
    text: {
      de: {
        editorial: sample,
        title: "Erkenntnistheorie",
        guidingQuestion: "Was können wir wissen – und woher wissen wir, dass wir es wissen?",
        summary: "Die Lehre vom Wissen: Wahrnehmung und Vernunft, Gewissheit und Zweifel, Wahrheit und Rechtfertigung.",
        introduction: [
          "Die Erkenntnistheorie untersucht, was Wissen von bloßer Meinung unterscheidet. Seit Platons Dialog Theaitetos wird diskutiert, ob Wissen etwa als wahre, gut begründete Überzeugung verstanden werden kann.",
          "Zentrale Fragen lauten: Stammt unsere Erkenntnis aus der Erfahrung oder aus der Vernunft? Können wir der Wahrnehmung trauen? Gibt es überhaupt sicheres Wissen?",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Epistemology",
        guidingQuestion: "What can we know – and how do we know that we know it?",
        summary: "The theory of knowledge: perception and reason, certainty and doubt, truth and justification.",
        introduction: [
          "Epistemology examines what distinguishes knowledge from mere opinion. Since Plato's dialogue Theaetetus, philosophers have debated whether knowledge can be understood as true, well-justified belief.",
          "Its central questions are: Does our knowledge come from experience or from reason? Can we trust perception? Is there any certain knowledge at all?",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Теория познания",
        guidingQuestion: "Что мы можем знать – и откуда мы знаем, что знаем это?",
        summary: "Учение о знании: восприятие и разум, достоверность и сомнение, истина и обоснование.",
        introduction: [
          "Теория познания исследует, чем знание отличается от простого мнения. Со времён платоновского диалога «Теэтет» обсуждается, можно ли понимать знание как истинное, хорошо обоснованное убеждение.",
          "Её центральные вопросы: происходит ли наше познание из опыта или из разума? Можно ли доверять восприятию? Существует ли вообще достоверное знание?",
        ],
      },
    },
  },
  {
    slug: "ethik",
    kind: "field",
    order: 2,
    text: {
      de: {
        editorial: sample,
        title: "Ethik und Moral",
        guidingQuestion: "Wie sollen wir handeln – und warum?",
        summary: "Die Frage nach dem guten Leben und dem richtigen Handeln: Tugend, Pflicht, Folgen und Verantwortung.",
        introduction: [
          "Die Ethik fragt, woran sich unser Handeln orientieren soll. Die Antworten der Tradition lassen sich grob in drei Familien ordnen: Tugendethik, Pflichtethik und folgenorientierte Ethik.",
          "Daneben steht die ältere und vielleicht grundlegendere Frage, was ein gelingendes Leben ausmacht – eine Frage, die in der Antike im Mittelpunkt stand.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Ethics and Morality",
        guidingQuestion: "How should we act – and why?",
        summary: "The question of the good life and right action: virtue, duty, consequences and responsibility.",
        introduction: [
          "Ethics asks what our actions should be guided by. The answers of the tradition can be roughly grouped into three families: virtue ethics, deontological ethics and consequentialist ethics.",
          "Alongside these stands the older and perhaps more fundamental question of what makes a life go well – a question that was central in antiquity.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Этика и мораль",
        guidingQuestion: "Как нам следует поступать – и почему?",
        summary: "Вопрос о благой жизни и правильном поступке: добродетель, долг, последствия и ответственность.",
        introduction: [
          "Этика спрашивает, чем должны руководствоваться наши поступки. Ответы традиции можно условно разделить на три семейства: этика добродетели, этика долга и этика последствий.",
          "Рядом стоит более древний и, возможно, более фундаментальный вопрос о том, что делает жизнь удавшейся, – вопрос, находившийся в центре внимания Античности.",
        ],
      },
    },
  },
  {
    slug: "metaphysik",
    kind: "field",
    order: 3,
    text: {
      de: {
        editorial: sample,
        title: "Metaphysik",
        guidingQuestion: "Was ist eigentlich wirklich?",
        summary: "Die Frage nach dem Sein, nach Ursachen, Zeit, Freiheit und dem Grund der Welt.",
        introduction: [
          "Die Metaphysik fragt nach dem, was allem Seienden zugrunde liegt. Ihr Name geht auf die Anordnung der aristotelischen Schriften zurück: die Bücher „nach der Physik“.",
          "Zu ihren klassischen Themen gehören das Verhältnis von Geist und Materie, die Willensfreiheit, die Existenz Gottes und die Frage, warum überhaupt etwas ist und nicht vielmehr nichts.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Metaphysics",
        guidingQuestion: "What is actually real?",
        summary: "The question of being, of causes, time, freedom and the ground of the world.",
        introduction: [
          "Metaphysics asks about what underlies everything that exists. Its name goes back to the arrangement of Aristotle's writings: the books “after the Physics”.",
          "Its classic themes include the relation between mind and matter, free will, the existence of God and the question of why there is something rather than nothing.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Метафизика",
        guidingQuestion: "Что, собственно, действительно существует?",
        summary: "Вопрос о бытии, о причинах, времени, свободе и основании мира.",
        introduction: [
          "Метафизика спрашивает о том, что лежит в основе всего сущего. Её название восходит к порядку аристотелевских сочинений: книги «после физики».",
          "К её классическим темам относятся соотношение духа и материи, свобода воли, существование Бога и вопрос, почему вообще есть нечто, а не ничто.",
        ],
      },
    },
  },
  {
    slug: "bewusstsein-und-identitaet",
    kind: "field",
    order: 4,
    text: {
      de: {
        editorial: sample,
        title: "Bewusstsein und Identität",
        guidingQuestion: "Wer oder was ist dieses „Ich“, das denkt?",
        summary: "Geist und Körper, Selbst und Person: die Rätsel des Bewusstseins und der persönlichen Identität.",
        introduction: [
          "Wie entsteht aus Nervenzellen Erleben? Was macht mich über die Zeit hinweg zu derselben Person? Diese Fragen gehören zu den ältesten und zugleich aktuellsten der Philosophie.",
          "Heute stehen sie im Gespräch mit Neurowissenschaft, Psychologie und der Forschung zu künstlicher Intelligenz.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Consciousness and Identity",
        guidingQuestion: "Who or what is this “I” that thinks?",
        summary: "Mind and body, self and person: the puzzles of consciousness and personal identity.",
        introduction: [
          "How does experience arise from nerve cells? What makes me the same person over time? These questions are among the oldest and at the same time most topical in philosophy.",
          "Today they are in dialogue with neuroscience, psychology and research on artificial intelligence.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Сознание и идентичность",
        guidingQuestion: "Кто или что есть это мыслящее «Я»?",
        summary: "Дух и тело, самость и личность: загадки сознания и личной идентичности.",
        introduction: [
          "Как из нервных клеток возникает переживание? Что делает меня одним и тем же человеком с течением времени? Эти вопросы – одни из самых древних и одновременно самых актуальных в философии.",
          "Сегодня они ведут диалог с нейронаукой, психологией и исследованиями искусственного интеллекта.",
        ],
      },
    },
  },
  {
    slug: "gesellschaft-und-politik",
    kind: "field",
    order: 5,
    text: {
      de: {
        editorial: sample,
        title: "Gesellschaft und Politik",
        guidingQuestion: "Wie wollen wir zusammenleben?",
        summary: "Gerechtigkeit, Macht, Freiheit und Gemeinwohl: die philosophischen Grundlagen des Zusammenlebens.",
        introduction: [
          "Die politische Philosophie fragt, wodurch Herrschaft legitimiert wird, was eine gerechte Gesellschaft ausmacht und wie Freiheit und Gleichheit zueinander stehen.",
          "Von Platons Politeia über die Vertragstheorien der Neuzeit bis zu heutigen Theorien der Gerechtigkeit reicht der Bogen.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "Society and Politics",
        guidingQuestion: "How do we want to live together?",
        summary: "Justice, power, freedom and the common good: the philosophical foundations of living together.",
        introduction: [
          "Political philosophy asks what legitimises rule, what makes a society just and how freedom and equality relate to each other.",
          "The arc stretches from Plato's Republic through the social contract theories of the modern age to today's theories of justice.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Общество и политика",
        guidingQuestion: "Как мы хотим жить вместе?",
        summary: "Справедливость, власть, свобода и общее благо: философские основы совместной жизни.",
        introduction: [
          "Политическая философия спрашивает, что делает власть легитимной, каким должно быть справедливое общество и как соотносятся свобода и равенство.",
          "Эта линия тянется от платоновского «Государства» через теории общественного договора Нового времени к современным теориям справедливости.",
        ],
      },
    },
  },
  {
    slug: "sinn-des-lebens",
    kind: "field",
    order: 6,
    text: {
      de: {
        editorial: sample,
        title: "Sinn des Lebens",
        guidingQuestion: "Wofür lohnt es sich zu leben?",
        summary: "Glück, Endlichkeit und das Absurde: Antworten auf die vielleicht persönlichste aller philosophischen Fragen.",
        introduction: [
          "Ob das Leben einen Sinn hat – und ob dieser gefunden oder erst geschaffen wird –, beschäftigt Menschen unabhängig von Zeit und Kultur.",
          "Die Antworten reichen vom antiken Ideal der Eudaimonie über religiöse Deutungen bis zu Nietzsches Lebensbejahung und Camus' Philosophie des Absurden.",
        ],
      },
      en: {
        editorial: sampleTranslation,
        title: "The Meaning of Life",
        guidingQuestion: "What is worth living for?",
        summary: "Happiness, finitude and the absurd: answers to perhaps the most personal of all philosophical questions.",
        introduction: [
          "Whether life has a meaning – and whether that meaning is found or first created – occupies people regardless of era and culture.",
          "The answers range from the ancient ideal of eudaimonia through religious interpretations to Nietzsche's affirmation of life and Camus' philosophy of the absurd.",
        ],
      },
      ru: {
        editorial: sampleTranslation,
        title: "Смысл жизни",
        guidingQuestion: "Ради чего стоит жить?",
        summary: "Счастье, конечность и абсурд: ответы на, пожалуй, самый личный из всех философских вопросов.",
        introduction: [
          "Есть ли у жизни смысл – и находят ли его или только создают – волнует людей независимо от эпохи и культуры.",
          "Ответы простираются от античного идеала эвдемонии через религиозные толкования до ницшевского утверждения жизни и философии абсурда Камю.",
        ],
      },
    },
  },
];
