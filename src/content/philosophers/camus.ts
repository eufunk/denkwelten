import type { PhilosopherEntry } from "@/types";

import { sample, sampleTranslation } from "../editorial";

export const camus: PhilosopherEntry = {
  slug: "albert-camus",
  born: { year: 1913, isoDate: "1913-11-07" },
  died: { year: 1960, isoDate: "1960-01-04" },
  era: "existenzphilosophie",
  categories: ["moderne", "sinn-des-lebens", "ethik", "gesellschaft-und-politik"],
  featured: true,
  text: {
    de: {
      editorial: sample,
      name: "Albert Camus",
      birthPlace: "Mondovi (heute Dréan), Algerien",
      deathPlace: "Villeblevin, Frankreich",
      orientation: "Philosophie des Absurden · Revolte · Humanismus",
      summary:
        "Schriftsteller und Denker des Absurden, der nach einem Leben in Würde fragte – ohne letzte Gewissheiten.",
      biography: [
        "Albert Camus wuchs in ärmlichen Verhältnissen in Algier auf; sein Vater fiel im Ersten Weltkrieg, als Camus noch kein Jahr alt war. Ein Stipendium ermöglichte ihm den Besuch des Gymnasiums und das Studium der Philosophie.",
        "Während der deutschen Besatzung Frankreichs arbeitete er für die Résistance-Zeitung „Combat“. 1942 erschienen der Roman „Der Fremde“ und der Essay „Der Mythos des Sisyphos“, die ihn schlagartig bekannt machten.",
        "Camus wird oft dem Existentialismus zugerechnet, lehnte diese Zuordnung jedoch selbst ab. Sein Bruch mit Jean-Paul Sartre nach „Der Mensch in der Revolte“ (1951) wurde zu einer der bekanntesten intellektuellen Kontroversen der Nachkriegszeit. 1957 erhielt er den Nobelpreis für Literatur; 1960 kam er bei einem Autounfall ums Leben.",
      ],
      keyIdeas: [
        {
          title: "Das Absurde",
          text: "Das Absurde entsteht aus der Konfrontation zwischen dem menschlichen Verlangen nach Sinn und dem Schweigen der Welt. Es liegt weder im Menschen noch in der Welt allein, sondern in ihrem Gegenüber.",
        },
        {
          title: "Revolte",
          text: "Die angemessene Antwort auf das Absurde ist weder Flucht in Hoffnung noch Resignation, sondern die bewusste, fortgesetzte Auflehnung – und mit ihr Solidarität.",
        },
        {
          title: "Maß und Grenze",
          text: "Gegen totalitäre Heilsversprechen setzt Camus ein Denken des Maßes: Keine Idee rechtfertigt, Menschen zu opfern.",
        },
      ],
      works: [
        { title: "Der Fremde", originalTitle: "L'Étranger", year: "1942" },
        { title: "Der Mythos des Sisyphos", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
        { title: "Die Pest", originalTitle: "La Peste", year: "1947" },
        { title: "Der Mensch in der Revolte", originalTitle: "L'Homme révolté", year: "1951" },
        { title: "Der Fall", originalTitle: "La Chute", year: "1956" },
      ],
    },
    en: {
      editorial: sampleTranslation,
      name: "Albert Camus",
      birthPlace: "Mondovi (today Dréan), Algeria",
      deathPlace: "Villeblevin, France",
      orientation: "Philosophy of the absurd · Revolt · Humanism",
      summary:
        "Writer and thinker of the absurd who asked how to live with dignity – without ultimate certainties.",
      biography: [
        "Albert Camus grew up in poverty in Algiers; his father was killed in the First World War when Camus was not yet a year old. A scholarship allowed him to attend secondary school and study philosophy.",
        "During the German occupation of France he worked for the Resistance newspaper “Combat”. In 1942 the novel “The Stranger” and the essay “The Myth of Sisyphus” appeared and made him famous almost overnight.",
        "Camus is often counted among the existentialists, but he himself rejected this label. His break with Jean-Paul Sartre after “The Rebel” (1951) became one of the best-known intellectual controversies of the post-war era. In 1957 he received the Nobel Prize in Literature; in 1960 he died in a car accident.",
      ],
      keyIdeas: [
        {
          title: "The absurd",
          text: "The absurd arises from the confrontation between the human longing for meaning and the silence of the world. It lies neither in the human being nor in the world alone, but in their encounter.",
        },
        {
          title: "Revolt",
          text: "The appropriate response to the absurd is neither escape into hope nor resignation, but conscious, continuing revolt – and with it solidarity.",
        },
        {
          title: "Measure and limit",
          text: "Against totalitarian promises of salvation, Camus sets a thinking of measure: no idea justifies sacrificing human beings.",
        },
      ],
      works: [
        { title: "The Stranger", originalTitle: "L'Étranger", year: "1942" },
        { title: "The Myth of Sisyphus", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
        { title: "The Plague", originalTitle: "La Peste", year: "1947" },
        { title: "The Rebel", originalTitle: "L'Homme révolté", year: "1951" },
        { title: "The Fall", originalTitle: "La Chute", year: "1956" },
      ],
    },
    ru: {
      editorial: sampleTranslation,
      name: "Альбер Камю",
      birthPlace: "Мондови (ныне Дреан), Алжир",
      deathPlace: "Вильблевен, Франция",
      orientation: "Философия абсурда · Бунт · Гуманизм",
      summary:
        "Писатель и мыслитель абсурда, спрашивавший, как жить достойно – без окончательных достоверностей.",
      biography: [
        "Альбер Камю вырос в бедности в Алжире; его отец погиб в Первую мировую войну, когда Камю не было и года. Стипендия позволила ему окончить лицей и изучать философию.",
        "Во время немецкой оккупации Франции он работал в газете Сопротивления «Комба». В 1942 году вышли роман «Посторонний» и эссе «Миф о Сизифе», которые принесли ему внезапную известность.",
        "Камю часто причисляют к экзистенциалистам, однако сам он отвергал это определение. Его разрыв с Жан-Полем Сартром после «Бунтующего человека» (1951) стал одной из самых известных интеллектуальных полемик послевоенного времени. В 1957 году он получил Нобелевскую премию по литературе; в 1960 году погиб в автокатастрофе.",
      ],
      keyIdeas: [
        {
          title: "Абсурд",
          text: "Абсурд возникает из столкновения человеческой жажды смысла и молчания мира. Он заключён не в человеке и не в мире по отдельности, а в их противостоянии.",
        },
        {
          title: "Бунт",
          text: "Достойный ответ на абсурд – не бегство в надежду и не смирение, а сознательный, непрекращающийся бунт – и вместе с ним солидарность.",
        },
        {
          title: "Мера и граница",
          text: "Тоталитарным обещаниям спасения Камю противопоставляет мышление меры: никакая идея не оправдывает принесения людей в жертву.",
        },
      ],
      works: [
        { title: "Посторонний", originalTitle: "L'Étranger", year: "1942" },
        { title: "Миф о Сизифе", originalTitle: "Le Mythe de Sisyphe", year: "1942" },
        { title: "Чума", originalTitle: "La Peste", year: "1947" },
        { title: "Бунтующий человек", originalTitle: "L'Homme révolté", year: "1951" },
        { title: "Падение", originalTitle: "La Chute", year: "1956" },
      ],
    },
  },
};
