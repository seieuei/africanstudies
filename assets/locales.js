/** French and shared UI strings for the African Studies site. */

export function courseLD(en) {
  return COURSE[en] || en;
}

export function noteLD(en) {
  return NOTE[en] || en;
}

export function formLD(bg) {
  return FORM[bg] || { fr: bg };
}

export function teacherLD(en) {
  const table = [
    ["Chief Asst. Prof. Dr ", "Dr (maître-assistant) "],
    ["Assoc. Prof. Dr ", "Dr (maître de conférences) "],
    ["Prof. DSc ", "Prof. D. Sc. "],
    ["Prof. Dr ", "Prof. "],
    ["Researcher ", "Chercheur "],
  ];
  for (const [from, to] of table) {
    if (en.startsWith(from)) return to + en.slice(from.length);
  }
  return en;
}

export function roomLD(en) {
  let out = en;
  for (const [from, to] of ROOM_FR) out = out.replaceAll(from, to);
  return out;
}

const FORM = {
  "Упражнения": { fr: "Travaux dirigés" },
  "Упражнение": { fr: "Travaux dirigés" },
  "Лекция": { fr: "Cours magistral" },
  "Лекция и упражнение": { fr: "Cours magistral et travaux dirigés" },
  "Лекция · профил учител": { fr: "Cours magistral · parcours enseignant" },
};

const ROOM_FR = [
  ["African-Caribbean Cultural Centre", "Centre culturel africain et caribéen"],
  ["Creative studio and ", "Atelier de création et "],
  ["French Library", "Bibliothèque française"],
  ["Online / ", "En ligne / "],
  ["Room ", "Salle "],
  ["Rectorate", "Rectorat"],
  ["Block I", "Bloc I"],
];

const COURSE = {
  "French – text analysis, I": "Français — analyse de texte, I",
  "Sociolinguistics": "Sociolinguistique",
  "Academic English": "Anglais académique",
  "African mythology": "Mythologie africaine",
  "Second language – French, I": "Deuxième langue — français, I",
  "Introduction to literary theory": "Introduction à la théorie littéraire",
  "Introduction to general linguistics": "Introduction à la linguistique générale",
  "Second foreign language: French – practical morphology": "Deuxième langue étrangère : français — morphologie pratique",
  "Language genealogy and typology – African languages": "Généalogie et typologie des langues — langues africaines",
  "Portuguese, part I": "Portugais, partie I",
  "Aspects of the study of Africa, part II": "Aspects de l’étude de l’Afrique, partie II",
  "Language contact": "Contact des langues",
  "English – practical grammar": "Anglais — grammaire pratique",
  "Intercultural communication": "Communication interculturelle",
  "Fourth foreign language – Swahili, part IV": "Quatrième langue étrangère — swahili, partie IV",
  "Introduction to Portuguese-language African literatures": "Introduction aux littératures africaines de langue portugaise",
  "Postcolonial literatures": "Littératures postcoloniales",
  "English – practical syntax": "Anglais — syntaxe pratique",
  "Second language – Portuguese: practical syntax": "Deuxième langue — portugais : syntaxe pratique",
  "Second language – French: practical syntax": "Deuxième langue — français : syntaxe pratique",
  "Religions and religious communities in Africa, part II": "Religions et communautés religieuses en Afrique, partie II",
  "Aspects of the study of Africa, part IV": "Aspects de l’étude de l’Afrique, partie IV",
  "Introduction to French-language African literatures": "Introduction aux littératures africaines francophones",
  "English: introduction to English-language African literatures": "Anglais : introduction aux littératures africaines anglophones",
  "African art": "Art africain",
  "English: translation of literary texts": "Anglais : traduction de textes littéraires",
  "The Africa–Asia dialogue": "Le dialogue Afrique–Asie",
  "Literatures of West Africa: Ghana, Nigeria, Liberia, Gambia": "Littératures d’Afrique de l’Ouest : Ghana, Nigeria, Liberia, Gambie",
  "Third foreign language: French, part V": "Troisième langue étrangère : français, partie V",
  "Aspects of the study of Africa, part VI": "Aspects de l’étude de l’Afrique, partie VI",
  "Regional economy of Anglophone and Francophone Africa": "Économie régionale de l’Afrique anglophone et francophone",
};

const NOTE = {
  "Two hours every other week.": "Deux heures, une semaine sur deux.",
  "Together with the faculty’s Portuguese second-language groups.": "Avec les groupes de portugais deuxième langue de la faculté.",
  "Parallel group.": "Groupe parallèle.",
  "Online or in room 286.": "En ligne ou en salle 286.",
  "Ecosystems, environmental protection and regional policies in Africa.": "Écosystèmes, protection de l’environnement et politiques régionales en Afrique.",
  "Teacher track. Technology.": "Parcours enseignant. Technologie.",
  "Both rooms are used for the same class.": "Les deux salles accueillent le même cours.",
  "Anglophone Africa module.": "Module Afrique anglophone.",
  "Historical and contemporary development of African literatures.": "Développement historique et contemporain des littératures africaines.",
  "Economic development of Africa.": "Développement économique de l’Afrique.",
  "The two regional-economy courses meet as a single class.": "Les deux cours d’économie régionale ont lieu ensemble, en un seul cours.",
};

const KIND_FR = {
  fr: "Français",
  en: "Anglais",
  pt: "Portugais",
  sw: "Swahili",
  ling: "Linguistique",
  lit: "Littératures",
  myth: "Mythologie et art",
  af: "Études africaines",
  teach: "Parcours enseignant",
};

