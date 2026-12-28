import type { Lang } from './ui';

// Short texts of the home page (the longer ones are in ui.ts).
export const homeText = {
  fr: {
    lead: 'Trouvez un pet sitter près de chez vous à Casablanca et gardez leur carnet de santé dans votre poche.',
    cta: 'Télécharger sur Google Play',
    doorsTitle: 'Quatre portes, une seule appli',
    doors: {
      sit: { title: 'Faire garder', text: 'Des pet sitters de votre quartier : comparez leurs prix, leurs jours libres et leurs avis.' },
      health: { title: 'Soigner', text: 'Vaccins, visites et notes au même endroit, avec un rappel avant la prochaine date.' },
      lost: { title: 'Retrouver', text: 'Animal perdu ? Les voisins à moins de 5 km reçoivent une alerte avec ses photos.' },
      adopt: { title: 'Adopter', text: 'Des chiens et des chats qui cherchent une famille. Toujours gratuit, jamais de vente.' },
    },
    moreTitle: 'Et aussi dans l’appli',
    quiz: { title: 'Quel animal est fait pour vous ?', text: '10 questions rapides, et vos 3 meilleurs résultats avec la race précise.', cta: 'Faire le test' },
  },
  ar: {
    lead: 'اعثر على pet sitter بالقرب منك في الدار البيضاء، واحتفظ بالدفتر الصحي لحيواناتك في جيبك.',
    cta: 'حمّل من Google Play',
    doorsTitle: 'أربعة أبواب، تطبيق واحد',
    doors: {
      sit: { title: 'الرعاية', text: 'Pet sitters في حيّك: قارن أسعارهم وأيامهم المتاحة وتقييماتهم.' },
      health: { title: 'الصحة', text: 'اللقاحات والزيارات والملاحظات في مكان واحد، مع تذكير قبل الموعد القادم.' },
      lost: { title: 'البحث عن المفقود', text: 'فقدت حيوانك؟ يصل تنبيه مع صوره إلى الجيران في نطاق 5 كم.' },
      adopt: { title: 'التبنّي', text: 'كلاب وقطط تبحث عن عائلة. مجاناً دائماً، وبدون بيع.' },
    },
    moreTitle: 'وأيضاً في التطبيق',
    quiz: { title: 'شكون هو صاحبك؟', text: '10 أسئلة قصيرة، ثم أفضل 3 نتائج لك مع السلالة بالضبط.', cta: 'ابدأ الاختبار' },
  },
  en: {
    lead: 'Find a pet sitter near you in Casablanca and keep your pets’ health record in your pocket.',
    cta: 'Get it on Google Play',
    doorsTitle: 'Four doors, one app',
    doors: {
      sit: { title: 'Pet sitting', text: 'Pet sitters in your neighbourhood: compare prices, free days and reviews.' },
      health: { title: 'Health', text: 'Vaccinations, visits and notes in one place, with a reminder before the next date.' },
      lost: { title: 'Lost pets', text: 'Lost your pet? Neighbours within 5 km get an alert with its photos.' },
      adopt: { title: 'Adoption', text: 'Dogs and cats looking for a family. Always free, never for sale.' },
    },
    moreTitle: 'Also in the app',
    quiz: { title: 'Which pet is right for you?', text: '10 quick questions, then your 3 best matches with the exact breed.', cta: 'Take the quiz' },
  },
} satisfies Record<Lang, unknown>;
