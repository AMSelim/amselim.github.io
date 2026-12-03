// ============================================================================
//  ARABIC CONTENT (Egyptian Arabic)
//  Only the words are here. Everything else (papers, figures, links, student
//  lists) comes from data.js, so the two versions cannot drift apart. Each
//  translation is matched to its English entry (by title, date, name or
//  years); an entry with no translation here simply shows in English.
//
//  Style: Egyptian Arabic the way researchers actually talk, with technical
//  terms left in English (human-centred AI, eye tracking, passive
//  interaction). Job titles, organisations, degrees, research area names,
//  publications, thesis titles and personal names stay in English.
// ============================================================================

import * as en from './data.js'
import { asset, assetSet } from './i18n.js'

const fig = (f, ar) => (f ? { ...f, ...ar, src: asset(f.src) } : f)

export const profile = {
  ...en.profile,
  name: 'عبد الرحمن محمد سليم',
  nameLines: ['عبد الرحمن', 'محمد سليم'],
  // A short note on the language, shown under the research interests.
  langNote: 'ملحوظة: النسخة دي بالعامية المصرية عشان تبقى أبسط وأقرب.',
  emails: [{ ...en.profile.emails[0], label: 'الإيميل' }],
  photo: {
    src: asset(en.profile.photo.src),
    srcSet: assetSet(en.profile.photo.srcSet),
    alt: 'صورة عبد الرحمن محمد سليم',
  },
  cv: asset(en.profile.cv),
  lead: 'السلام عليكم، أنا عبد الرحمن. بشتغل في مجال human-centred AI، وكل أبحاثي تقريباً بتدور حوالين سؤال واحد: إزاي الكمبيوتر يفهمك من غير ما تقوله؟',
  figure: fig(en.profile.figure, {
    alt: 'مسار قراءة (scanpath) لقارئ مرسوم فوق فقرتين: عشرين دايرة مترقمة بتوري العين وقفت فين، ومتوصلة بخطوط بترتيب القراءة، ومنها رجوع لسطور قبلها.',
    caption: 'ده مثال لإشارة من دول: الـ scanpath بتاع حد بيقرا، وكل دايرة مكان وقفت فيه العين. من',
    linkText: 'ورقتي في ICMI ’24',
    captionEnd: '.',
  }),
  intro: [
    'إحنا بنقول للكمبيوتر حاجات قليلة جداً، ضغطة هنا وكلمتين هناك، لكن بنوريه أكتر من كده بكتير: بنبص فين، بنتردد فين، وإيه اللي بنرجع نقراه تاني. فكرة الـ passive interaction إن النظام يلقط الإشارات دي وإنت بتكمل شغلك عادي، ويفهم منها إنت مهتم ولا محتار ولا مضغوط.',
    'بس الإنسان كائن معقد، وكل واحد فينا مختلف عن التاني، فالتخمينات دي عمرها ما هتبقى مضبوطة تماماً. عشان كده بحاول أعمل أنظمة بتتعلم كل شخص لوحده، وبتشرحلك هي فهمت إيه عشان تصححها لو غلطت، ولما متبقاش متأكدة، تسيبك في حالك.',
    'بدايتي كانت مع إشارات المخ (EEG)، في مشروع تخرجي في هندسة القاهرة وبعدين في الماجستير في جامعة زارلاند، وبعدها في DFKI اتجهت للـ eye tracking. وبعيد عن الشغل، بحب الأفلام والروايات والسفر والمشي.',
  ],
  collaborate: [
    {
      label: 'مشاريع مشتركة',
      text: 'بشارك في كتابة مقترحات تمويل للأبحاث، ودايماً مبسوط أسمع من مجموعات بحثية أو شركات عندها فكرة نشتغل عليها سوا، خصوصاً في human-AI interaction، والـ passive interaction والـ eye tracking، والـ explainable AI، والـ AI في الرياضة.',
    },
    {
      label: 'رسائل التخرج',
      text: 'لو بتدور على رسالة بكالوريوس أو ماجستير في الحاجات دي، ابعتلي على إيميل DFKI وقولي نفسك تشتغل على إيه.',
    },
  ],
}

