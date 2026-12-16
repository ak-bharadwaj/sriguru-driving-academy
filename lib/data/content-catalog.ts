import fs from 'fs'
import path from 'path'
import { ROAD_SIGNS_DATA } from './rto-data'
import { LEARNING_CARDS } from './learning-cards-data'
import { getSignExplanation } from './sign-explanations'

export interface RoadSignCatalogEntry {
  signKey: string
  name: string
  category: string
  meaning: string
  rule: string
  steps: string[]
  imagePath: string
  orderIndex: number
  translations: {
    HI: { name: string; meaning: string; rule: string }
    TE: { name: string; meaning: string; rule: string }
  }
}

export interface FlashcardCatalogEntry {
  slug: string
  signKey: string | null
  category: string
  frontTitle: string
  backMeaning: string
  backRule: string
  imagePath: string | null
  orderIndex: number
  translations: {
    HI: { frontTitle: string; backMeaning: string; backRule: string }
    TE: { frontTitle: string; backMeaning: string; backRule: string }
  }
}

export interface SimulationCatalogEntry {
  slug: string
  title: string
  category: string
  phase: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'RTO' | 'MASTERY'
  componentKey: string
  description: string
  xpReward: number
  steps: string[]
  commonMistakes: string[]
  instructorTips: string[]
  safetyWarnings: string[]
  quizQuestion: string
  quizOptions: string[]
  quizAnswer: string
  orderIndex: number
  translations: {
    HI: { title: string; description: string }
    TE: { title: string; description: string }
  }
}

const TERM_DICTIONARY: Array<[RegExp, string, string]> = [
  [/\bStop\b/gi, 'रुकिए', 'ఆగు'],
  [/\bGive Way\b/gi, 'रास्ता दें', 'దారి ఇవ్వండి'],
  [/\bNo Entry\b/gi, 'प्रवेश निषेध', 'ప్రవేశం లేదు'],
  [/\bSpeed Limit\b/gi, 'गति सीमा', 'వేగ పరిమితి'],
  [/\bMaximum Speed\b/gi, 'अधिकतम गति', 'గరిష్ట వేగం'],
  [/\bMinimum Speed\b/gi, 'न्यूनतम गति', 'కనీస వేగం'],
  [/\bNo Parking\b/gi, 'पार्किंग निषेध', 'పార్కింగ్ నిషేధం'],
  [/\bParking\b/gi, 'पार्किंग', 'పార్కింగ్'],
  [/\bProhibited\b/gi, 'निषिद्ध', 'నిషేధించబడింది'],
  [/\bCompulsory\b/gi, 'अनिवार्य', 'తప్పనిసరి'],
  [/\bOne[- ]way\b/gi, 'एकतरफा रास्ता', 'ఒకవైపు ప్రయాణం'],
  [/\bOvertaking\b/gi, 'ओवरटेकिंग', 'ఓవర్‌టేకింగ్'],
  [/\bU-Turn\b/gi, 'यू-टर्न', 'యూ-టర్న్'],
  [/\bTurn Left\b/gi, 'बाएं मुड़ें', 'ఎడమవైపు మలుపు'],
  [/\bTurn Right\b/gi, 'दाएं मुड़ें', 'కుడివైపు మలుపు'],
  [/\bKeep Left\b/gi, 'बाएं रहें', 'ఎడమవైపు ఉండండి'],
  [/\bKeep Right\b/gi, 'दाएं रहें', 'కుడివైపు ఉండండి'],
  [/\bAhead\b/gi, 'आगे', 'ముందుకు'],
  [/\bRoundabout\b/gi, 'गोलचक्कर', 'రౌండ్‌అబౌట్'],
  [/\bSchool\b/gi, 'स्कूल', 'పాఠశాల'],
  [/\bPedestrian(?:s)?\b/gi, 'पैदल यात्री', 'పాదచారులు'],
  [/\bHospital\b/gi, 'अस्पताल', 'ఆసుపత్రి'],
  [/\bHorn(?:s)?\b/gi, 'हॉर्न', 'హారన్'],
  [/\bCrossroads\b/gi, 'चौराहा', 'కూడలి'],
  [/\bRailway Crossing\b/gi, 'रेलवे क्रॉसिंग', 'రైల్వే క్రాసింగ్'],
  [/\bTraffic Signals?\b/gi, 'ट्रैफिक सिग्नल', 'ట్రాఫిక్ సిగ్నల్'],
]

function localizeSignTitle(name: string, lang: 'HI' | 'TE'): string {
  let out = name
  for (const [pattern, hi, te] of TERM_DICTIONARY) {
    out = out.replace(pattern, lang === 'HI' ? hi : te)
  }
  return out
}