export const COPY_EXTRA = {
  fr: {
    langName: "Français",
    otherLang: "BG",
    skip: "Aller au contenu",
    uni: "Université de Sofia Saint-Clément-d’Ohrid",
    faculty: "Faculté de lettres classiques et modernes",
    dept: "Département d’études africaines et indo-pacifiques",
    brand: "Études africaines",
    brandEn: "Африканистика",
    menu: "Menu",
    moreLabel: "Plus",
    close: "Fermer",
    nav: [
      ["/", "Accueil"],
      ["/programa", "Programme"],
      ["/plan", "Cursus"],
      ["/razpis", "Emploi du temps"],
      ["/rektorat", "Rectorat"],
      ["/ekip", "Équipe"],
      ["/priem", "Admission"],
      ["/kontakt", "Contact"],
    ],
    more: [
      ["/kariera", "Débouchés"],
      ["/mosaic", "African Mosaic"],
    ],
    disclaimer: "Ce site présente la licence d’études africaines de la Faculté de lettres classiques et modernes. L’admission, les droits d’inscription et les plans d’études relèvent de l’Université de Sofia — consultez toujours les pages officielles.",
    address: "15, boulevard Tsar Osvoboditel, Sofia 1504",
    email: "african.studies@fcml.uni-sofia.bg",
    homeKicker: "Licence · Faculté de lettres classiques et modernes · depuis 2017/2018",
    homeTitle: "Études africaines",
    homeLead: "La seule licence de ce type en Bulgarie : un cursus philologique complet, avec l’anglais comme première langue et le français ou le portugais comme deuxième, ainsi que des langues, des littératures et des sociétés africaines.",
    free: "Exonération des droits pour les citoyens bulgares et de l’Union européenne",
    freeBody: "Pour les citoyens bulgares et de l’Union européenne, la formation est gratuite, comme l’indique le programme lui-même. L’Université de Sofia publie les droits d’inscription applicables aux candidats hors UE.",
    facts: [
      ["Diplôme", "Licence"],
      ["Durée", "8 semestres"],
      ["Langue", "Anglais"],
      ["Ville", "Sofia"],
    ],
    whoTitle: "À qui s’adresse la formation",
    whoBody: "Aux étudiants qui souhaitent une formation philologique exigeante et une compréhension solide de la diversité linguistique, littéraire, culturelle, historique et socio-économique de l’Afrique. L’enseignement se déroule à la Faculté de lettres classiques et modernes, au sein du département d’études africaines et indo-pacifiques.",
    strandsTitle: "Trois axes",
    strands: [
      ["01", "Langues", "Anglais jusqu’aux niveaux B2–C1 du CECR ; français ou portugais comme deuxième langue ; une ou deux langues africaines — swahili, malgache, afrikaans. L’arabe et le hindi figurent parmi les enseignements au choix."],
      ["02", "Littératures et cultures", "Le tronc commun des cinq premiers semestres est enseigné en anglais. À partir du sixième semestre, vous vous spécialisez en Afrique anglophone, francophone ou lusophone. Les cours de module sont dispensés dans la langue de la spécialisation."],
      ["03", "Sociétés", "Histoire, économie, politique et culture des États africains, ainsi que traduction, sociolinguistique et, en option, un module pédagogique conduisant à une qualification d’enseignant."],
    ],
    cities: "Lagos · Nairobi · Dakar · Maputo · Accra · Addis-Abeba · Luanda · Le Cap · Abidjan · Dar es Salaam · Antananarivo",
    citiesNote: "Des villes et des langues — pas des clichés.",
    nowTitle: "Ce semestre",
    nowBody: "Semestre d’hiver 2026–2027. L’emploi du temps hebdomadaire couvre les années I à IV. Le plan du premier étage du Rectorat figure sur une page distincte — le repère « Vous êtes ici » sert à s’orienter sur le dessin ; il n’indique pas le bureau du programme.",
    ctaSchedule: "Emploi du temps par année",
    ctaMap: "Plan du Rectorat",
  },
};