// Research areas keep their English titles; the rest is Arabic.
const SETTINGS_AR = {
  'Human-computer interaction': {
    actor: 'الكمبيوتر بيتصرف',
    text: 'ينفع نظرتك تقول للنظام إن الفقرة دي تهمك، أو إنك مش مقتنع باللي الـ AI كتبه؟ أيوه، لحد ما، والنتايج بتتحسن جداً لما الـ model يتعلمك إنت بالذات.',
    figure: {
      alt: 'رسم للتجربة وحالتين. لما الـ AI يوصف صورة موزة بإنها برتقانة، النظام بيقرا وش المستخدم ونظرته ويتوقع إنه مش موافق، ولما يوصف برتقانة بإنها برتقانة يتوقع إنه موافق. وجنبه تلات ردود ممكنة، إجابة تانية، أو إنه يسأل المستخدم، أو إنه يعيد التدريب.',
      caption: 'النظام بيقرا وشك ونظرتك وإنت بتبص على رد الـ AI، ويخمن إنت موافق ولا لأ. من',
      linkText: 'ورقتي في CHI ’26',
      captionEnd: '.',
    },
  },
  'Sensing in the wild': {
    actor: 'eye tracking بنظارة',
    text: 'برة المعمل كل حاجة بتتحرك: راسك بتتحرك والمكان حواليك بيتغير، فصعب تعرف عينك نفسها عملت إيه. عملنا طريقة بتفصل ده لحظة بلحظة، وأداة اسمها OpenGazeLab تشوف بيها النتايج من المتصفح من غير كود، وشغالين دلوقتي على الجزء التاني منها.',
    figure: {
      alt: 'منظر من كاميرا على الراس لإيد ماسكة جيتار، عليه دواير مترقمة لوقفات العين، ومسار النظر، ومفتاح للوقفات والقفزات والـ optical flow.',
      caption: 'OpenGazeLab بيعلّم العين وقفت فين في تسجيل من نظارة eye tracking. من',
      linkText: 'ورقتي في ETRA ’26',
      captionEnd: '، والفيديو من الـ dataset بتاعة Drews وDierkes (2024).',
    },
  },
  'Human-human interaction': {
    actor: 'المدرب بيتصرف',
    text: 'هنا النظام مش هو اللي بيتصرف، هو بيساعد مدرب تنس طاولة يفهم اللاعب بتاعه. EyeCoach بيخمن اللاعب مضغوط ذهنياً ولا تعبان جسدياً من نظرته ونبض قلبه، ويوري المدرب ليه، والاتنين يقدروا يصححوه. النظام جاهز والدراسة جاية.',
    figure: {
      alt: 'تصور لواجهة EyeCoach، فيها فيديو للاعب تنس طاولة عليه نظرته ووضع جسمه، ومنظر من عين اللاعب للترابيزة، وكروت عن الـ cognitive load والمجهود البدني مع الدليل، وخطوط زمنية ليهم.',
      caption: 'تصور لواجهة EyeCoach زي ما المدرب هيشوفها، من',
      linkText: 'ورقتي في SportsHCI ’26',
      captionEnd: '.',
    },
  },
  'Human-robot interaction': {
    actor: 'الروبوت بيتصرف',
    text: 'الخطة روبوت يحس من نظرتك إنك محتار أو واقف في حاجة بتعملوها سوا، فيستنى أو يشاورلك أو يشرحلك.',
  },
  'Mixed initiative': {
    actor: 'الخطوة القادمة',
    text: 'في كل ده، السؤال الأهم: النظام يتدخل إمتى؟ يعمل حاجة، يسأل، يستنى، ولا يوريك الدليل؟ ده اللي أبحاثي رايحاله، وخصوصاً مع الـ AI agents في الشغل.',
  },
}

const OTHER_AR = {
  'Explainable and federated machine learning': {
    text: 'واجهات تخليك تسأل الـ model هو ليه قرر كده، وتوجّه تدريبه، وأغلبها في الصور الطبية.',
  },
  'Gaze interaction in virtual reality': {
    text: 'أدوات وقوايم وألعاب، وحتى login، كله بعينيك.',
  },
  'Brain-computer interfaces': {
    text: 'هنا البداية. في الماجستير حاولت أفهم الكلام اللي الواحد بيتخيله من إشارات المخ، وعملت ألعاب عشان جلسات التدريب الطويلة تبقى أخف.',
  },
}