const FOLDER_CATEGORIES = [
  { folder: 'mandatory', category: 'MANDATORY' },
  { folder: 'warning', category: 'WARNING' },
  { folder: 'information', category: 'INFORMATORY' },
] as const

export function buildRoadSignsCatalog(projectRoot: string = process.cwd()): RoadSignCatalogEntry[] {
  const seenKeys = new Set<string>()
  const seenPaths = new Set<string>()
  const entries: RoadSignCatalogEntry[] = []

  const addEntry = (
    rawKey: string,
    name: string,
    category: string,
    imagePath: string
  ) => {
    let signKey = rawKey
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, '_')
      .replace(/^_+|_+$/g, '')
    if (!signKey) signKey = `sign_${entries.length + 1}`

    if (seenPaths.has(imagePath)) return
    let uniqueKey = signKey
    let suffix = 2
    while (seenKeys.has(uniqueKey)) {
      uniqueKey = `${signKey}_${suffix++}`
    }

    seenKeys.add(uniqueKey)
    seenPaths.add(imagePath)

    const enriched = getSignExplanation(name, category)
    const nameHI = localizeSignTitle(name, 'HI')
    const nameTE = localizeSignTitle(name, 'TE')

    entries.push({
      signKey: uniqueKey,
      name,
      category,
      meaning: enriched.meaning,
      rule: enriched.action,
      steps: enriched.steps && enriched.steps.length > 0 ? enriched.steps : [enriched.meaning, enriched.action],
      imagePath,
      orderIndex: entries.length + 1,
      translations: {
        HI: {
          name: nameHI,
          meaning: `${nameHI} — यातायात सुरक्षा और लेन अनुशासन के लिए आधिकारिक भारतीय सड़क संकेत।`,
          rule: `सड़क पर ${nameHI} दिखने पर वाहन धीमा करें और नियम का पालन करें।`,
        },
        TE: {
          name: nameTE,
          meaning: `${nameTE} — రోడ్డు భద్రత మరియు క్రమబద్ధమైన ట్రాఫిక్ కోసం అధికారిక భారతీయ సైన్.`,
          rule: `రోడ్డుపై ${nameTE} కనిపించినప్పుడు వేగాన్ని తగ్గించి నియమాన్ని పాటించండి.`,
        },
      },
    })
  }

  for (const s of ROAD_SIGNS_DATA) {
    addEntry(s.signKey || s.name, s.name, s.category, s.imagePath)
  }

  const wikiPath = path.join(projectRoot, 'wiki-mapping.json')
  let wikiMap: Record<string, string> = {}
  if (fs.existsSync(wikiPath)) {
    try {
      wikiMap = JSON.parse(fs.readFileSync(wikiPath, 'utf8'))
    } catch {
      wikiMap = {}
    }
  }

  const baseSignsDir = path.join(projectRoot, 'public', 'images', 'signs')
  for (const { folder, category } of FOLDER_CATEGORIES) {
    const dir = path.join(baseSignsDir, folder)
    if (!fs.existsSync(dir)) continue
    for (const file of fs.readdirSync(dir)) {
      if (!file.toLowerCase().endsWith('.svg')) continue
      const publicPath = `/images/signs/${folder}/${file}`
      const fallbackName = file
        .replace(/\.svg$/i, '')
        .replace(/^indian-road-sign-/i, '')
        .replace(/-sign-india$/i, '')
        .replace(/-india$/i, '')
        .replace(/[-_]+/g, ' ')
        .trim()
      const displayName = wikiMap[file] || (fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1))
      addEntry(`${folder}_${file.replace(/\.svg$/i, '')}`, displayName, category, publicPath)
    }
  }

  return entries
}