export const PAGES_EXTRA = {
  programa: {
    fr: {
      kicker: "La formation",
      title: "Une philologie tournée vers l’Afrique",
      lead: "Les études africaines constituent une licence de la Faculté de lettres classiques et modernes — une formation philologique aux langues, littératures, cultures et sociétés du continent.",
      blocks: [
        ["En quoi consiste la formation", "La formation associe une base large en linguistique, en études littéraires et en études culturelles à un travail spécialisé sur les littératures, la linguistique et la traduction anglophones, francophones et lusophones. C’est le seul programme en Bulgarie qui propose un cycle complet d’anglais comme première langue étrangère et de français ou de portugais comme deuxième, associé à des langues africaines. Il a ouvert à la rentrée 2017/2018."],
        ["Organisation", "La licence dure huit semestres ; les enseignements sont obligatoires, au choix ou facultatifs. Les cours d’introduction à la linguistique et à la théorie littéraire posent le cadre philologique. Le tronc commun des cinq premiers semestres est enseigné en anglais. Trois modules — Afrique anglophone, francophone et lusophone — s’étendent du sixième au huitième semestre. Les cours de module sont dispensés dans la langue de la spécialisation."],
        ["Qualification", "La licence est délivrée après réussite de l’examen d’État. La qualification professionnelle est celle de philologue en études africaines ; avec le module pédagogique, également celle d’enseignant d’anglais et de français, ou d’anglais et de portugais. La compétence linguistique visée correspond aux niveaux B2–C1 du CECR."],
        ["Mobilité", "Les étudiants peuvent participer à des échanges avec des universités africaines liées par convention à l’Université de Sofia. Le programme cite comme partenaires Phoenix Perpeticum, Kvadrat 500 et l’Institut diplomatique."],
      ],
    },
  },
  plan: {
    fr: {
      kicker: "Plan d’études",
      title: "Huit semestres, puis trois modules",
      lead: "Cette page ne reprend pas chaque ligne du plan d’études de la promotion — ce plan est mis à jour selon l’année d’admission. Voici la structure décrite par l’université.",
      phases: [
        ["1–2", "Fondements de la philologie", "Langues, enseignements d’introduction, anglais académique."],
        ["3–5", "Tronc commun", "Linguistique, littératures, sociétés, traduction — en anglais."],
        ["6–8", "Module", "Afrique anglophone, francophone ou lusophone."],
      ],
      core: "Les enseignements obligatoires et au choix construisent la base philologique. L’introduction à la linguistique et à la théorie littéraire est commune aux filières de philologie. Le tronc commun de ces cinq semestres est enseigné en anglais, avec l’anglais comme première langue et le français ou le portugais comme deuxième.",
      modulesTitle: "Spécialisations après le cinquième semestre",
      modules: [
        ["EN", "Afrique anglophone", "Littératures, cultures et sociétés de l’Afrique anglophone. Les cours de module sont dispensés en anglais."],
        ["FR", "Afrique francophone", "Littératures et cultures francophones. Les cours de module sont dispensés en français."],
        ["PT", "Afrique lusophone", "Afrique de langue portugaise. Les cours de module sont dispensés en portugais."],
      ],
      teachTitle: "Module pédagogique",
      teach: "Module facultatif conduisant à une qualification d’enseignant d’anglais et de français, ou d’anglais et de portugais. Il n’est pas obligatoire.",
      stateTitle: "Examen d’État",
      state: "La licence est délivrée après réussite de l’examen d’État. C’est la condition d’obtention du diplôme de philologue en études africaines — et de la qualification d’enseignant, si le module a été choisi.",
      themesTitle: "Enseignements proposés",
      themesNote: "Il ne s’agit pas d’un plan d’études complet, mais des domaines liés à l’équipe. Les enseignements, volumes horaires et crédits exacts figurent dans les plans d’études de promotion de l’Université de Sofia.",
      themes: [
        "Anglais académique, syntaxe pratique, langue anglaise",
        "Introduction aux littératures africaines anglophones",
        "Littératures d’Afrique de l’Est",
        "Littératures africaines francophones",
        "Traduction de l’anglais et du français",
        "Sociolinguistique de l’Afrique, politique linguistique, l’anglais comme lingua franca",
        "Aspects des études africaines",
        "Swahili I–IV",
        "Dialogue Afrique–Asie",
        "Psychologie de la migration (Afrique–Europe)",
        "Anthropologie, mythologie, art et culture",
        "Le christianisme dans l’Afrique contemporaine",
      ],
    },
  },
};

const TEAM_EXTRA = {
  ГРС: {
    fr: { role: "Directrice du département", bio: "Spécialiste de la littérature prémoderne de l’Inde du Nord. Ses recherches portent sur les contacts culturels entre l’Europe et l’Inde, l’hindouisme en perspective comparée et l’anthropologie religieuse.", hours: "Heures de réception : mercredi, 12:00–14:00, en ligne." },
  },
  ГЖ: {
    fr: { role: "Enseignant", bio: "Phonétique et phonologie du français ; processus phonologiques romans et slaves ; plurilinguisme et francophonie en Europe du Sud-Est. Il dirige le master « Francophonie, plurilinguisme et médiation interculturelle »." },
  },
  ПХ: {
    fr: { role: "Enseignante", bio: "Sociolinguistique de l’Afrique ; aspects des études africaines ; syntaxe pratique ; anglais académique ; politique linguistique ; l’anglais comme lingua franca en Afrique ; le christianisme dans l’Afrique contemporaine." },
  },
  МП: {
    fr: { role: "Enseignante", bio: "Anglais, français, littérature, médias, communication et études de genre. Études afro-diasporiques, postcoloniales et décoloniales ; modernisme et postmodernisme ; autobiographie ; littératures ethniques et écriture des femmes." },
  },
  СП: {
    fr: { role: "Enseignante", bio: "Littératures africaines francophones ; traduction du français." },
  },
  ММ: {
    fr: { role: "Enseignant", bio: "Politique étrangère de l’Union européenne et de la Chine ; organisations internationales et diplomatie multilatérale ; géopolitique au XXIe siècle." },
  },
  АЕ: {
    fr: { role: "Chercheur", bio: "Swahili I–IV, enseignement principal de cette licence ; dialogue Afrique–Asie. Au sein du département, il travaille également sur le hindi, le pendjabi et le sikhisme." },
  },
  ДГ: {
    fr: { role: "Chercheuse", bio: "Psychologie de la migration (Afrique–Europe)." },
  },
  ДП: {
    fr: { role: "Chercheur", bio: "Musicien, chercheur en sciences sociales et enseignant. Anthropologie des arts, des mythologies et des cultures africains. Il travaille sur la signification socioculturelle des rythmes africains comme forme de langage." },
  },
  ДХ: {
    fr: { role: "Inspectrice des études", bio: "Administration pédagogique du programme." },
  },
};

export function extendContent({ COPY, PAGES, TEAM, COUNCIL, KINDS }) {
  Object.assign(COPY, COPY_EXTRA);
  PAGES.programa.fr = PAGES_EXTRA.programa.fr;
  PAGES.plan.fr = PAGES_EXTRA.plan.fr;
  for (const key of Object.keys(KINDS)) {
    KINDS[key].fr = KIND_FR[key];
  }
  for (const member of TEAM) {
    const extra = TEAM_EXTRA[member.initials];
    member.name.fr = teacherLD(member.name.en);
    if (!extra) continue;
    member.role.fr = extra.fr.role;
    member.bio.fr = extra.fr.bio;
    if (member.hours && extra.fr.hours) {
      member.hours.fr = extra.fr.hours;
    }
  }
  const council = {
    "Assoc. Prof. Dr Gueorgui Jetchev": "Dr (maître de conférences) Gueorgui Jetchev",
    "Prof. Dr Madeleine Danova, Vice-Rector": "Prof. Madeleine Danova, vice-rectrice",
    "Prof. Dr Yana Andreeva": "Prof. Yana Andreeva",
  };
  for (const person of COUNCIL) {
    const row = council[person.en];
    if (!row) continue;
    person.fr = row;
  }
}

