// "Which pet suits you?" quiz: questions, pets and scoring data.
// Never add breeds banned by law 56-12 (Pitbull, Staffordshire, Mastiff, Boerboel, Tosa)
// or protected wild species (law 29-05: tortoises, Barbary macaque, wild birds…).
// Arabic texts are in Darija on purpose (quiz audience). Breed names stay in Latin letters.
import credits from './quiz-credits.json';

export type QLang = 'fr' | 'en' | 'ar';
type T = Record<QLang, string>;

/** 1 = low … 3 = high */
type L = 1 | 2 | 3;
export interface Pet {
  id: string;
  group: 'dog' | 'cat' | 'bird' | 'small' | 'fish';
  name: T;
  tip: T;
  size: 's' | 'm' | 'l';
  life: string;
  cost: [number, number]; // MAD per month, rough estimate (food + basic care)
  space: L;   // home needed: 1 small flat, 2 flat, 3 house/garden
  time: L;    // daily time needed
  alone: L;   // how well it copes alone: 1 badly, 3 fine
  budget: L;
  kids: 0 | 1 | 2; // with young children: 0 no, 1 careful, 2 good
  shed: 0 | 1 | 2; // hair/feather dust (allergies)
  exp: L;     // experience needed
  energy: L;
  mess: L;    // hair, noise, cleaning
  travel: L;  // how hard when you travel
}

export const questions: { id: string; q: T; a: T[] }[] = [
  { id: 'home', q: { ar: 'فين ساكن؟', fr: 'Où habitez-vous ?', en: 'Where do you live?' }, a: [
    { ar: 'ستوديو ولا شقة صغيرة', fr: 'Studio ou petit appartement', en: 'Studio or small flat' },
    { ar: 'شقة متوسطة ولا كبيرة', fr: 'Appartement moyen ou grand', en: 'Medium or large flat' },
    { ar: 'دار فيها جردة ولا سطح كبير', fr: 'Maison avec jardin ou grande terrasse', en: 'House with a garden or big terrace' } ] },
  { id: 'time', q: { ar: 'شحال من وقت تقدر تعطي للحيوان كل نهار؟', fr: 'Combien de temps pouvez-vous lui consacrer par jour ?', en: 'How much time can you give a pet each day?' }, a: [
    { ar: 'أقل من نص ساعة', fr: 'Moins de 30 minutes', en: 'Less than 30 minutes' },
    { ar: 'تقريبا ساعة', fr: 'Environ 1 heure', en: 'About 1 hour' },
    { ar: 'جوج سوايع ولا كثر', fr: '2 heures ou plus', en: '2 hours or more' } ] },
  { id: 'alone', q: { ar: 'شحال غادي يبقى الحيوان بوحدو فالدار كل نهار؟', fr: 'Combien de temps restera-t-il seul chaque jour ?', en: 'How long will the pet be alone each day?' }, a: [
    { ar: 'كثر من 8 سوايع', fr: 'Plus de 8 heures', en: 'More than 8 hours' },
    { ar: 'بين 4 و 8 سوايع', fr: 'Entre 4 et 8 heures', en: 'Between 4 and 8 hours' },
    { ar: 'قليل، ديما كاين شي حد', fr: 'Rarement, il y a souvent quelqu\'un', en: 'Rarely, someone is usually home' } ] },
  { id: 'budget', q: { ar: 'شحال تقدر تصرف عليه فالشهر (ماكلة، بيطري…)؟', fr: 'Quel budget par mois (nourriture, vétérinaire…) ?', en: 'Monthly budget (food, vet…)?' }, a: [
    { ar: 'أقل من 200 درهم', fr: 'Moins de 200 DH', en: 'Under 200 MAD' },
    { ar: 'بين 200 و 500 درهم', fr: 'Entre 200 et 500 DH', en: '200 to 500 MAD' },
    { ar: 'كثر من 500 درهم', fr: 'Plus de 500 DH', en: 'Over 500 MAD' } ] },
  { id: 'kids', q: { ar: 'واش كاينين دراري صغار (أقل من 6 سنين) فالدار؟', fr: 'Y a-t-il de jeunes enfants (moins de 6 ans) à la maison ?', en: 'Are there young children (under 6) at home?' }, a: [
    { ar: 'إيه', fr: 'Oui', en: 'Yes' },
    { ar: 'لا', fr: 'Non', en: 'No' } ] },
  { id: 'allergy', q: { ar: 'واش شي حد فالدار عندو الحساسية من الشعر ولا الريش؟', fr: 'Quelqu\'un est-il allergique aux poils ou aux plumes ?', en: 'Is anyone at home allergic to fur or feathers?' }, a: [
    { ar: 'إيه', fr: 'Oui', en: 'Yes' },
    { ar: 'ما عرفتش', fr: 'Je ne sais pas', en: 'Not sure' },
    { ar: 'لا', fr: 'Non', en: 'No' } ] },
  { id: 'exp', q: { ar: 'واش عمرك ربيتي شي حيوان؟', fr: 'Avez-vous déjà eu un animal ?', en: 'Have you had a pet before?' }, a: [
    { ar: 'لا، هادي أول مرة', fr: 'Non, ce serait le premier', en: 'No, it would be my first' },
    { ar: 'شوية', fr: 'Un peu', en: 'A little' },
    { ar: 'إيه، عندي تجربة كبيرة', fr: 'Oui, beaucoup d\'expérience', en: 'Yes, lots of experience' } ] },
  { id: 'energy', q: { ar: 'كيفاش كتعيش نهارك؟', fr: 'Votre rythme de vie ?', en: 'What is your lifestyle like?' }, a: [
    { ar: 'هادئ، كنحب نرتاح فالدار', fr: 'Calme, j\'aime rester à la maison', en: 'Calm, I like staying home' },
    { ar: 'كنتمشى شوية كل نهار', fr: 'Je marche un peu chaque jour', en: 'I walk a bit every day' },
    { ar: 'رياضي، كنحب نخرج ونجري', fr: 'Sportif, j\'aime sortir et courir', en: 'Sporty, I love going out and running' } ] },
  { id: 'mess', q: { ar: 'واش كيقلقك الشعر فالدار، الصداع ولا الوسخ؟', fr: 'Les poils, le bruit ou le désordre vous dérangent ?', en: 'Do hair, noise or mess bother you?' }, a: [
    { ar: 'إيه، بزاف', fr: 'Oui, beaucoup', en: 'Yes, a lot' },
    { ar: 'شوية', fr: 'Un peu', en: 'A little' },
    { ar: 'لا، عادي', fr: 'Non, ça va', en: 'No, that\'s fine' } ] },
  { id: 'travel', q: { ar: 'واش كتسافر بزاف؟', fr: 'Voyagez-vous souvent ?', en: 'Do you travel often?' }, a: [
    { ar: 'إيه، بزاف', fr: 'Oui, souvent', en: 'Yes, often' },
    { ar: 'مرة مرة', fr: 'De temps en temps', en: 'Sometimes' },
    { ar: 'قليل', fr: 'Rarement', en: 'Rarely' } ] },
];

