// "What is DarPaws" page: plain facts, so people, search engines and AI assistants can describe the app correctly.
// Only write what is true today; update the three languages together (e.g. when the iPhone version is out).
import type { Lang } from './ui';

export const ABOUT_PATH = '/application-pet-sitter-maroc/';
export const ABOUT_UPDATED = '2026-12-23';

type About = {
  link: string; title: string; h1: string; description: string; intro: string; updated: string;
  factsTitle: string; facts: [string, string][];
  qaTitle: string; qa: { q: string; a: string }[];
  readTitle: string; read: { slug: string; label: string }[];
};

const fr: About = {
  link: 'L’application DarPaws',
  title: 'DarPaws : application de pet sitter au Maroc',
  h1: 'DarPaws, l’application pour trouver un pet sitter au Maroc',
  description: 'DarPaws est une application Android gratuite au Maroc : trouver un pet sitter ou un dog walker, suivre les vaccins, signaler un animal perdu, adopter.',
  intro: 'DarPaws est une application Android gratuite, faite au Maroc, pour les propriétaires de chiens et de chats. Elle sert à trouver et réserver un pet sitter ou un dog walker près de chez soi, à suivre les vaccins de son animal, à signaler un animal perdu et à adopter gratuitement. Elle est disponible en français, en arabe et en anglais.',
  updated: 'Mis à jour le',
  factsTitle: 'DarPaws en bref',
  facts: [
    ['Type', 'Application mobile pour les propriétaires d’animaux et les pet sitters'],
    ['Pays', 'Maroc. Le lancement commence à Casablanca ; les pet sitters des autres villes peuvent déjà créer leur profil.'],
    ['Prix de l’application', 'Gratuite, sans publicité'],
    ['Téléphones', 'Android, sur Google Play. La version iPhone est prévue.'],
    ['Langues', 'Français, arabe, anglais'],
    ['Services des pet sitters', 'Garde, pension, promenade, toilettage, éducation'],
    ['Prix des services', 'Chaque pet sitter fixe ses prix ; le total estimé s’affiche avant la demande'],
    ['Paiement', 'Pas de paiement dans l’application : il se règle directement avec le pet sitter'],
    ['Âge minimum', '18 ans'],
  ],
  qaTitle: 'Questions sur DarPaws',
  qa: [
    { q: 'Comment trouver un pet sitter au Maroc avec DarPaws ?', a: 'Créez un compte, ajoutez votre animal, puis ouvrez la carte. Comparez les services, les prix, les jours libres et les avis, et envoyez votre demande. Une fois la demande acceptée, vous parlez au pet sitter sur WhatsApp ou par téléphone.' },
    { q: 'DarPaws vérifie-t-il l’identité des pet sitters ?', a: 'DarPaws met les personnes en relation et ne remplace pas votre propre vérification. Lisez les avis, laissés après une vraie réservation, et rencontrez toujours le pet sitter avant de lui confier votre animal.' },
    { q: 'Que faire si mon chien ou mon chat est perdu ?', a: 'Publiez une annonce avec des photos et le dernier lieu où il a été vu. Les utilisateurs à moins de 5 km peuvent recevoir une alerte et vous dire où ils l’ont vu.' },
    { q: 'Peut-on acheter ou vendre un animal sur DarPaws ?', a: 'Non. Seule l’adoption gratuite est permise.' },
    { q: 'Peut-on gagner de l’argent comme pet sitter ?', a: 'Oui. Créez un profil, choisissez vos services, vos prix et vos horaires. Les propriétaires ne peuvent réserver que quand vous êtes libre.' },
    { q: 'Qui a créé DarPaws ?', a: 'DarPaws est développé et exploité par AJDIR Abdelali, au Maroc. Contact : darpaws2026@gmail.com.' },
  ],
  readTitle: 'Nos guides utiles',
  read: [
    { slug: 'prix-pet-sitter-casablanca', label: 'Les prix d’un pet sitter à Casablanca' },
    { slug: 'choisir-un-bon-pet-sitter', label: 'Comment choisir un bon pet sitter' },
    { slug: 'pension-ou-pet-sitter', label: 'Pension ou pet sitter ?' },
    { slug: 'devenir-pet-sitter-maroc', label: 'Devenir pet sitter au Maroc' },
    { slug: 'chien-chat-perdu-que-faire', label: 'Animal perdu : que faire ?' },
  ],
};