export const NOTES = {
  bg: [
    "Източник: разпис за зимния семестър 2026–2027, 02.10.2026. Началните часове 08:30, 12:15 и 14:30 са на точната минута.",
    "Петък на III курс е празен. Понеделник и вторник на IV курс са празни.",
    "Социолингвистиката на I курс в четвъртък е упражнение от два часа през седмица. Религиите на III курс са онлайн или в зала 286.",
    "Часовете за профил „Учител“ на IV курс не са в мрежата: записаните студенти са в мобилност по „Еразъм+“ и часовете ще се проведат през следващата академична година. В забележката са изброени: методика на обучението по чужд език; компетентностен подход и иновации в образованието; академично писане; медиите в чуждоезиковото обучение; педагогическо взаимодействие в мултикултурна среда; хоспитиране; текуща педагогическа практика.",
    "Модулът „Франкофонска Африка“ за IV курс не тече този зимен семестър по същата причина. Включва превод на художествени текстове и франкофонски литератури от Мадагаскар и Индийския океан. В мрежата остават само обявените занятия, включително преводът на художествени текстове в модул „Англофонска Африка“.",
  ],
  en: [
    "Source: winter-semester timetable 2026–2027, dated 2 October 2026. Classes listed at 08:30, 12:15 and 14:30 begin at those exact times.",
    "Year 3 has no classes on Friday. Year 4 has no classes on Monday or Tuesday.",
    "Year 1 sociolinguistics on Thursday is a two-hour seminar held every other week. Year 3 religions meets online or in room 286.",
    "Teacher-track classes for year 4 are not on the timetable: the enrolled students are on Erasmus+ mobility, and those classes will run in the next academic year. The note lists methodology of foreign-language teaching; the competence-based approach and innovation in education; academic writing; media in foreign-language teaching; pedagogical interaction in a multicultural setting; classroom observation; and ongoing teaching practice.",
    "The Francophone Africa module for year 4 does not run this winter, for the same reason. It includes translation of literary texts and Francophone literatures of Madagascar and the Indian Ocean. Only the classes shown on the timetable take place, including literary translation in the Anglophone Africa module.",
  ],
  fr: [
    "Source : emploi du temps du semestre d’hiver 2026–2027, daté du 2 octobre 2026. Les cours indiqués à 08:30, 12:15 et 14:30 commencent à ces heures précises.",
    "La IIIe année n’a pas cours le vendredi. La IVe année n’a pas cours le lundi ni le mardi.",
    "La sociolinguistique de Ire année, le jeudi, est un enseignement de deux heures une semaine sur deux. Les religions de IIIe année ont lieu en ligne ou en salle 286.",
    "Les enseignements du parcours enseignant en IVe année ne figurent pas dans la grille : les étudiants inscrits sont en mobilité Erasmus+, et ces cours auront lieu l’année universitaire suivante. La note énumère la méthodologie de l’enseignement des langues étrangères ; l’approche par compétences et les innovations en éducation ; l’écriture académique ; les médias dans l’enseignement des langues ; l’interaction pédagogique en milieu multiculturel ; l’observation de cours ; la pratique pédagogique en cours.",
    "Le module Afrique francophone de IVe année n’est pas ouvert cet hiver, pour la même raison. Il comprend la traduction de textes littéraires et les littératures francophones de Madagascar et de l’océan Indien. Seuls les cours inscrits dans la grille ont lieu, y compris la traduction littéraire du module Afrique anglophone.",
  ],
};

const LINKS = {
  degree: "https://www.uni-sofia.bg/index.php/bul/universitet_t/fakulteti/fakultet_po_klasicheski_i_novi_filologii/specialnosti/bakalav_rski_programi/fakultet_po_klasicheski_i_novi_filologii/afrikanistika",
  degreeEn: "https://www.uni-sofia.bg/index.php/eng/the_university/faculties/faculty_of_classical_and_modern_philology/degree_programmes/bachelor_s_degree_programmes/faculty_of_classical_and_modern_philology/african_studies_in_english",
  admitBg: "https://www.uni-sofia.bg/index.php/bul/priem/priem_za_obrazovatelno_kvalifikacionna_stepen_bakalav_r_i_magist_r_sled_sredno_obrazovanie",
  ranking: "https://www.uni-sofia.bg/index.php/bul/priem/priem_za_obrazovatelno_kvalifikacionna_stepen_bakalav_r_i_magist_r_sled_sredno_obrazovanie/kandidatstudentska_kampaniya_2026/baloobrazuvane",
  bachelorsEn: "https://www.uni-sofia.bg/index.php/eng/admission/international_students/bachelor_s_degree_programs_in_english",
  international: "https://www.uni-sofia.bg/index.php/eng/admission/international_students",
  nonEu: "https://www.uni-sofia.bg/index.php/eng/admission/international_students/application_procedure/applicants_from_non_eu_member_countries/application_and_enrollment",
  fcml: "https://fcml.uni-sofia.bg/",
};