const P = (id: string, group: Pet['group'], name: T, tip: T, size: Pet['size'], life: string, cost: [number, number],
  [space, time, alone, budget, kids, shed, exp, energy, mess, travel]: number[]): Pet =>
  ({ id, group, name, tip, size, life, cost, space, time, alone, budget, kids, shed, exp, energy, mess, travel } as Pet);

export const pets: Pet[] = [
  // ——— Dogs ———
  P('beldi-dog', 'dog', { ar: 'الكلب البلدي', fr: 'Chien beldi', en: 'Beldi dog' },
    { ar: 'قوي ووفي ومتعوّد على الجو ديال المغرب. إلا جا من الزنقة، خاصو الصبر فالسيمانات الأولى.', fr: 'Robuste, fidèle et habitué au climat marocain. S\'il vient de la rue, soyez patient les premières semaines.', en: 'Tough, loyal and used to the Moroccan climate. If it comes from the street, be patient for the first weeks.' },
    'm', '12–15', [300, 550], [2, 2, 2, 2, 2, 1, 1, 2, 2, 2]),
  P('sloughi', 'dog', { ar: 'Sloughi (السلوقي)', fr: 'Sloughi', en: 'Sloughi' },
    { ar: 'الكلب المغربي ديال الجري. هادئ فالدار، ولكن خاصو يجري كل نهار فبلاصة مسدودة.', fr: 'Le lévrier marocain. Calme à la maison, mais il doit courir chaque jour dans un espace clos.', en: 'Morocco\'s sighthound. Calm at home, but needs a daily run in a fenced area.' },
    'l', '12–16', [450, 800], [3, 3, 2, 2, 1, 0, 2, 3, 1, 2]),
  P('golden', 'dog', { ar: 'Golden Retriever', fr: 'Golden Retriever', en: 'Golden Retriever' },
    { ar: 'حنين بزاف مع الدراري. ولكن كيطيّح الشعر بزاف وخاصو خرجات طويلة كل نهار.', fr: 'Très doux avec les enfants, mais perd beaucoup de poils et a besoin de longues sorties.', en: 'Very gentle with kids, but sheds a lot and needs long walks every day.' },
    'l', '10–12', [600, 1000], [3, 3, 1, 3, 2, 2, 1, 3, 3, 2]),
  P('labrador', 'dog', { ar: 'Labrador', fr: 'Labrador', en: 'Labrador' },
    { ar: 'زوين مع العائلة وساهل فالتربية. كيبغي الماكلة بزاف، رد البال للوزن ديالو.', fr: 'Parfait en famille et facile à éduquer. Très gourmand : surveillez son poids.', en: 'Great with families and easy to train. Loves food: watch its weight.' },
    'l', '10–12', [600, 1000], [3, 3, 1, 3, 2, 2, 1, 3, 3, 2]),
  P('german-shepherd', 'dog', { ar: 'Berger Allemand', fr: 'Berger allemand', en: 'German Shepherd' },
    { ar: 'ذكي وحارس مزيان، ولكن خاصو التدريب وشي خدمة كل نهار، وإلا كيتقلق.', fr: 'Intelligent et bon gardien, mais il lui faut de l\'éducation et une activité chaque jour.', en: 'Smart and a good guard, but needs training and a task every day.' },
    'l', '9–13', [650, 1100], [3, 3, 1, 3, 1, 2, 3, 3, 2, 3]),
  P('malinois', 'dog', { ar: 'Malinois', fr: 'Malinois', en: 'Malinois' },
    { ar: 'طاقة كبيرة بزاف. كيصلح غير للي عندو التجربة والوقت باش يدرّبو كل نهار.', fr: 'Énergie énorme. Seulement pour les maîtres expérimentés qui l\'entraînent chaque jour.', en: 'Huge energy. Only for experienced owners who train it daily.' },
    'l', '12–14', [600, 1000], [3, 3, 1, 3, 1, 1, 3, 3, 2, 3]),
  P('husky', 'dog', { ar: 'Husky', fr: 'Husky', en: 'Husky' },
    { ar: 'زوين بزاف، ولكن السخانة ديال المغرب صعيبة عليه، وكيهرب وكيطيّح الشعر بزاف.', fr: 'Magnifique, mais la chaleur du Maroc est dure pour lui ; il fugue et perd beaucoup de poils.', en: 'Beautiful, but Morocco\'s heat is hard on it; it escapes and sheds a lot.' },
    'l', '12–14', [600, 1000], [3, 3, 1, 3, 2, 2, 3, 3, 3, 3]),
  P('poodle', 'dog', { ar: 'Caniche', fr: 'Caniche', en: 'Poodle' },
    { ar: 'تقريبا ما كيطيّحش الشعر وذكي بزاف. خاصو الحلاقة كل شهر ولا جوج.', fr: 'Ne perd presque pas de poils et très intelligent. Toilettage toutes les 6 à 8 semaines.', en: 'Barely sheds and very clever. Needs grooming every 6–8 weeks.' },
    's', '12–15', [300, 550], [1, 2, 2, 2, 2, 0, 1, 2, 1, 1]),
  P('shih-tzu', 'dog', { ar: 'Shih Tzu', fr: 'Shih Tzu', en: 'Shih Tzu' },
    { ar: 'هادئ وكيناسب الشقة. خاصو التمشيط كل نهار، وما كيتحمّلش السخانة.', fr: 'Calme et parfait en appartement. Brossage quotidien, et il supporte mal la chaleur.', en: 'Calm and great in a flat. Daily brushing, and it copes badly with heat.' },
    's', '10–16', [300, 500], [1, 1, 2, 2, 1, 0, 1, 1, 1, 1]),
  P('chihuahua', 'dog', { ar: 'Chihuahua', fr: 'Chihuahua', en: 'Chihuahua' },
    { ar: 'صغير ورخيص فالماكلة، ولكن ضعيف: ما كيصلحش مع الدراري الصغار، وكينبح بزاف.', fr: 'Petit et économique, mais fragile : pas idéal avec de jeunes enfants, et il aboie beaucoup.', en: 'Small and cheap to feed, but fragile: not ideal with young kids, and it barks a lot.' },
    's', '12–20', [200, 350], [1, 1, 2, 1, 0, 1, 1, 1, 1, 1]),
  P('bichon', 'dog', { ar: 'Bichon', fr: 'Bichon frisé', en: 'Bichon Frisé' },
    { ar: 'فرحان ديما وما كيطيّحش الشعر بزاف. ولكن ما كيبغيش يبقى بوحدو.', fr: 'Toujours joyeux et perd peu de poils, mais déteste rester seul.', en: 'Always cheerful and sheds little, but hates being alone.' },
    's', '12–15', [300, 500], [1, 2, 1, 2, 2, 0, 1, 2, 1, 1]),
  P('maltese', 'dog', { ar: 'Bichon Maltais', fr: 'Bichon maltais', en: 'Maltese' },
    { ar: 'صغير وحنين، كيناسب الشقة. خاصو التمشيط والصحبة.', fr: 'Petit et câlin, idéal en appartement. Il a besoin de brossage et de compagnie.', en: 'Small and cuddly, ideal for a flat. Needs brushing and company.' },
    's', '12–15', [300, 500], [1, 1, 1, 2, 1, 0, 1, 1, 1, 1]),
  P('beagle', 'dog', { ar: 'Beagle', fr: 'Beagle', en: 'Beagle' },
    { ar: 'زوين مع الدراري، ولكن كيتبع الريحة وكيهرب، وكيعوي إلا بقى بوحدو.', fr: 'Super avec les enfants, mais il suit son nez, fugue et hurle quand il est seul.', en: 'Great with kids, but follows its nose, wanders off and howls when alone.' },
    'm', '12–15', [350, 600], [2, 3, 1, 2, 2, 1, 2, 3, 3, 2]),
  P('border-collie', 'dog', { ar: 'Border Collie', fr: 'Border Collie', en: 'Border Collie' },
    { ar: 'أذكى كلب. إلا ما خدمش بالراس والرجلين كل نهار، كيقلق وكيخسّر.', fr: 'Le plus intelligent. Sans activité physique et mentale chaque jour, il s\'ennuie et détruit.', en: 'The smartest dog. Without daily physical and mental work it gets bored and destructive.' },
    'm', '12–15', [400, 700], [3, 3, 1, 2, 2, 1, 3, 3, 2, 2]),
  P('cocker', 'dog', { ar: 'Cocker', fr: 'Cocker', en: 'Cocker Spaniel' },
    { ar: 'حنين ومزيان مع العائلة. نقّي ليه الودنين كل سيمانة.', fr: 'Affectueux et familial. Nettoyez ses oreilles chaque semaine.', en: 'Affectionate and family-friendly. Clean its ears every week.' },
    'm', '12–14', [350, 600], [2, 2, 1, 2, 2, 1, 1, 2, 2, 2]),
  P('yorkshire', 'dog', { ar: 'Yorkshire', fr: 'Yorkshire', en: 'Yorkshire Terrier' },
    { ar: 'صغير وشجاع، كيناسب الشقة. رد البال للسنان ديالو.', fr: 'Petit et courageux, idéal en appartement. Surveillez ses dents.', en: 'Small and brave, ideal for a flat. Look after its teeth.' },
    's', '13–16', [250, 450], [1, 1, 2, 2, 1, 0, 1, 2, 1, 1]),
  P('french-bulldog', 'dog', { ar: 'Bouledogue Français', fr: 'Bouledogue français', en: 'French Bulldog' },
    { ar: 'ظريف وهادئ، ولكن كيتنفّس بصعوبة: ما تخرجوش فالسخانة، والبيطري ممكن يكون غالي.', fr: 'Drôle et calme, mais respire mal : jamais d\'effort à la chaleur, et le vétérinaire peut coûter cher.', en: 'Funny and calm, but breathes poorly: no exercise in the heat, and vet bills can be high.' },
    's', '10–12', [400, 800], [1, 1, 2, 3, 2, 1, 1, 1, 2, 2]),
  P('pug', 'dog', { ar: 'Carlin (Pug)', fr: 'Carlin', en: 'Pug' },
    { ar: 'كيبغي الناس والدراري، ولكن كيطيّح الشعر وما كيتحمّلش السخانة.', fr: 'Adore les gens et les enfants, mais perd ses poils et craint la chaleur.', en: 'Loves people and kids, but sheds and can\'t take the heat.' },
    's', '12–15', [300, 600], [1, 1, 2, 2, 2, 2, 1, 1, 2, 2]),
  P('cavalier', 'dog', { ar: 'Cavalier King Charles', fr: 'Cavalier King Charles', en: 'Cavalier King Charles' },
    { ar: 'من أحنّ الكلاب. خاصو صحبة، وفحص القلب عند البيطري.', fr: 'L\'un des chiens les plus doux. Il a besoin de compagnie et d\'un contrôle du cœur.', en: 'One of the gentlest dogs. Needs company and heart check-ups.' },
    's', '9–14', [350, 600], [1, 2, 1, 2, 2, 1, 1, 2, 1, 1]),
  P('jack-russell', 'dog', { ar: 'Jack Russell', fr: 'Jack Russell', en: 'Jack Russell' },
    { ar: 'صغير ولكن طاقة كبيرة بزاف: كيحفر، كينبح، وخاصو اللعب بزاف.', fr: 'Petit mais plein d\'énergie : il creuse, aboie et doit beaucoup jouer.', en: 'Small but full of energy: digs, barks and needs lots of play.' },
    's', '13–16', [300, 500], [2, 3, 1, 2, 1, 1, 2, 3, 3, 2]),
  P('dachshund', 'dog', { ar: 'Teckel', fr: 'Teckel', en: 'Dachshund' },
    { ar: 'ظريف وعنيد. الضهر ديالو ضعيف: بعّدو من الدروج والنقزان.', fr: 'Drôle et têtu. Son dos est fragile : évitez escaliers et sauts.', en: 'Funny and stubborn. Its back is fragile: avoid stairs and jumping.' },
    's', '12–16', [300, 500], [1, 2, 2, 2, 1, 1, 1, 2, 2, 1]),

  // ——— Cats ———
  P('beldi-cat', 'cat', { ar: 'القط البلدي', fr: 'Chat beldi', en: 'Beldi cat' },
    { ar: 'قوي وصحتو مزيانة وكيتأقلم مع كلشي. بزاف منهم كيتسناو شي دار.', fr: 'Robuste, en bonne santé et adaptable. Beaucoup attendent une famille.', en: 'Tough, healthy and adaptable. Many are waiting for a home.' },
    'm', '12–18', [150, 350], [1, 1, 3, 1, 2, 1, 1, 2, 1, 1]),
  P('persian', 'cat', { ar: 'Persan', fr: 'Persan', en: 'Persian' },
    { ar: 'هادئ وكيبغي الدار، ولكن خاصو التمشيط كل نهار وتنقية العينين.', fr: 'Calme et casanier, mais brossage quotidien et nettoyage des yeux.', en: 'Calm and home-loving, but needs daily brushing and eye cleaning.' },
    'm', '12–17', [300, 550], [1, 2, 3, 2, 1, 2, 1, 1, 2, 1]),
  P('siamese', 'cat', { ar: 'Siamois', fr: 'Siamois', en: 'Siamese' },
    { ar: 'كيهضر بزاف (كيموّو) وكيبغي الصحبة. ما كيحملش يبقى بوحدو بزاف.', fr: 'Très bavard et très attaché. Il supporte mal la solitude.', en: 'Very talkative and attached. Doesn\'t like being alone.' },
    'm', '12–20', [200, 400], [1, 2, 1, 1, 2, 1, 1, 3, 2, 2]),
  P('maine-coon', 'cat', { ar: 'Maine Coon', fr: 'Maine Coon', en: 'Maine Coon' },
    { ar: 'قط كبير وحنين بحال شي كلب. خاصو بلاصة والتمشيط.', fr: 'Grand chat doux comme un chien. Il lui faut de l\'espace et du brossage.', en: 'A big cat, gentle like a dog. Needs space and brushing.' },
    'l', '12–15', [300, 550], [2, 2, 2, 2, 2, 2, 1, 2, 2, 1]),
  P('british', 'cat', { ar: 'British Shorthair', fr: 'British Shorthair', en: 'British Shorthair' },
    { ar: 'هادئ ومستقل، كيحمل يبقى بوحدو. رد البال للوزن.', fr: 'Calme et indépendant, supporte bien la solitude. Attention au poids.', en: 'Calm and independent, copes well alone. Watch its weight.' },
    'm', '12–17', [250, 450], [1, 1, 3, 2, 2, 1, 1, 1, 1, 1]),
  P('ragdoll', 'cat', { ar: 'Ragdoll', fr: 'Ragdoll', en: 'Ragdoll' },
    { ar: 'حنين بزاف وكيتهزّ بحال الدمية. خاصو يبقى داخل الدار.', fr: 'Très doux, se laisse porter comme une poupée. À garder à l\'intérieur.', en: 'Very gentle, goes limp like a doll when held. Keep it indoors.' },
    'l', '12–17', [300, 500], [1, 2, 1, 2, 2, 1, 1, 1, 1, 1]),
  P('bengal', 'cat', { ar: 'Bengal', fr: 'Bengal', en: 'Bengal' },
    { ar: 'نشيط بزاف وكيطلع لكلشي. خاصو اللعب والبلاصة كل نهار.', fr: 'Très actif, grimpe partout. Il a besoin de jeux et d\'espace chaque jour.', en: 'Very active and climbs everything. Needs play and space every day.' },
    'm', '12–16', [300, 600], [2, 3, 1, 3, 1, 0, 2, 3, 3, 2]),
  P('sphynx', 'cat', { ar: 'Sphynx', fr: 'Sphynx', en: 'Sphynx' },
    { ar: 'بلا شعر، ولكن خاصو دوش كل سيمانة، وكيبرد وكتحرقو الشمس.', fr: 'Sans poils, mais bain chaque semaine ; il a froid et craint le soleil.', en: 'Hairless, but needs a weekly bath; gets cold and sunburnt.' },
    'm', '9–15', [350, 650], [1, 2, 1, 3, 2, 0, 2, 2, 2, 2]),
  P('siberian', 'cat', { ar: 'Sibérien', fr: 'Sibérien', en: 'Siberian' },
    { ar: 'حنين ولعّاب. الفرو ديالو كثيف: التمشيط، والبرودة والما فالصيف.', fr: 'Câlin et joueur. Fourrure épaisse : brossage, fraîcheur et eau en été.', en: 'Cuddly and playful. Thick coat: brushing, a cool spot and water in summer.' },
    'l', '11–15', [300, 550], [1, 2, 2, 2, 2, 2, 1, 2, 2, 1]),
  P('norwegian', 'cat', { ar: 'Norvégien', fr: 'Chat des forêts norvégiennes', en: 'Norwegian Forest' },
    { ar: 'كيبغي يطلع للعالي. دير ليه شجرة ديال القطط، ورد البال للسخانة.', fr: 'Il adore grimper : prévoyez un arbre à chat, et attention à la chaleur.', en: 'Loves to climb: get a cat tree, and mind the heat.' },
    'l', '14–16', [300, 550], [2, 2, 2, 2, 2, 2, 1, 2, 2, 1]),
  P('angora', 'cat', { ar: 'Angora Turc', fr: 'Angora turc', en: 'Turkish Angora' },
    { ar: 'زوين ونشيط وكيبغي اللعب. شعرو ما كيتعقّدش بزاف.', fr: 'Élégant, vif et joueur. Son poil fait peu de nœuds.', en: 'Elegant, lively and playful. Its coat rarely tangles.' },
    'm', '12–18', [250, 450], [1, 2, 2, 2, 1, 1, 1, 3, 2, 1]),
  P('russian-blue', 'cat', { ar: 'Bleu Russe', fr: 'Bleu russe', en: 'Russian Blue' },
    { ar: 'حشومي شوية وكيبغي الروتين والهدوء. مزيان للشقة.', fr: 'Un peu timide, aime le calme et la routine. Parfait en appartement.', en: 'A bit shy, likes calm and routine. Great for a flat.' },
    'm', '15–20', [250, 450], [1, 1, 2, 2, 1, 1, 1, 2, 1, 1]),

  // ——— Birds ———
  P('budgie', 'bird', { ar: 'البادج (Perruche)', fr: 'Perruche ondulée', en: 'Budgie' },
    { ar: 'ساهل فالبداية وما غاليش. ربّي جوج باش ما يبقاش بوحدو.', fr: 'Facile pour débuter et peu coûteuse. Prenez-en deux pour qu\'elle ne soit pas seule.', en: 'Easy for beginners and cheap. Keep two so it isn\'t lonely.' },
    's', '5–10', [50, 120], [1, 1, 2, 1, 2, 1, 1, 2, 2, 1]),
  P('canary', 'bird', { ar: 'الكناري', fr: 'Canari', en: 'Canary' },
    { ar: 'كيغني (الذكر). ما كيبغيش يتشدّ باليد، ولكن ساهل فالعناية.', fr: 'Le mâle chante. Il n\'aime pas être manipulé, mais il est simple à soigner.', en: 'The male sings. Doesn\'t like being handled, but is easy to care for.' },
    's', '10–15', [50, 120], [1, 1, 3, 1, 1, 1, 1, 1, 2, 1]),
  P('cockatiel', 'bird', { ar: 'Calopsitte', fr: 'Calopsitte', en: 'Cockatiel' },
    { ar: 'اجتماعي وكيصفّر. فيه غبرة ديال الريش: ماشي مزيان للحساسية.', fr: 'Sociable et siffleur. Il produit une poudre de plumes : à éviter en cas d\'allergie.', en: 'Social and whistles. Makes feather dust: avoid with allergies.' },
    's', '15–25', [80, 180], [1, 2, 1, 1, 2, 2, 1, 2, 2, 2]),
  P('lovebird', 'bird', { ar: 'Inséparable', fr: 'Inséparable', en: 'Lovebird' },
    { ar: 'صغير ولكن كيغوّت بزاف، وتقدر تعضّ. خاصو صاحب.', fr: 'Petit mais bruyant, et peut pincer. Il a besoin d\'un compagnon.', en: 'Small but loud, and can nip. Needs a companion.' },
    's', '10–15', [60, 150], [1, 2, 1, 1, 1, 1, 2, 2, 3, 1]),
  P('zebra-finch', 'bird', { ar: 'Diamant mandarin', fr: 'Diamant mandarin', en: 'Zebra finch' },
    { ar: 'طير صغير كيتشاف أكثر من ما كيتشدّ. ربّي جوج ولا كثر.', fr: 'Petit oiseau à regarder plus qu\'à manipuler. À garder par deux ou plus.', en: 'A small bird to watch rather than handle. Keep two or more.' },
    's', '5–9', [40, 100], [1, 1, 3, 1, 1, 1, 1, 1, 2, 1]),
  P('pigeon', 'bird', { ar: 'الحمام', fr: 'Pigeon domestique', en: 'Domestic pigeon' },
    { ar: 'خاصو برج ولا بلاصة فالسطح، وكيوسّخ شوية. كيرجع ديما لدارو.', fr: 'Il lui faut un pigeonnier ou un toit, et il salit un peu. Il revient toujours chez lui.', en: 'Needs a loft or roof space, and is a bit messy. Always finds its way home.' },
    's', '10–15', [60, 150], [3, 2, 3, 1, 2, 2, 2, 2, 3, 2]),

  // ——— Small animals ———
  P('rabbit', 'small', { ar: 'الأرنب', fr: 'Lapin', en: 'Rabbit' },
    { ar: 'ماشي حيوان ديال القفص كل النهار: خاصو يتحرك فالدار، والـ foin ديما قدامو.', fr: 'Pas un animal de cage toute la journée : il doit circuler et avoir du foin à volonté.', en: 'Not a cage-all-day pet: it needs free time and unlimited hay.' },
    's', '8–12', [150, 300], [2, 2, 2, 1, 1, 1, 1, 2, 2, 2]),
  P('hamster', 'small', { ar: 'Hamster', fr: 'Hamster', en: 'Hamster' },
    { ar: 'كيفيق بالليل وكيعضّ إلا فيّقتيه. ماشي مزيان للدراري الصغار.', fr: 'Il vit la nuit et mord s\'il est réveillé. Pas idéal pour de jeunes enfants.', en: 'Lives at night and bites if woken. Not ideal for young kids.' },
    's', '2–3', [60, 120], [1, 1, 3, 1, 0, 1, 1, 1, 1, 1]),
  P('guinea-pig', 'small', { ar: 'Cochon d\'Inde', fr: 'Cochon d\'Inde', en: 'Guinea pig' },
    { ar: 'حنين ومزيان مع الدراري. ربّي جوج، وعطيه الخضرة فيها فيتامين C.', fr: 'Doux et adapté aux enfants. Prenez-en deux et donnez des légumes riches en vitamine C.', en: 'Gentle and good with kids. Keep two and give vitamin C-rich veg.' },
    's', '5–8', [120, 250], [1, 1, 3, 1, 2, 1, 1, 1, 2, 1]),

  // ——— Fish ———
  P('goldfish', 'fish', { ar: 'Poisson rouge', fr: 'Poisson rouge', en: 'Goldfish' },
    { ar: 'خاصو أكواريوم كبير بالفيلتر، ماشي البوكال الصغير.', fr: 'Il lui faut un grand aquarium avec filtre, pas un petit bocal.', en: 'Needs a big tank with a filter, not a small bowl.' },
    's', '10–15', [50, 120], [1, 1, 3, 1, 2, 0, 1, 1, 1, 1]),
  P('betta', 'fish', { ar: 'Betta', fr: 'Combattant (Betta)', en: 'Betta' },
    { ar: 'زوين بالألوان ديالو. ذكر واحد فالأكواريوم، والما سخون شوية.', fr: 'Superbe et coloré. Un seul mâle par bac, eau légèrement chauffée.', en: 'Stunning colours. One male per tank, slightly heated water.' },
    's', '3–5', [40, 80], [1, 1, 3, 1, 2, 0, 1, 1, 1, 1]),
  P('guppy', 'fish', { ar: 'Guppy', fr: 'Guppy', en: 'Guppy' },
    { ar: 'ساهل بزاف للبداية، ولكن كيكثرو بالزربة!', fr: 'Très facile pour débuter, mais ils se multiplient vite !', en: 'Very easy to start with, but they multiply fast!' },
    's', '2–3', [50, 100], [1, 1, 3, 1, 2, 0, 1, 1, 1, 1]),
];