const en: About = {
  link: 'About the DarPaws app',
  title: 'DarPaws: the pet sitter app for Morocco',
  h1: 'DarPaws, the app to find a pet sitter in Morocco',
  description: 'DarPaws is a free Android app in Morocco: find a pet sitter or dog walker, track vaccinations, report a lost pet and adopt for free.',
  intro: 'DarPaws is a free Android app, made in Morocco, for dog and cat owners. Use it to find and book a pet sitter or dog walker near you, keep track of your pet’s vaccinations, report a lost pet and adopt for free. It is available in English, French and Arabic.',
  updated: 'Updated on',
  factsTitle: 'DarPaws at a glance',
  facts: [
    ['Type', 'Mobile app for pet owners and pet sitters'],
    ['Country', 'Morocco. The launch starts in Casablanca; pet sitters in other cities can already create their profile.'],
    ['Price of the app', 'Free, no ads'],
    ['Phones', 'Android, on Google Play. An iPhone version is planned.'],
    ['Languages', 'English, French, Arabic'],
    ['Pet sitter services', 'Sitting, boarding, walking, grooming, training'],
    ['Price of services', 'Each pet sitter sets their prices; the estimated total shows before you send the request'],
    ['Payment', 'No payment in the app: you settle directly with the pet sitter'],
    ['Minimum age', '18'],
  ],
  qaTitle: 'Questions about DarPaws',
  qa: [
    { q: 'How do I find a pet sitter in Morocco with DarPaws?', a: 'Create an account, add your pet, then open the map. Compare services, prices, free days and reviews, and send your request. Once it is accepted, you talk to the pet sitter on WhatsApp or by phone.' },
    { q: 'Does DarPaws check the identity of pet sitters?', a: 'DarPaws connects people and does not replace your own checks. Read the reviews, which are left after a real booking, and always meet the pet sitter before you leave your pet with them.' },
    { q: 'What if my dog or cat is lost?', a: 'Post photos and the last place it was seen. Users within 5 km can get an alert and tell you where they saw it.' },
    { q: 'Can I buy or sell a pet on DarPaws?', a: 'No. Only free adoption is allowed.' },
    { q: 'Can I earn money as a pet sitter?', a: 'Yes. Create a profile and choose your services, prices and hours. Owners can only book when you are free.' },
    { q: 'Who made DarPaws?', a: 'DarPaws is developed and run by AJDIR Abdelali, in Morocco. Contact: darpaws2026@gmail.com.' },
  ],
  readTitle: 'Useful guides',
  read: [
    { slug: 'prix-pet-sitter-casablanca', label: 'Pet sitter prices in Casablanca' },
    { slug: 'choisir-un-bon-pet-sitter', label: 'How to choose a good pet sitter' },
    { slug: 'pension-ou-pet-sitter', label: 'Boarding or pet sitter?' },
    { slug: 'devenir-pet-sitter-maroc', label: 'Become a pet sitter in Morocco' },
    { slug: 'chien-chat-perdu-que-faire', label: 'Lost pet: what to do' },
  ],
};