export const UI = {
  bg: {
    langLabel: "Език",
    navLabel: "Основна навигация",
    themeLight: "Светъл режим",
    themeDark: "Тъмен режим",
    scheduleKicker: "02.10.2026",
    scheduleTitle: "Седмично разписание",
    scheduleLead: "Зимен семестър 2026–2027, I–IV курс. Специалност Африканистика, Ректорат и Блок I.",
    yearAria: "Курс",
    years: ["I курс", "II курс", "III курс", "IV курс"],
    noClasses: "Няма часове.",
    noClassesShort: "Няма часове",
    listTitle: "Списък",
    cols: ["Ден", "Час", "Дисциплина", "Форма", "Преподавател", "Зала"],
    notesTitle: "Забележки от програмата",
    planLink: "Випускови учебни планове на СУ",
    degreeLink: "Специалността на сайта на СУ",
    suLink: "Софийски университет",
    mapKicker: "Ректорат",
    mapTitle: "Първи етаж",
    mapLead: "Чертежът е първият етаж на Ректората на Софийския университет, бул. „Цар Освободител“ 15. Знакът „Вие сте тук“ е ориентир на плана, а не кабинет на програмата „Африканистика“.",
    mapAlt: "План на първия етаж на Ректората",
    mapCaption: "Първи етаж. Легендата на същия лист посочва зали на горните етажи.",
    mapPdf: "Изтегли плана (PDF)",
    roomsTitle: "Зали този семестър",
    roomsLead: "Повечето часове не са на първия етаж. Планът помага за ориентация в сградата; номерата по-долу са от разписанието.",
    yearWord: "Курс",
    toSchedule: "Към седмичното разписание",
    room233: "Първи етаж, северно крило. Номерът е на плана.",
    room65: "Ректорат, не е на този етаж.",
    room243: "Северно крило, втори етаж — в легендата на плана: аудитории 241, 243, 245, 252.",
    roomBlock: "Блок I, не е Ректоратът. 536 е Африканско-карибският културен център.",
    teamKicker: "Екип",
    teamTitle: "Екипът по Африканистика",
    teamLead: "Преподаватели, изследователи и инспектор учебна дейност на бакалавърската програма в катедра „Африканистика и Индо-тихоокеански изследвания“.",
    facultyLink: "Преподаватели на катедрата (СУ)",
    councilTitle: "Програмен съвет",
    applyKicker: "Прием",
    applyTitle: "Приемът е към Софийския университет",
    applyLead: "„Африканистика“ няма собствен прием извън Софийския университет. Кандидатствате за бакалавърската програма Африканистика (на английски език) към Факултета по класически и нови филологии.",
    applyPoints: [
      "Бакалавър, редовна форма, осем семестъра.",
      "Обучение на английски език, във Факултета по класически и нови филологии.",
      "Единствената програма от този тип в България.",
      "Безплатна за български граждани и граждани на ЕС, както посочва програмата.",
    ],
    applyBgTitle: "След средно образование в България",
    applyBgBody: "Следвайте кандидатстудентската кампания на СУ. Специалността е посочена като „Африканистика (на английски език)“ към Факултета по класически и нови филологии. Балообразуването и класирането са на страниците за прием.",
    applyIntTitle: "Международни кандидати",
    applyIntBody: "СУ поддържа отделни страници за бакалавърски програми на английски и за кандидати от държави извън ЕС. Процедурите не се преразказват тук.",
    feesTitle: "Такси",
    feesBody: "За български граждани и граждани на ЕС програмата е безплатна, както посочва самата програма. В официалната таблица на СУ с такси в евро за студенти от държави извън ЕС за 2025/2026 г., при програмите на английски език, „African Studies (in English)“ е посочена със сума 2 900 евро (редовна форма). Тази сума важи само за тази учебна година и този документ.",
    feesLink: "Таблица с такси 2025/2026 (PDF, СУ)",
    officialTitle: "Официални страници",
    applyLinks: [
      ["Програмата на български (СУ)", LINKS.degree],
      ["African Studies (in English) на сайта на СУ", LINKS.degreeEn],
      ["Прием след средно образование", LINKS.admitBg],
      ["Балообразуване, кампания 2026", LINKS.ranking],
      ["Бакалавърски програми на английски език", LINKS.bachelorsEn],
      ["Международни студенти", LINKS.international],
      ["Кандидати от държави извън ЕС", LINKS.nonEu],
      ["Факултет по класически и нови филологии", LINKS.fcml],
    ],
    careersKicker: "Реализация",
    careersTitle: "Филолог африканист — и по желание учител",
    careersLead: "Дипломата е филологическа. Това е описанието от официалната характеристика на специалността, а не кариерна брошура.",
    careerPoints: [
      "Филолог африканист.",
      "По желание, с педагогическия модул: учител по английски и френски, или по английски и португалски.",
    ],
    careerBlocks: [
      ["Превод и езици", "Преводачи; работа, която изисква английски и френски или английски и португалски на ниво B2–C1, включително езици, разпространени в Африка."],
      ["Институции", "Специалисти в държавни и неправителствени организации и културни институции, които работят с, за или в Африка."],
      ["Референти и медии", "Референти за англофонски, франкофонски и лузофонски африкански държави; журналисти, редактори, експерти в медии; български и чуждестранни дружества и публични институции."],
      ["Училище", "Учители по английски и френски или по английски и португалски в средното образование; преподаватели във висши училища и езикови школи — ако квалификацията и изборът на модул го позволяват."],
    ],
    mosaicLead: "Електронно академично и културно списание на катедрата, посветено на многообразието на африканския континент. Издава Университетско издателство „Св. Климент Охридски“.",
    mosaicCover: "Автор на корицата: Летисия Николова Димитрова, студентка в бакалавърската програма „Африканистика“.",
    vol1: "Том 1 (2024)",
    vol1Body: "Първи брой — академични и културни текстове за музика, танци, изкуство и общества на континента.",
    vol2: "Том 2 (2025)",
    vol2Body: "Текстове от конференцията „Африка в един променящ се свят: постколониални трансформации и устойчиво развитие“ (21–22 ноември 2025, Софийски университет).",
    mosaicNews: "Новина за първия брой",
    contactKicker: "Контакт",
    contactTitle: "Пишете до програмата",
    contactLead: "За запитвания към бакалавърската програма „Африканистика“ пишете на общия адрес на програмата.",
    headTitle: "Ръководител на катедрата",
    headName: "Доц. д-р Галина Русева-Соколова",
    headHours: "Приемно време: сряда, 12:00–14:00, онлайн.",
  },
  en: {
    langLabel: "Language",
    navLabel: "Main navigation",
    themeLight: "Light mode",
    themeDark: "Dark mode",
    scheduleKicker: "2 October 2026",
    scheduleTitle: "Weekly timetable",
    scheduleLead: "Winter semester 2026–2027, years 1–4. African Studies, Rectorate and Block I.",
    yearAria: "Year of study",
    years: ["Year 1", "Year 2", "Year 3", "Year 4"],
    noClasses: "No classes.",
    noClassesShort: "No classes",
    listTitle: "Full list",
    cols: ["Day", "Time", "Course", "Type", "Lecturer", "Room"],
    notesTitle: "Notes from the programme",
    planLink: "Year-of-entry curricula at Sofia University",
    degreeLink: "The degree on the Sofia University website",
    suLink: "Sofia University",
    mapKicker: "Rectorate",
    mapTitle: "First floor",
    mapLead: "This drawing shows the first floor of the Sofia University Rectorate, 15 Tsar Osvoboditel Blvd. “You are here” is a wayfinding mark on the plan, not the African Studies office.",
    mapAlt: "First-floor plan of the Rectorate",
    mapCaption: "First floor. The legend on the same sheet also lists rooms on the upper floors.",
    mapPdf: "Download the plan (PDF)",
    roomsTitle: "Rooms used this semester",
    roomsLead: "Most classes are not on the first floor. The plan helps you find your way around the building; the numbers below are taken from the timetable.",
    yearWord: "Year",
    toSchedule: "Weekly timetable",
    room233: "First floor, north wing. The room number appears on this plan.",
    room65: "Rectorate, not on this floor.",
    room243: "North wing, second floor — the plan’s legend lists auditoriums 241, 243, 245 and 252.",
    roomBlock: "Block I, not the Rectorate. Room 536 is the African-Caribbean Cultural Centre.",
    teamKicker: "Team",
    teamTitle: "The African Studies team",
    teamLead: "Lecturers, researchers and the academic affairs inspector of the BA in the Department of African and Indo-Pacific Studies.",
    facultyLink: "Department teaching staff (Sofia University)",
    councilTitle: "Programme council",
    applyKicker: "Admissions",
    applyTitle: "Admission is through Sofia University",
    applyLead: "African Studies has no separate admissions process outside Sofia University. You apply for the BA in African Studies (taught in English) in the Faculty of Classical and Modern Philology.",
    applyPoints: [
      "Bachelor’s degree, full-time, eight semesters.",
      "Taught in English, in the Faculty of Classical and Modern Philology.",
      "The only programme of its kind in Bulgaria.",
      "Tuition-free for Bulgarian and EU citizens, as the programme states.",
    ],
    applyBgTitle: "After secondary education in Bulgaria",
    applyBgBody: "Follow Sofia University’s admissions campaign. The degree is listed as “African Studies (in English)” in the Faculty of Classical and Modern Philology. Scoring rules and ranking are published on the university’s admissions pages.",
    applyIntTitle: "International applicants",
    applyIntBody: "Sofia University maintains separate pages for bachelor’s programmes taught in English and for applicants from outside the EU. Those procedures are not repeated here.",
    feesTitle: "Fees",
    feesBody: "As the programme itself states, it is tuition-free for Bulgarian and EU citizens. In Sofia University’s official euro fee table for non-EU students in 2025/2026, English-taught programmes, “African Studies (in English)” is listed at €2,900 (full-time). That amount applies only to that academic year and that document.",
    feesLink: "Fee table 2025/2026 (PDF, Sofia University)",
    officialTitle: "Official pages",
    applyLinks: [
      ["The programme in Bulgarian (Sofia University)", LINKS.degree],
      ["African Studies (in English) on the Sofia University website", LINKS.degreeEn],
      ["Admission after secondary school", LINKS.admitBg],
      ["Admissions scoring, 2026 campaign", LINKS.ranking],
      ["Bachelor’s programmes taught in English", LINKS.bachelorsEn],
      ["International students", LINKS.international],
      ["Applicants from non-EU countries", LINKS.nonEu],
      ["Faculty of Classical and Modern Philology", LINKS.fcml],
    ],
    careersKicker: "Careers",
    careersTitle: "Philologist in African studies — and, if you choose, a teacher",
    careersLead: "The diploma is philological. This is the official description of the degree, not a careers brochure.",
    careerPoints: [
      "Philologist in African studies.",
      "Optionally, with the pedagogical module: teacher of English and French, or of English and Portuguese.",
    ],
    careerBlocks: [
      ["Translation and languages", "Translators, and posts that require English and French or English and Portuguese at CEFR B2–C1, including languages used in Africa."],
      ["Institutions", "Specialists in governmental and non-governmental organisations and cultural institutions that work with, for or in Africa."],
      ["Country specialists and media", "Desk officers for Anglophone, Francophone and Lusophone African states; journalists, editors and media specialists; Bulgarian and foreign companies and public institutions."],
      ["Schools", "Teachers of English and French, or of English and Portuguese, in secondary education; lecturers in higher education and language schools — where the qualification and the chosen module allow."],
    ],
    mosaicLead: "The department’s online academic and cultural journal, devoted to the diversity of the African continent. Published by Sofia University Press.",
    mosaicCover: "Cover by Letisia Nikolova Dimitrova, a student on the BA in African Studies.",
    vol1: "Volume 1 (2024)",
    vol1Body: "The first issue — academic and cultural texts on music, dance, art and societies of the continent.",
    vol2: "Volume 2 (2025)",
    vol2Body: "Papers from the conference “Africa in a Changing World: Postcolonial Transformations and Sustainable Development” (21–22 November 2025, Sofia University).",
    mosaicNews: "News item on the first issue",
    contactKicker: "Contact",
    contactTitle: "Write to the programme",
    contactLead: "For enquiries about the BA in African Studies, please write to the programme address.",
    headTitle: "Head of department",
    headName: "Assoc. Prof. Dr Galina Ruseva-Sokolova",
    headHours: "Office hours: Wednesday, 12:00–14:00, online.",
  },
  fr: {
    langLabel: "Langue",
    navLabel: "Navigation principale",
    themeLight: "Mode clair",
    themeDark: "Mode sombre",
    scheduleKicker: "2 octobre 2026",
    scheduleTitle: "Emploi du temps hebdomadaire",
    scheduleLead: "Semestre d’hiver 2026–2027, années I à IV. Études africaines, Rectorat et Bloc I.",
    yearAria: "Année",
    years: ["1re année", "2e année", "3e année", "4e année"],
    noClasses: "Pas de cours.",
    noClassesShort: "Pas de cours",
    listTitle: "Liste complète",
    cols: ["Jour", "Horaire", "Enseignement", "Type", "Enseignant", "Salle"],
    notesTitle: "Notes du programme",
    planLink: "Plans d’études par année d’admission à l’Université de Sofia",
    degreeLink: "La formation sur le site de l’Université de Sofia",
    suLink: "Université de Sofia",
    mapKicker: "Rectorat",
    mapTitle: "Premier étage",
    mapLead: "Ce dessin représente le premier étage du Rectorat de l’Université de Sofia, 15, boulevard Tsar Osvoboditel. « Vous êtes ici » est un repère d’orientation sur le plan, et non le bureau des études africaines.",
    mapAlt: "Plan du premier étage du Rectorat",
    mapCaption: "Premier étage. La légende de la même feuille indique également des salles aux étages supérieurs.",
    mapPdf: "Télécharger le plan (PDF)",
    roomsTitle: "Salles utilisées ce semestre",
    roomsLead: "La plupart des cours n’ont pas lieu au premier étage. Le plan aide à s’orienter dans le bâtiment ; les numéros ci-dessous sont ceux de l’emploi du temps.",
    yearWord: "Année",
    toSchedule: "Emploi du temps hebdomadaire",
    room233: "Premier étage, aile nord. Le numéro figure sur ce plan.",
    room65: "Rectorat, hors de cet étage.",
    room243: "Aile nord, deuxième étage — la légende du plan mentionne les amphithéâtres 241, 243, 245 et 252.",
    roomBlock: "Bloc I, distinct du Rectorat. La salle 536 est le Centre culturel africain et caribéen.",
    teamKicker: "Équipe",
    teamTitle: "L’équipe des études africaines",
    teamLead: "Enseignants, chercheurs et inspectrice des études de la licence, au département d’études africaines et indo-pacifiques.",
    facultyLink: "Enseignants du département (Université de Sofia)",
    councilTitle: "Conseil de programme",
    applyKicker: "Admission",
    applyTitle: "La candidature se fait auprès de l’Université de Sofia",
    applyLead: "Les études africaines n’organisent pas d’admission distincte en dehors de l’Université de Sofia. Vous candidatez à la licence Études africaines (en anglais) de la Faculté de lettres classiques et modernes.",
    applyPoints: [
      "Licence, formation à temps plein, huit semestres.",
      "Enseignement en anglais, à la Faculté de lettres classiques et modernes.",
      "La seule formation de ce type en Bulgarie.",
      "Gratuite pour les citoyens bulgares et de l’UE, comme l’indique le programme.",
    ],
    applyBgTitle: "Après l’enseignement secondaire en Bulgarie",
    applyBgBody: "Suivez la campagne d’admission de l’Université de Sofia. La formation figure sous l’intitulé « African Studies (in English) » à la Faculté de lettres classiques et modernes. Les règles de calcul du score et le classement sont publiés sur les pages d’admission.",
    applyIntTitle: "Candidats internationaux",
    applyIntBody: "L’Université de Sofia tient des pages distinctes pour les licences enseignées en anglais et pour les candidats hors UE. Ces procédures ne sont pas reprises ici.",
    feesTitle: "Droits d’inscription",
    feesBody: "Pour les citoyens bulgares et de l’UE, la formation est gratuite, comme le programme lui-même l’indique. Dans le tableau officiel des droits en euros pour les étudiants hors UE en 2025/2026, formations en anglais, « African Studies (in English) » est indiqué à 2 900 euros (temps plein). Ce montant ne vaut que pour cette année universitaire et ce document.",
    feesLink: "Tableau des droits 2025/2026 (PDF, Université de Sofia)",
    officialTitle: "Pages officielles",
    applyLinks: [
      ["Le programme en bulgare (Université de Sofia)", LINKS.degree],
      ["African Studies (in English) sur le site de l’Université de Sofia", LINKS.degreeEn],
      ["Admission après le secondaire", LINKS.admitBg],
      ["Calcul du score, campagne 2026", LINKS.ranking],
      ["Licences enseignées en anglais", LINKS.bachelorsEn],
      ["Étudiants internationaux", LINKS.international],
      ["Candidats hors UE", LINKS.nonEu],
      ["Faculté de lettres classiques et modernes", LINKS.fcml],
    ],
    careersKicker: "Débouchés",
    careersTitle: "Philologue en études africaines — et, si vous le choisissez, enseignant",
    careersLead: "Le diplôme est philologique. Il s’agit de la description officielle de la formation, et non d’une plaquette de carrière.",
    careerPoints: [
      "Philologue en études africaines.",
      "En option, avec le module pédagogique : enseignant d’anglais et de français, ou d’anglais et de portugais.",
    ],
    careerBlocks: [
      ["Traduction et langues", "Traducteurs ; postes exigeant l’anglais et le français ou l’anglais et le portugais aux niveaux B2–C1 du CECR, y compris des langues utilisées en Afrique."],
      ["Institutions", "Spécialistes dans des organisations publiques et non gouvernementales et dans des institutions culturelles qui travaillent avec l’Afrique, pour l’Afrique ou en Afrique."],
      ["Référents pays et médias", "Chargés de pays pour les États africains anglophones, francophones et lusophones ; journalistes, rédacteurs et spécialistes des médias ; entreprises et institutions publiques bulgares et étrangères."],
      ["Enseignement", "Enseignants d’anglais et de français, ou d’anglais et de portugais, dans le secondaire ; enseignants du supérieur et des écoles de langues — lorsque la qualification et le module choisi le permettent."],
    ],
    mosaicLead: "Revue électronique, académique et culturelle du département, consacrée à la diversité du continent africain. Publiée par les Presses de l’Université de Sofia.",
    mosaicCover: "Couverture : Letisia Nikolova Dimitrova, étudiante de la licence d’études africaines.",
    vol1: "Volume 1 (2024)",
    vol1Body: "Le premier numéro — textes académiques et culturels sur la musique, la danse, l’art et les sociétés du continent.",
    vol2: "Volume 2 (2025)",
    vol2Body: "Textes du colloque « L’Afrique dans un monde en mutation : transformations postcoloniales et développement durable » (21–22 novembre 2025, Université de Sofia).",
    mosaicNews: "Annonce du premier numéro",
    contactKicker: "Contact",
    contactTitle: "Écrire à l’équipe du programme",
    contactLead: "Pour toute question sur la licence d’études africaines, écrivez à l’adresse du programme.",
    headTitle: "Directrice du département",
    headName: "Dr (maître de conférences) Galina Ruseva-Sokolova",
    headHours: "Heures de réception : mercredi, 12:00–14:00, en ligne.",
  },
};