export const research = {
  intro: 'بقسّم شغلي حسب مين اللي بيتصرف بناءً على التخمين ده: الكمبيوتر نفسه، أو شخص تاني زي المدرب، أو روبوت.',
  settings: en.research.settings.map((s) => {
    const ar = SETTINGS_AR[s.title]
    if (!ar) return s
    // `key` keeps section anchors and links stable across languages.
    return { ...s, ...ar, key: s.title, figure: fig(s.figure, ar.figure) }
  }),
  other: en.research.other.map((o) => ({ ...o, ...(OTHER_AR[o.title] || {}) })),
}

const NEWS_AR = {
  'Nov 2026': {
    date: 'نوفمبر 2026',
    text: 'ورقة عن EyeCoach، النظام اللي بيساعد مدربين تنس الطاولة، في SportsHCI 2026.',
  },
  'Oct 2026': {
    date: 'أكتوبر 2026',
    text: 'عرضت ورقتنا عن اكتشاف حركات العين بالـ optical flow في ICMI 2026 في نابولي، ومعاها demo لـ ConceptLens.',
  },
  'Sep 2026': {
    date: 'سبتمبر 2026',
    text: 'MedHyperGraph، مشروع تخرج لطلبة شاركت في الإشراف عليهم في جامعة القاهرة، خد Best Paper Award في ورشة EMERGE في MICCAI 2026 في ستراسبورج، وهناك عرضت الورقة التانية بتاعتنا LocSAM3.',
  },
  'Aug 2026': {
    date: 'أغسطس 2026',
    text: 'PhotoGraph خد Best Demo Award في ورشة GenAIK-NORA في IJCAI-ECAI 2026 في بريمن، وفي نفس المؤتمر اتعرضت TRACE في EXPLIMED.',
  },
  'May 2026': {
    date: 'مايو 2026',
    text: 'تلات أوراق في ETRA 2026: OpenGazeLab وEyeGestureLogin وTrain the Spire.',
  },
  'Apr 2026': {
    date: 'أبريل 2026',
    text: 'Full paper في CHI 2026 عن إزاي نعرف من النظر إن حد مش موافق من غير ما يقول.',
  },
}

export const news = en.news.map((n) => ({ ...n, ...(NEWS_AR[n.date] || {}) }))

const LEVEL_AR = {
  'M.Sc. thesis': 'رسالة ماجستير',
  'B.Sc. thesis': 'رسالة بكالوريوس',
  'B.Sc. graduation project': 'مشروع تخرج',
  'B.Sc. graduation project, co-advised with Tamer Basha': 'مشروع تخرج، بإشراف مشترك مع تامر باشا',
}
const PLACE_AR = {
  'Saarland University and DFKI': 'جامعة زارلاند وDFKI',
  'University of Bremen': 'جامعة بريمن',
  'University of Oldenburg': 'جامعة أولدنبورج',
  'Cairo University': 'جامعة القاهرة',
}
const THESIS_TEXT_AR = {
  'Arham Ahmed':
    'لعبة رياضية VR في مساحة 2.5 في 2.5 متر، بتوصل فيها بوابات وممرات بين خمس تمارين، والسؤال: هل المكان ده بيخلي التمرين يبان أقصر أو أطول؟',
  'Hafiz Aqib Ahmed':
    'بيدور على أصعب حتة في مسار التسلق (الـ crux) من تسجيلات المتسلقين، ويستخدمها عشان يقدّر مستواهم.',
}

export const supervision = {
  intro: 'بشارك في الإشراف على رسائل بكالوريوس وماجستير، أغلبها في جامعة زارلاند وDFKI، ومعاهم طلبة من بريمن وأولدنبورج والقاهرة.',
  invite: { text: 'بتدور على رسالة بكالوريوس أو ماجستير؟', link: 'ابعتلي' },
  students: en.supervision.students.map((s) => ({
    ...s,
    level: LEVEL_AR[s.level] || s.level,
    place: PLACE_AR[s.place] || s.place,
    text: THESIS_TEXT_AR[s.name] || s.text,
  })),
}