export const photo = (id: string) => (credits as Record<string, { file: string; credit: string; src: string }>)[id];

export const ui: Record<QLang, Record<string, string>> = {
  ar: {
    title: 'شنو الحيوان اللي يناسبك؟',
    lead: '10 أسئلة قصار، ونقولو ليك شنو هوما 3 حيوانات اللي تقدر تربي، بالبورسونتاج، مع النوع بالضبط ونصيحة لكل واحد.',
    start: 'بدا الكويز', next: 'التالي', back: 'رجع', of: 'من', restart: 'عاود من الأول',
    resultTitle: 'هادو هوما الحيوانات اللي كيناسبوك',
    v3: 'تقدر تربيه', v2: 'ممكن، ولكن بشروط', v1: 'صعيب عليك دابا',
    size: 'الحجم', s: 'صغير', m: 'متوسط', l: 'كبير',
    life: 'كيعيش', years: 'سنة', cost: 'فالشهر (تقريبا)', mad: 'درهم',
    kidsLabel: 'مع الدراري الصغار', k0: 'لا', k1: 'بحذر', k2: 'مزيان',
    timeLabel: 'الوقت كل نهار', t1: 'قليل', t2: 'متوسط', t3: 'بزاف',
    low: 'بصراحة، دابا ماشي الوقت المناسب باش تربي حيوان. ماشي مشكل: تقدر تعاون شي جمعية، ولا تولي pet sitter وتعتني بحيوانات الناس.',
    adoptTitle: 'فكّر تتبنّى',
    adoptText: 'بزاف ديال القطط والكلاب البلديين كيتسناو شي دار. قلّب على جمعية قريبة منك قبل ما تختار.',
    turtle: 'الفكرون ماشي فاللائحة: الفكرون اللي كيتلقى فالطبيعة محمي بالقانون 29.05.',
    appTitle: 'ربّيتيه؟ تبّع صحتو فـ DarPaws', appText: 'الدفتر الصحي، اللقاحات، التذكيرات، وpet sitters قراب ليك.', download: 'حمّل DarPaws',
    share: 'صيفط النتيجة لصحابك', shareText: 'دوزت الكويز ديال DarPaws، وهادي النتيجة ديالي:', try: 'جرّب نتا:',
    photo: 'الصورة',
  },
  fr: {
    title: 'Quel animal est fait pour vous ?',
    lead: '10 questions rapides pour découvrir les 3 animaux qui vous correspondent, en pourcentage, avec la race précise et un conseil pour chacun.',
    start: 'Commencer le quiz', next: 'Suivant', back: 'Retour', of: 'sur', restart: 'Recommencer',
    resultTitle: 'Les animaux faits pour vous',
    v3: 'Vous pouvez l\'accueillir', v2: 'Possible, sous conditions', v1: 'Difficile pour le moment',
    size: 'Taille', s: 'Petit', m: 'Moyen', l: 'Grand',
    life: 'Espérance de vie', years: 'ans', cost: 'Par mois (environ)', mad: 'DH',
    kidsLabel: 'Avec de jeunes enfants', k0: 'Non', k1: 'Avec prudence', k2: 'Oui',
    timeLabel: 'Temps par jour', t1: 'Peu', t2: 'Moyen', t3: 'Beaucoup',
    low: 'Honnêtement, ce n\'est pas encore le bon moment pour avoir un animal. Pas de souci : vous pouvez aider une association ou devenir pet sitter.',
    adoptTitle: 'Pensez à l\'adoption',
    adoptText: 'Beaucoup de chats et de chiens beldi attendent une famille. Contactez une association près de chez vous avant de choisir.',
    turtle: 'Pas de tortue dans la liste : la tortue sauvage du Maroc est protégée par la loi 29-05.',
    appTitle: 'Suivez sa santé avec DarPaws', appText: 'Carnet de santé, vaccins, rappels et pet sitters près de chez vous.', download: 'Télécharger DarPaws',
    share: 'Partager sur WhatsApp', shareText: 'J\'ai fait le quiz DarPaws, voici mon résultat :', try: 'Faites-le aussi :',
    photo: 'Photo',
  },
  en: {
    title: 'Which pet is right for you?',
    lead: '10 quick questions to find the 3 pets that suit you best, with a percentage, the exact breed and a tip for each.',
    start: 'Start the quiz', next: 'Next', back: 'Back', of: 'of', restart: 'Start again',
    resultTitle: 'The pets that suit you',
    v3: 'You can give it a home', v2: 'Possible, with conditions', v1: 'Hard for you right now',
    size: 'Size', s: 'Small', m: 'Medium', l: 'Large',
    life: 'Lifespan', years: 'years', cost: 'Per month (approx.)', mad: 'MAD',
    kidsLabel: 'With young children', k0: 'No', k1: 'With care', k2: 'Yes',
    timeLabel: 'Time per day', t1: 'Little', t2: 'Medium', t3: 'A lot',
    low: 'Honestly, now isn\'t the right time for a pet. That\'s fine: you can help an association or become a pet sitter.',
    adoptTitle: 'Think about adoption',
    adoptText: 'Many beldi cats and dogs are waiting for a family. Contact an association near you before you choose.',
    turtle: 'No tortoise in the list: Morocco\'s wild tortoise is protected by law 29-05.',
    appTitle: 'Track its health with DarPaws', appText: 'Health booklet, vaccines, reminders and pet sitters near you.', download: 'Download DarPaws',
    share: 'Share on WhatsApp', shareText: 'I took the DarPaws quiz, here\'s my result:', try: 'Try it too:',
    photo: 'Photo',
  },
};