export const PAGE_META = {
  home: {
    bg: { title: "Африканистика · Софийски университет", description: "Бакалавърска програма Африканистика към Факултета по класически и нови филологии на Софийския университет." },
    en: { title: "African Studies · Sofia University", description: "BA in African Studies in the Faculty of Classical and Modern Philology at Sofia University." },
    fr: { title: "Études africaines · Université de Sofia", description: "Licence d’études africaines de la Faculté de lettres classiques et modernes de l’Université de Sofia." },
  },
  programa: {
    bg: { title: "Програма · Африканистика", description: "Филологическата бакалавърска програма Африканистика: езици, литератури, култури и общества на Африка." },
    en: { title: "Programme · African Studies", description: "The philological BA in African Studies: languages, literatures, cultures and societies of Africa." },
    fr: { title: "Programme · Études africaines", description: "La licence philologique d’études africaines : langues, littératures, cultures et sociétés de l’Afrique." },
  },
  plan: {
    bg: { title: "Учебен план · Африканистика", description: "Структура на осемте семестъра и трите модула на бакалавърската програма Африканистика." },
    en: { title: "Curriculum · African Studies", description: "The eight-semester structure and three modules of the BA in African Studies." },
    fr: { title: "Plan d’études · Études africaines", description: "Les huit semestres et les trois modules de la licence d’études africaines." },
  },
  razpis: {
    bg: { title: "Разписание · Африканистика", description: "Седмично разписание за зимен семестър 2026–2027, I–IV курс, Африканистика." },
    en: { title: "Timetable · African Studies", description: "Weekly timetable for the winter semester 2026–2027, years 1–4, African Studies." },
    fr: { title: "Emploi du temps · Études africaines", description: "Emploi du temps hebdomadaire du semestre d’hiver 2026–2027, années I à IV, études africaines." },
  },
  rektorat: {
    bg: { title: "Ректорат · Африканистика", description: "План на първия етаж на Ректората и търсене на зали за студентите по Африканистика." },
    en: { title: "Rectorate · African Studies", description: "First-floor plan of the Rectorate and room search for African Studies students." },
    fr: { title: "Rectorat · Études africaines", description: "Plan du premier étage du Rectorat et recherche de salles pour les études africaines." },
  },
  ekip: {
    bg: { title: "Екип · Африканистика", description: "Преподаватели, изследователи и програмен съвет на бакалавърската програма Африканистика." },
    en: { title: "Team · African Studies", description: "Lecturers, researchers and the programme council of the BA in African Studies." },
    fr: { title: "Équipe · Études africaines", description: "Enseignants, chercheurs et conseil de programme de la licence d’études africaines." },
  },
  priem: {
    bg: { title: "Прием · Африканистика", description: "Прием за бакалавърската програма Африканистика към Софийския университет." },
    en: { title: "Admissions · African Studies", description: "Admissions for the BA in African Studies at Sofia University." },
    fr: { title: "Admission · Études africaines", description: "Admission à la licence d’études africaines de l’Université de Sofia." },
  },
  kariera: {
    bg: { title: "Реализация · Африканистика", description: "Професионална квалификация филолог африканист и възможности след бакалавърската програма." },
    en: { title: "Careers · African Studies", description: "The qualification of philologist in African studies and pathways after the BA." },
    fr: { title: "Débouchés · Études africaines", description: "La qualification de philologue en études africaines et les débouchés après la licence." },
  },
  mosaic: {
    bg: { title: "African Mosaic · Африканистика", description: "Електронното списание African Mosaic на катедра „Африканистика и Индо-тихоокеански изследвания“." },
    en: { title: "African Mosaic · African Studies", description: "African Mosaic, the journal of the Department of African and Indo-Pacific Studies." },
    fr: { title: "African Mosaic · Études africaines", description: "African Mosaic, la revue du département d’études africaines et indo-pacifiques." },
  },
  kontakt: {
    bg: { title: "Контакт · Африканистика", description: "Контакт с бакалавърската програма Африканистика, Софийски университет." },
    en: { title: "Contact · African Studies", description: "Contact the BA in African Studies at Sofia University." },
    fr: { title: "Contact · Études africaines", description: "Contact de la licence d’études africaines de l’Université de Sofia." },
  },
};