// Service stays in English: venue names and roles are the field's own terms.
export const service = en.service

// Positions and degrees keep their English titles and places; only the
// description is Arabic.
const BACKGROUND_AR = {
  '2022 to now': {
    years: '2022 لحد دلوقتي',
    text: 'اشتغلت على مشروع MASTER الأوروبي ومشروع No-IDLE، في دراسات eye tracking منها في VR، وتصميم الـ demo بتاع ألبوم الصور في No-IDLE.',
  },
  '2020 to 2021': {
    years: '2020 لـ 2021',
    text: 'مشروع KAMeri، عن اكتشاف الإرهاق من EEG ونبض القلب، ونظام بيقترح على العمال ياخدوا break في الوقت المناسب.',
  },
  '2019 to 2022': {
    years: '2019 لـ 2022',
    text: 'رسالة عن فهم الكلام الصامت من EEG، مع Antonio Krüger وMaurice Rekrut.',
    linkLabels: { 'Thesis code': 'كود الرسالة' },
  },
  '2014 to 2019': {
    years: '2014 لـ 2019',
    text: 'اتخرجت بمرتبة الشرف، ومشروع التخرج كان عن فحص اضطرابات المخ عند الأطفال بالـ EEG، وخد المركز الأول في مسار الهندسة الطبية في JAC-ECC 2018.',
  },
}

export const background = en.background.map((b) => {
  const ar = BACKGROUND_AR[b.years]
  if (!ar) return b
  const { linkLabels, ...rest } = ar
  return {
    ...b,
    ...rest,
    links: b.links?.map((l) => ({ ...l, label: linkLabels?.[l.label] || l.label })),
  }
})

export const peek = {
  title: 'تجربة صغيرة',
  prompt: 'قبل ما تمشي: الصفحة دي كانت واخدة بالها إنت بتقف فين وإنت بتقرا، بنفس فكرة شغلي. تحب تشوف عرفت عنك إيه؟',
  button: 'وريني',
  privacy: 'ولا حاجة بتتحفظ ولا بتتبعت لحد. كله في التاب ده وبيتمسح أول ما تقفله.',
  disclaimer: 'للتسلية بس. دي قاعدة بسيطة في المتصفح عندك، مش model من أبحاثي، فمتاخدهاش على محمل الجد.',
}

export const privacy = {
  title: 'الخصوصية',
  updated: 'ديسمبر 2026',
  paragraphs: [
    'دي صفحة أكاديمية شخصية، ومش بجمع أو بحفظ أو بشارك أي بيانات شخصية عنك.',
    'الموقع مستضاف على GitHub Pages (شركة GitHub في أمريكا). وزي أي خادم ويب، GitHub بيستخدم عنوان الـ IP بتاعك وبيانات الطلب الأساسية عشان يعرض الصفحة ويحافظ على أمان الخدمة.',
    'مفيش cookies ولا أدوات تحليل ولا تتبع، ومفيش محتوى من أطراف تانية. الخطوط والصور كلها من الموقع نفسه.',
    'لو غيرت خيارات القراءة، اختياراتك بتتحفظ في المتصفح بتاعك بس عشان تفضل موجودة في زيارتك الجاية. ومبتخرجش من جهازك، وزرار «رجّع الإعدادات الأصلية» بيمسحها.',
    'التجربة الصغيرة في آخر الصفحة شغالة جوه المتصفح بتاعك بس. بتلاحظ الماوس بيقف فين وإزاي بتتصفح، وبتحتفظ بده في الذاكرة لحد ما تقفل التاب، ومش بتبعت أي حاجة ليا أو لأي حد.',
    'لو بعتلي إيميل، بستخدم رسالتك وعنوانك عشان أرد عليك بس. ومن حقك حسب الـ GDPR تسأل عن أي بيانات شخصية عندي عنك، وده عملياً مجرد الإيميلات اللي بعتهالي.',
    'المسؤول عن الموقع: عبد الرحمن محمد سليم، زاربروكن، ألمانيا. وتقدر تتواصل معايا على الإيميل اللي في الصفحة.',
  ],
  link: { ...en.privacy.link, label: 'سياسة الخصوصية بتاعة GitHub' },
}