export function buildFlashcardsCatalog(signs: RoadSignCatalogEntry[]): FlashcardCatalogEntry[] {
  const cards: FlashcardCatalogEntry[] = []

  for (const sign of signs) {
    cards.push({
      slug: `sign-${sign.signKey}`,
      signKey: sign.signKey,
      category: sign.category,
      frontTitle: sign.name,
      backMeaning: sign.meaning,
      backRule: sign.rule,
      imagePath: sign.imagePath,
      orderIndex: cards.length + 1,
      translations: {
        HI: {
          frontTitle: sign.translations.HI.name,
          backMeaning: sign.translations.HI.meaning,
          backRule: sign.translations.HI.rule,
        },
        TE: {
          frontTitle: sign.translations.TE.name,
          backMeaning: sign.translations.TE.meaning,
          backRule: sign.translations.TE.rule,
        },
      },
    })
  }

  for (const card of LEARNING_CARDS) {
    cards.push({
      slug: `concept-${card.slug}`,
      signKey: null,
      category: `Lesson • ${card.category}`,
      frontTitle: card.title,
      backMeaning: card.steps.join(' • '),
      backRule: card.safetyWarnings[0] || card.instructorTips[0] || card.quizAnswer,
      imagePath: null,
      orderIndex: cards.length + 1,
      translations: {
        HI: {
          frontTitle: SIM_LOCALIZATION[card.slug]?.hiTitle || card.title,
          backMeaning: SIM_LOCALIZATION[card.slug]?.hiDesc || card.steps.join(' • '),
          backRule: card.safetyWarnings[0] || card.quizAnswer,
        },
        TE: {
          frontTitle: SIM_LOCALIZATION[card.slug]?.teTitle || card.title,
          backMeaning: SIM_LOCALIZATION[card.slug]?.teDesc || card.steps.join(' • '),
          backRule: card.safetyWarnings[0] || card.quizAnswer,
        },
      },
    })
  }

  return cards
}

const SIM_COMPONENT_MAP: Record<string, string> = {
  'vehicle-startup': 'VehicleStartupSimulation',
  'steering-control': 'SteeringControlSimulation',
  'clutch-control': 'ClutchHillSimulation',
  'parallel-parking': 'ParallelParkingSimulation',
  'reverse-parking': 'ReverseBayParkingSimulation',
  'highway-merging': 'HighwayMergingSimulation',
  'three-point-turn': 'ThreePointTurnSim',
  'emergency-braking': 'EmergencyBrakingSim',
  'roundabout': 'RoundaboutSim',
  'night-driving': 'NightDrivingSim',
}

const SIM_LOCALIZATION: Record<
  string,
  { hiTitle: string; hiDesc: string; teTitle: string; teDesc: string }