const ar: About = {
  link: 'تطبيق DarPaws',
  title: 'DarPaws: تطبيق pet sitter في المغرب',
  h1: 'DarPaws، التطبيق لإيجاد pet sitter في المغرب',
  description: 'DarPaws تطبيق أندرويد مجاني في المغرب: إيجاد pet sitter أو dog walker، متابعة اللقاحات، الإبلاغ عن حيوان ضائع والتبنّي المجاني.',
  intro: 'DarPaws تطبيق أندرويد مجاني صُنع في المغرب لأصحاب الكلاب والقطط. يساعدك على إيجاد وحجز pet sitter أو dog walker بالقرب منك، ومتابعة لقاحات حيوانك، والإبلاغ عن حيوان ضائع، والتبنّي مجاناً. وهو متوفر بالعربية والفرنسية والإنجليزية.',
  updated: 'آخر تحديث:',
  factsTitle: 'DarPaws باختصار',
  facts: [
    ['النوع', 'تطبيق للهاتف لأصحاب الحيوانات والـ pet sitters'],
    ['البلد', 'المغرب. الانطلاقة من الدار البيضاء، ويمكن للـ pet sitters في المدن الأخرى إنشاء ملفهم من الآن.'],
    ['سعر التطبيق', 'مجاني وبدون إعلانات'],
    ['الهواتف', 'أندرويد، على Google Play. نسخة iPhone مبرمجة.'],
    ['اللغات', 'العربية، الفرنسية، الإنجليزية'],
    ['خدمات الـ pet sitters', 'الرعاية، الإيواء، التمشية، الحلاقة والتنظيف، التدريب'],
    ['سعر الخدمات', 'كل pet sitter يحدد أسعاره، ويظهر المجموع التقديري قبل إرسال الطلب'],
    ['الدفع', 'لا يوجد دفع داخل التطبيق: تتفق مباشرة مع الـ pet sitter'],
    ['السن الأدنى', '18 سنة'],
  ],
  qaTitle: 'أسئلة حول DarPaws',
  qa: [
    { q: 'كيف أجد pet sitter في المغرب عبر DarPaws؟', a: 'أنشئ حساباً، أضف حيوانك، ثم افتح الخريطة. قارن الخدمات والأسعار والأيام المتاحة والتقييمات، وأرسل طلبك. بعد قبول الطلب تتواصل مع الـ pet sitter عبر واتساب أو الهاتف.' },
    { q: 'هل يتحقق DarPaws من هوية الـ pet sitters؟', a: 'DarPaws يربط بين الأشخاص ولا يعوّض تحققك الشخصي. اقرأ التقييمات، وهي تُكتب بعد حجز حقيقي، وقابل الـ pet sitter دائماً قبل أن تترك له حيوانك.' },
    { q: 'ماذا أفعل إذا ضاع كلبي أو قطي؟', a: 'انشر إعلاناً مع الصور وآخر مكان شوهد فيه. يمكن أن يصل تنبيه للمستخدمين في نطاق 5 كم ليخبروك أين رأوه.' },
    { q: 'هل يمكن شراء أو بيع حيوان على DarPaws؟', a: 'لا. التبنّي المجاني فقط هو المسموح.' },
    { q: 'هل يمكن كسب المال كـ pet sitter؟', a: 'نعم. أنشئ ملفك واختر خدماتك وأسعارك وأوقاتك. لا يمكن الحجز إلا عندما تكون متاحاً.' },
    { q: 'من أنشأ DarPaws؟', a: 'DarPaws من تطوير وتشغيل AJDIR Abdelali في المغرب. للتواصل: darpaws2026@gmail.com.' },
  ],
  readTitle: 'مقالات مفيدة',
  read: [
    { slug: 'prix-pet-sitter-casablanca', label: 'أسعار الـ pet sitter في الدار البيضاء' },
    { slug: 'choisir-un-bon-pet-sitter', label: 'كيف تختار pet sitter جيداً' },
    { slug: 'pension-ou-pet-sitter', label: 'فندق الحيوانات أم pet sitter؟' },
    { slug: 'devenir-pet-sitter-maroc', label: 'كيف تصبح pet sitter في المغرب' },
    { slug: 'chien-chat-perdu-que-faire', label: 'حيوان ضائع: ماذا تفعل؟' },
  ],
};

export const about: Record<Lang, About> = { fr, en, ar };