> = {
  'vehicle-startup': {
    hiTitle: 'वाहन स्टार्ट करने की प्रक्रिया',
    hiDesc: 'इंजन चालू करने से पहले सीट, शीशे, सीटबेल्ट, न्यूट्रल गियर और क्लच जांच का अभ्यास करें।',
    teTitle: 'వాహనం ప్రారంభించే విధానం',
    teDesc: 'ఇంజిన్ స్టార్ట్ చేసే ముందు సీటు, అద్దాలు, సీట్‌బెల్ట్, న్యూట్రల్ గేర్ మరియు క్లచ్ తనిఖీ నేర్చుకోండి.',
  },
  'steering-control': {
    hiTitle: 'स्टीयरिंग कंट्रोल अभ्यास',
    hiDesc: '9 और 3 हाथ की स्थिति तथा शंकु स्लैलम के साथ स्मूथ स्टीयरिंग मोड़ का अभ्यास करें।',
    teTitle: 'స్టీరింగ్ కంట్రోల్ ప్రాక్టీస్',
    teDesc: '9 మరియు 3 చేతి స్థానం మరియు కోన్ స్లాలమ్‌తో సున్నితంగా స్టీరింగ్ తిప్పడం నేర్చుకోండి.',
  },
  'clutch-control': {
    hiTitle: 'क्लच बाइट और चढ़ाई पर शुरुआत',
    hiDesc: '12° ढलान पर हैंडब्रेक, टैकोमीटर और क्लच बाइट पॉइंट के बीच संतुलन सीखें।',
    teTitle: 'క్లచ్ బైట్ & ఎత్తుపై ప్రారంభం',
    teDesc: '12° ఎత్తుపై హ్యాండ్‌బ్రేక్, ఆర్‌పిఎమ్ మరియు క్లచ్ బైట్ పాయింట్ సమతుల్యతను ప్రాక్టీస్ చేయండి.',
  },
  'parallel-parking': {
    hiTitle: 'समानांतर पार्किंग (Parallel Parking)',
    hiDesc: 'फुटपाथ के साथ सही कोण (45°) बनाकर दो कारों के बीच सुरक्षित पार्किंग सीखें।',
    teTitle: 'సమాంతర పార్కింగ్ (Parallel Parking)',
    teDesc: 'కర్బ్ పక్కన 45° కోణంతో రెండు కార్ల మధ్య సురక్షితంగా పార్క్ చేయడం నేర్చుకోండి.',
  },
  'reverse-parking': {
    hiTitle: 'रिवर्स बे पार्किंग (Reverse Bay)',
    hiDesc: 'साइड मिरर संदर्भ बिंदुओं का उपयोग करके बे लाइनों के बीच पीछे से पार्क करना सीखें।',
    teTitle: 'రివర్స్ బే పార్కింగ్ (Reverse Bay)',
    teDesc: 'సైడ్ మిర్రర్ ఆధారంగా పార్కింగ్ గీతల మధ్య రివర్స్‌లో కచ్చితంగా పార్క్ చేయడం నేర్చుకోండి.',
  },
  'highway-merging': {
    hiTitle: 'हाईवे लेन मर्जिंग',
    hiDesc: 'एक्सेलरेशन स्लिप-रोड पर ट्रैफिक की गति से तालमेल बिठाकर सुरक्षित लेन में मिलना सीखें।',
    teTitle: 'హైవే లేన్ మెర్జింగ్',
    teDesc: 'స్లిప్-రోడ్డులో హైవే వేగానికి తగ్గట్టుగా వేగం పెంచి సురక్షితంగా లేన్‌లోకి ప్రవేశించడం నేర్చుకోండి.',
  },
  'three-point-turn': {
    hiTitle: 'तीन-पॉइंट टर्न (U-टर्न विकल्प)',
    hiDesc: 'संकीर्ण सड़क पर बिना फुटपाथ छुए कार को 180° मोड़ने का चरणबद्ध अभ्यास करें।',
    teTitle: 'త్రీ-పాయింట్ టర్న్',
    teDesc: 'ఇరుకైన రోడ్డులో కర్బ్‌ను తాకకుండా కారును 180° తిప్పడం దశలవారీగా నేర్చుకోండి.',
  },
  'emergency-braking': {
    hiTitle: 'आपातकालीन ब्रेकिंग और ABS',
    hiDesc: 'प्रतिक्रिया समय, सुरक्षित रुकने की दूरी और ABS पल्स ब्रेकिंग का अभ्यास करें।',
    teTitle: 'అత్యవసర బ్రేకింగ్ & ABS',
    teDesc: 'ప్రతిస్పందన సమయం, ఆగే దూరం మరియు ABS బ్రేకింగ్‌ను ప్రాక్టీస్ చేయండి.',
  },
  'roundabout': {
    hiTitle: 'गोलचक्कर नेविगेशन (LHT भारत)',
    hiDesc: 'दाएं से आते ट्रैफिक को रास्ता देना, बाएं-हाथ ड्राइविंग लेन चयन और निकास सिग्नल सीखें।',
    teTitle: 'రౌండ్‌అబౌట్ నావిగేషన్',
    teDesc: 'కుడి వైపు నుండి వచ్చే వాహనాలకు దారి ఇవ్వడం, సరైన లేన్ మరియు ఎగ్జిట్ ఇండికేటర్ నేర్చుకోండి.',
  },
  'night-driving': {
    hiTitle: 'रात्रि ड्राइविंग और हेडलाइट नियंत्रण',
    hiDesc: 'लो-बीम/हाई-बीम स्विचिंग, सामने की चकाचौंध से बचाव और बाएं किनारे की दृष्टि का अभ्यास करें।',
    teTitle: 'రాత్రి డ్రైవింగ్ & హెడ్‌లైట్ నియంత్రణ',
    teDesc: 'లో-బీమ్/హై-బీమ్ వినియోగం, ఎదురు లైట్ల వెలుతురు నుండి కళ్ళను కాపాడుకోవడం నేర్చుకోండి.',
  },
}

export function buildSimulationsCatalog(): SimulationCatalogEntry[] {
  return LEARNING_CARDS.map((card, idx) => {
    const slug = card.slug
    const loc = SIM_LOCALIZATION[slug] || {
      hiTitle: card.title,
      hiDesc: card.steps.join(' • '),
      teTitle: card.title,
      teDesc: card.steps.join(' • '),
    }
    return {
      slug,
      title: card.title,
      category: card.category,
      phase: card.phase,
      componentKey: SIM_COMPONENT_MAP[slug] || 'GenericLessonCard',
      description: card.steps[0] || card.title,
      xpReward: card.xpReward,
      steps: card.steps,
      commonMistakes: card.commonMistakes,
      instructorTips: card.instructorTips,
      safetyWarnings: card.safetyWarnings,
      quizQuestion: card.quizQuestion,
      quizOptions: card.quizOptions,
      quizAnswer: card.quizAnswer,
      orderIndex: card.orderIndex || idx + 1,
      translations: {
        HI: { title: loc.hiTitle, description: loc.hiDesc },
        TE: { title: loc.teTitle, description: loc.teDesc },
      },
    }
  })
}
