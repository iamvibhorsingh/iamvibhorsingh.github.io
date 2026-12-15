/**
 * Global linguistic lineages, historical scripts, and contact cross-links
 * curated for hyperbolic Poincaré disk exploration in ℍ².
 */

(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  HC.data = HC.data || {};

  const WORLD_LANGUAGES = {
  id: 'languages',
  title: 'World Languages',
  subtitle: 'Global linguistic lineages & scripts in ℍ²',
  defaultTiling: { p: 7, q: 3, motif: 0 },
  palette: {
    origin: '#f4c15d',
    'indo-european': '#68e0ff',
    'sino-tibetan': '#ff6b8b',
    afroasiatic: '#fbbf24',
    'niger-congo': '#4ade80',
    austronesian: '#2dd4bf',
    dravidian: '#c084fc',
    turkic: '#fb923c',
    uralic: '#60a5fa',
    japonic: '#f472b6',
    koreanic: '#818cf8',
    austroasiatic: '#a3e635',
    'kra-dai': '#38bdf8',
    americas: '#f87171',
    pacific: '#34d399',
    isolate: '#e2e8f0'
  },
  root: {
    id: 'human-language',
    name: 'Human Language',
    glyph: '❖',
    speakers: '~8.1B',
    status: 'Universal',
    rank: 'Origin',
    clade: 'origin',
    extinct: false,
    note: 'Over 7,100 living human tongues branch across independent macro-families, ancient classical strata, and deep-time isolates.',
    children: [
      {
        id: 'indo-european',
        name: 'Indo-European',
        glyph: '*H₁néh₃mn̥',
        speakers: '~3.3B',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'indo-european',
        extinct: false,
        note: 'The world’s largest language family by speaker count, expanding outward from the Pontic-Caspian steppe across Eurasia and the Americas.',
        children: [
          {
            id: 'indo-iranian',
            name: 'Indo-Iranian',
            glyph: '*Áryas',
            speakers: '~1.6B',
            status: 'Vital',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'The eastern satem branch uniting Indic and Iranian tongues, preserving archaic Indo-European ablaut and verbal morphology.',
            children: [
              {
                id: 'indo-aryan',
                name: 'Indo-Aryan',
                glyph: 'आर्य',
                speakers: '~1.5B',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Spanning South Asia from Vedic antiquity to modern vernaculars, characterized by retroflex consonants acquired through areal convergence.',
                children: [
                  {
                    id: 'sanskrit',
                    name: 'Sanskrit',
                    glyph: 'संस्कृतम्',
                    speakers: 'Classical / Liturgical',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Codified in Pāṇini’s 4th-century BCE Aṣṭādhyāyī, serving as South and Southeast Asia’s foundational liturgical and scientific register.'
                  },
                  {
                    id: 'pali',
                    name: 'Pali',
                    glyph: 'पालि',
                    speakers: 'Classical / Liturgical',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'A Middle Indo-Aryan literary Prakrit preserving the canonical scriptures of Theravāda Buddhism across Sri Lanka and Mainland Southeast Asia.'
                  },
                  {
                    id: 'prakrit',
                    name: 'Prakrit',
                    glyph: 'पाइअ',
                    speakers: 'Extinct (~11th c. CE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Regional Middle Indo-Aryan vernaculars (Māgadhī, Śaurasenī, Mahārāṣṭrī) linking Ashokan inscriptions and classical drama to modern Indic tongues.'
                  },
                  {
                    id: 'hindi',
                    name: 'Hindi',
                    glyph: 'हिन्दी',
                    speakers: '~600M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Standardized from Delhi Khariboli in Devanagari script, sharing a common Hindustani spoken core with Urdu while drawing learned lexis from Sanskrit.'
                  },
                  {
                    id: 'urdu',
                    name: 'Urdu',
                    glyph: 'اردو',
                    speakers: '~230M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'The Perso-Arabic Nastaliq sister register of Hindi, richly layered with Persian and Arabic literary and administrative vocabulary.'
                  },
                  {
                    id: 'bengali',
                    name: 'Bengali',
                    glyph: 'বাংলা',
                    speakers: '~270M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Eastern Indo-Aryan descendant of Magadhi Prakrit written in the Bengali-Assamese abugida, home to a vibrant modern literary canon.'
                  },
                  {
                    id: 'marathi',
                    name: 'Marathi',
                    glyph: 'मराठी',
                    speakers: '~99M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Southernmost major Indo-Aryan language of mainland India, retaining three grammatical genders and distinctive inclusive/exclusive first-person plural pronouns.'
                  },
                  {
                    id: 'gujarati',
                    name: 'Gujarati',
                    glyph: 'ગુજરાતી',
                    speakers: '~62M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Descended from Gurjara Apabhraṃśa and written in a headline-free Devanagari-derived script shaped by centuries of maritime commerce.'
                  },
                  {
                    id: 'punjabi',
                    name: 'Punjabi',
                    glyph: 'ਪੰਜਾਬੀ',
                    speakers: '~113M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Unusual among Indo-European languages for developing lexical tones from lost voiced aspirates; written in Gurmukhi and Shahmukhi.'
                  },
                  {
                    id: 'nepali',
                    name: 'Nepali',
                    glyph: 'नेपाली',
                    speakers: '~32M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'An Eastern Pahari lingua franca across the central Himalayas, combining Indo-Aryan inflection with Tibeto-Burman contact features.'
                  },
                  {
                    id: 'sinhala',
                    name: 'Sinhala',
                    glyph: 'සිංහල',
                    speakers: '~17M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'An insular Indo-Aryan tongue shaped over two millennia by Sri Lankan Tamil convergence and classical Pali scholarship.'
                  },
                  {
                    id: 'romani',
                    name: 'Romani',
                    glyph: 'Romani čhib',
                    speakers: '~3.5M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Carried westward from northern India around the 10th century, preserving Central Indo-Aryan core grammar beneath Armenian, Greek, and Slavic strata.'
                  },
                  {
                    id: 'assamese',
                    name: 'Assamese',
                    glyph: 'অসমীয়া',
                    speakers: '~15M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'The easternmost Indo-Aryan standard in the Brahmaputra valley, notable for velar fricative shifts and numeral classifiers.'
                  },
                  {
                    id: 'odia',
                    name: 'Odia',
                    glyph: 'ଓଡ଼ିଆ',
                    speakers: '~38M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'A Classical Language of India whose rounded Kalinga-derived script evolved to avoid splitting palm-leaf manuscripts.'
                  },
                  {
                    id: 'kashmiri',
                    name: 'Kashmiri',
                    glyph: 'کٲشُر',
                    speakers: '~7M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'A Dardic language unique in South Asia for strict verb-second (V2) word order in main clauses.'
                  },
                  {
                    id: 'sindhi',
                    name: 'Sindhi',
                    glyph: 'سنڌي',
                    speakers: '~34M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Northwestern Indo-Aryan language of the lower Indus basin famed for retaining rare voiced implosive stops.'
                  }
                ]
              },
              {
                id: 'iranian',
                name: 'Iranian',
                glyph: '𐎠𐎼𐎹',
                speakers: '~150M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Spoken from Anatolia to the Pamirs, attested from Avestan hymns and Achaemenid cuneiform through modern Persian and Pashto.',
                children: [
                  {
                    id: 'avestan',
                    name: 'Avestan',
                    glyph: '𐬀𐬬𐬈𐬯𐬙𐬀',
                    speakers: 'Classical / Liturgical',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Old Eastern Iranian language of the Zoroastrian Avesta, comparable in age and poetic structure to Vedic Sanskrit.'
                  },
                  {
                    id: 'old-persian',
                    name: 'Old Persian',
                    glyph: '𐎱𐎠𐎼𐎿',
                    speakers: 'Extinct (~3rd c. BCE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Chancery tongue of the Achaemenid Empire carved onto royal monuments such as the Behistun inscription in a bespoke semi-alphabetic cuneiform.'
                  },
                  {
                    id: 'middle-persian',
                    name: 'Middle Persian',
                    glyph: 'Pārsīg',
                    speakers: 'Extinct (~9th c. CE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Sasanian Pahlavi linking Old and New Persian, shifting from synthetic noun cases toward analytical prepositions and the ezafe linker.'
                  },
                  {
                    id: 'persian',
                    name: 'Persian (Farsi)',
                    glyph: 'فارسی',
                    speakers: '~110M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'A continuous literary prestige language across Iran and Central Asia, renowned for streamlined genderless grammar and Arabic-script poetry.'
                  },
                  {
                    id: 'tajik',
                    name: 'Tajik',
                    glyph: 'Тоҷикӣ',
                    speakers: '~10M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Eastern Central Asian variety of Persian written in Cyrillic, preserving archaic vowel contrasts alongside Turkic syntactic influence.'
                  },
                  {
                    id: 'kurdish',
                    name: 'Kurdish',
                    glyph: 'Kurdî / کوردی',
                    speakers: '~35M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Northwestern Iranian continuum spanning Kurmanji, Sorani, and Southern dialects across Zagros and upper Mesopotamia.'
                  },
                  {
                    id: 'pashto',
                    name: 'Pashto',
                    glyph: 'پښتو',
                    speakers: '~60M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Eastern Iranian national language of Afghanistan preserving retroflex consonants and split-ergative past-tense alignment.'
                  },
                  {
                    id: 'balochi',
                    name: 'Balochi',
                    glyph: 'بلوچی',
                    speakers: '~8M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Conservative Northwestern Iranian tongue spoken along the Makran coast and in deep bilingual contact with Brahui and Sindhi.'
                  },
                  {
                    id: 'ossetian',
                    name: 'Ossetian',
                    glyph: 'Ирон æвзаг',
                    speakers: '~600K',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Sole surviving Northeastern Iranian descendant of Scytho-Sarmatian, spoken in the Caucasus with ejective stops borrowed from neighbors.'
                  }
                ]
              }
            ]
          },
          {
            id: 'proto-germanic',
            name: 'Proto-Germanic',
            glyph: '*Þeudiskaz',
            speakers: 'Proto-Language (~500 BCE)',
            status: 'Proto-Language',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: true,
            note: 'Reconstructed Northern European ancestor defined by Grimm’s and Verner’s consonant shifts and root-initial word stress.',
            children: [
              {
                id: 'gothic',
                name: 'Gothic',
                glyph: '𐌲𐌿𐍄𐌹𐍃𐌺',
                speakers: 'Extinct (~18th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Only extensively attested East Germanic language, preserved primarily in Bishop Wulfila’s 4th-century Bible translation.'
              },
              {
                id: 'north-germanic',
                name: 'North Germanic',
                glyph: 'ᚠᚢᚦᚨᚱᚲ',
                speakers: '~21M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Scandinavian branch descending from Proto-Norse runic inscriptions into insular conservative and mainland analytical tongues.',
                children: [
                  {
                    id: 'old-norse',
                    name: 'Old Norse',
                    glyph: 'Norrœnt mál',
                    speakers: 'Extinct (~14th c. CE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Viking-Age Scandinavian spoken from Vinland to Novgorod and immortalized in the Icelandic Eddas and sagas.',
                    children: [
                      {
                        id: 'icelandic',
                        name: 'Icelandic',
                        glyph: 'Íslenska',
                        speakers: '~370K',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'Remarkably conservative insular Nordic tongue retaining four noun cases and Old Norse literary readability.'
                      },
                      {
                        id: 'faroese',
                        name: 'Faroese',
                        glyph: 'Føroyskt',
                        speakers: '~72K',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'West Nordic language of the Faroe Islands bridging conservative Old Norse morphology with dramatic vowel diphthongization.'
                      },
                      {
                        id: 'norwegian',
                        name: 'Norwegian',
                        glyph: 'Norsk',
                        speakers: '~5.4M',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'Scandinavian pitch-accent language officially written in two standards: Bokmål and rural-rooted Nynorsk.'
                      },
                      {
                        id: 'swedish',
                        name: 'Swedish',
                        glyph: 'Svenska',
                        speakers: '~10M',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'East Scandinavian standard noted for tonal pitch accent, rounded front vowels, and high mutual intelligibility with Norwegian.'
                      },
                      {
                        id: 'danish',
                        name: 'Danish',
                        glyph: 'Dansk',
                        speakers: '~5.6M',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'Southern Scandinavian language distinguished by stød glottalization and rapid consonant lenition.'
                      }
                    ]
                  }
                ]
              },
              {
                id: 'west-germanic',
                name: 'West Germanic',
                glyph: 'West-Germānisk',
                speakers: '~560M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Largest Germanic subgroup uniting Anglo-Frisian, Low Franconian, and High German dialect continua.',
                children: [
                  {
                    id: 'old-english',
                    name: 'Old English',
                    glyph: 'Ænglisc',
                    speakers: 'Extinct (~1150 CE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'Anglo-Saxon tongue of Beowulf, richly inflected with three genders and four cases before Norman contact reshaped English.',
                    children: [
                      {
                        id: 'english',
                        name: 'English',
                        glyph: 'English',
                        speakers: '~1.5B',
                        status: 'Vital',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'A West Germanic core relexified by Old Norse, Norman French, and Neo-Latin into today’s dominant global lingua franca.'
                      },
                      {
                        id: 'scots',
                        name: 'Scots',
                        glyph: 'Scots',
                        speakers: '~1.5M',
                        status: 'Vulnerable',
                        rank: 'Language',
                        clade: 'indo-european',
                        extinct: false,
                        note: 'Descended from Northumbrian Old English in Lowland Scotland, preserving archaic Germanic phonology and distinct literary traditions.'
                      }
                    ]
                  },
                  {
                    id: 'german',
                    name: 'German',
                    glyph: 'Deutsch',
                    speakers: '~130M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Shaped by the High German consonant shift, preserving four cases, three genders, and verb-final subordinate syntax.'
                  },
                  {
                    id: 'yiddish',
                    name: 'Yiddish',
                    glyph: 'ייִדיש',
                    speakers: '~1.5M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Ashkenazi Jewish language written in the Hebrew alphabet, blending Middle High German grammar with Hebrew-Aramaic and Slavic lexis.'
                  },
                  {
                    id: 'dutch',
                    name: 'Dutch',
                    glyph: 'Nederlands',
                    speakers: '~25M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Low Franconian language unaffected by the High German consonant shift, forming the parent stock of Afrikaans.'
                  },
                  {
                    id: 'afrikaans',
                    name: 'Afrikaans',
                    glyph: 'Afrikaans',
                    speakers: '~18M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Evolved in southern Africa from 17th-century Dutch dialects alongside Khoekhoe, Malay, and Bantu multilingual contact.'
                  }
                ]
              }
            ]
          },
          {
            id: 'italic',
            name: 'Italic',
            glyph: 'Italica',
            speakers: '~980M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'Indo-European branch of ancient peninsular Italy whose Latin sub-branch expanded into the global Romance family.',
            children: [
              {
                id: 'oscan',
                name: 'Oscan',
                glyph: '𐌔𐌀𐌚𐌉𐌍𐌉𐌌',
                speakers: 'Extinct (~1st c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Sabellic rival to Latin across Samnium and Campania, preserved on Pompeii graffiti and the Tabula Bantina.'
              },
              {
                id: 'latin',
                name: 'Latin',
                glyph: 'Latīna',
                speakers: 'Classical / Liturgical',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Language of Rome that unified Mediterranean antiquity and diverged regionally via Vulgar Latin into the Romance family.',
                children: [
                  {
                    id: 'italian',
                    name: 'Italian',
                    glyph: 'Italiano',
                    speakers: '~68M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Standardized from literary Florentine Tuscan, preserving Latin geminate consonants and conservative vowel phonology.'
                  },
                  {
                    id: 'sicilian',
                    name: 'Sicilian',
                    glyph: 'Sicilianu',
                    speakers: '~4.7M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Distinct Italo-Romance language of Sicily and Calabria layered with Greek, Arabic, Norman, and Catalan vocabulary.'
                  },
                  {
                    id: 'sardinian',
                    name: 'Sardinian',
                    glyph: 'Sardu',
                    speakers: '~1.2M',
                    status: 'Endangered',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Most phonologically conservative Romance tongue, keeping Latin hard velars before front vowels and a Pre-Roman substrate.'
                  },
                  {
                    id: 'spanish',
                    name: 'Spanish',
                    glyph: 'Español',
                    speakers: '~560M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Castilian Ibero-Romance carried globally across the Americas, distinguished by diphthongized stressed vowels and Arabic lexical heritage.'
                  },
                  {
                    id: 'galician',
                    name: 'Galician',
                    glyph: 'Galego',
                    speakers: '~2.4M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Northwestern Iberian Romance language sharing medieval Galician-Portuguese lyric roots with modern Portuguese.'
                  },
                  {
                    id: 'portuguese',
                    name: 'Portuguese',
                    glyph: 'Português',
                    speakers: '~260M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Lusophone global language famed for nasal vowels, personal infinitives, and rich Atlantic maritime diffusion.'
                  },
                  {
                    id: 'catalan',
                    name: 'Catalan',
                    glyph: 'Català',
                    speakers: '~10M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Occitano-Romance bridge between Iberian and Gallo-Romance spoken across Catalonia, Valencia, the Balearics, and Andorra.'
                  },
                  {
                    id: 'french',
                    name: 'French',
                    glyph: 'Français',
                    speakers: '~310M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Gallo-Romance language strongly reshaped by Frankish Germanic superstrate, nasalization, and extensive global diplomatic spread.'
                  },
                  {
                    id: 'occitan',
                    name: 'Occitan',
                    glyph: 'Occitan',
                    speakers: '~600K',
                    status: 'Endangered',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Southern French langue d’oc of the medieval troubadours, retaining closer Latin vocalism than northern French.'
                  },
                  {
                    id: 'romanian',
                    name: 'Romanian',
                    glyph: 'Română',
                    speakers: '~26M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Eastern Romance outlier preserving Latin neuter gender and case remnants while sharing Balkan Sprachbund features.'
                  },
                  {
                    id: 'romansh',
                    name: 'Romansh',
                    glyph: 'Rumantsch',
                    speakers: '~60K',
                    status: 'Endangered',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Rhaeto-Romance Alpine tongue spoken in Switzerland’s Graubünden valleys and recognized as a national language.'
                  }
                ]
              }
            ]
          },
          {
            id: 'hellenic',
            name: 'Hellenic',
            glyph: 'Ἑλληνική',
            speakers: '~13.5M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'Independent Indo-European branch boasting 3,400 years of continuous written documentation from Bronze Age Crete to today.',
            children: [
              {
                id: 'mycenaean-greek',
                name: 'Mycenaean Greek',
                glyph: '𐀷𐀙𐀏',
                speakers: 'Extinct (~12th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Earliest attested Greek dialect, deciphered from Linear B clay tablets at Knossos and Pylos preserving labiovelar stops.'
              },
              {
                id: 'ancient-greek',
                name: 'Ancient Greek',
                glyph: 'Ἀρχαία Ἑλληνική',
                speakers: 'Classical / Liturgical',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Homeric, Attic, and Koine Greek—adapting the Phoenician abjad to invent the first full vowel-marked alphabet.'
              },
              {
                id: 'modern-greek',
                name: 'Modern Greek',
                glyph: 'Ελληνικά',
                speakers: '~13.5M',
                status: 'Vital',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Direct Demotic continuation of Koine Greek, replacing infinitives with subjunctive clauses and shifting pitch accent to stress.'
              }
            ]
          },
          {
            id: 'balto-slavic',
            name: 'Balto-Slavic',
            glyph: '*Balto-Slav',
            speakers: '~320M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'Deeply linked Eastern European clade sharing mobile pitch-accent patterns and richly inflected nominal case systems.',
            children: [
              {
                id: 'slavic',
                name: 'Slavic',
                glyph: 'Словѣньскъ',
                speakers: '~315M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Diverging remarkably recently (~6th c. CE), leaving East, West, and South Slavic languages tightly aligned in aspectual verbs.',
                children: [
                  {
                    id: 'old-church-slavonic',
                    name: 'Old Church Slavonic',
                    glyph: 'ⰔⰎⰑⰂⰡⰐⰠⰔⰍⰟ',
                    speakers: 'Classical / Liturgical',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'First literary Slavic tongue, codified in Glagolitic and Cyrillic by Saints Cyril and Methodius in the 9th century.'
                  },
                  {
                    id: 'russian',
                    name: 'Russian',
                    glyph: 'Русский',
                    speakers: '~255M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Largest Slavic language, pairing six noun cases and palatalized consonants with Old Church Slavonic learned vocabulary.'
                  },
                  {
                    id: 'ukrainian',
                    name: 'Ukrainian',
                    glyph: 'Українська',
                    speakers: '~40M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'East Slavic language preserving seven cases including the vocative and distinctive ikavism vowel shifts.'
                  },
                  {
                    id: 'belarusian',
                    name: 'Belarusian',
                    glyph: 'Беларуская',
                    speakers: '~5M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'East Slavic language marked by phonetic orthography reflecting akanye and dental affrication (dzekanye).'
                  },
                  {
                    id: 'polish',
                    name: 'Polish',
                    glyph: 'Polski',
                    speakers: '~45M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'West Slavic language notable for retaining Proto-Slavic nasal vowels alongside intricate sibilant series.'
                  },
                  {
                    id: 'czech',
                    name: 'Czech',
                    glyph: 'Čeština',
                    speakers: '~11M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'West Slavic tongue famed for its syllabic r/l consonants, raised trill ř, and Jan Hus’s diacritic orthography.'
                  },
                  {
                    id: 'slovak',
                    name: 'Slovak',
                    glyph: 'Slovenčina',
                    speakers: '~5.5M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Central European West Slavic language prized as a natural phonological bridge across neighboring Slavic tongues.'
                  },
                  {
                    id: 'bulgarian',
                    name: 'Bulgarian',
                    glyph: 'Български',
                    speakers: '~8M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'South Slavic language that shed most noun cases while acquiring suffixed definite articles and evidential verb moods.'
                  },
                  {
                    id: 'serbo-croatian',
                    name: 'Serbo-Croatian',
                    glyph: 'Srpskohrvatski',
                    speakers: '~21M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Pluricentric South Slavic continuum (Bosnian, Croatian, Montenegrin, Serbian) uniting Latin and Cyrillic digraphia.'
                  },
                  {
                    id: 'slovenian',
                    name: 'Slovenian',
                    glyph: 'Slovenščina',
                    speakers: '~2.5M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Rare among modern Indo-European languages for actively retaining dual grammatical number in nouns, pronouns, and verbs.'
                  },
                  {
                    id: 'macedonian',
                    name: 'Macedonian',
                    glyph: 'Македонски',
                    speakers: '~1.6M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Eastern South Slavic language sharing Balkan analytic grammar and a distinctive triple spatial definite article.'
                  }
                ]
              },
              {
                id: 'baltic',
                name: 'Baltic',
                glyph: 'Baltų',
                speakers: '~4.5M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'indo-european',
                extinct: false,
                note: 'Eastern European branch celebrated by historical linguists for preserving archaic Proto-Indo-European noun endings and pitch accent.',
                children: [
                  {
                    id: 'lithuanian',
                    name: 'Lithuanian',
                    glyph: 'Lietuvių',
                    speakers: '~3M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'Often cited as the most morphologically conservative living Indo-European tongue, retaining seven cases and pitch distinctions.'
                  },
                  {
                    id: 'latvian',
                    name: 'Latvian',
                    glyph: 'Latviešu',
                    speakers: '~1.5M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'indo-european',
                    extinct: false,
                    note: 'East Baltic tongue shaped by Finnic contact, exhibiting fixed initial stress and three syllable intonations.'
                  },
                  {
                    id: 'old-prussian',
                    name: 'Old Prussian',
                    glyph: 'Prūsiskan',
                    speakers: 'Extinct (~18th c. CE)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'indo-european',
                    extinct: true,
                    note: 'West Baltic language attested in 14th–16th century catechisms and glossaries prior to German language shift.'
                  }
                ]
              }
            ]
          },
          {
            id: 'celtic',
            name: 'Celtic',
            glyph: 'Celtica',
            speakers: '~3M',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'Once spoken from Anatolia to Iberia, surviving on Europe’s Atlantic rim with VSO word order and initial consonant mutations.',
            children: [
              {
                id: 'gaulish',
                name: 'Gaulish',
                glyph: 'Galatis',
                speakers: 'Extinct (~6th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Continental Celtic language of ancient Gaul known from Coligny calendar inscriptions and surviving substrate words in French.'
              },
              {
                id: 'irish',
                name: 'Irish',
                glyph: 'Gaeilge',
                speakers: '~1.8M',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Goidelic Celtic tongue first recorded in 4th-century Ogham stone notches, featuring slender/broad consonant contrasts and VSO syntax.'
              },
              {
                id: 'scottish-gaelic',
                name: 'Scottish Gaelic',
                glyph: 'Gàidhlig',
                speakers: '~60K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Carried from Ireland to Scotland in early medieval Dalriada, marked by pre-aspirated stops and Highland oral poetry.'
              },
              {
                id: 'manx',
                name: 'Manx',
                glyph: 'Gaelg',
                speakers: '~2K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Goidelic tongue of the Isle of Man revived from its last native speakers in the 20th century via archival recordings.'
              },
              {
                id: 'welsh',
                name: 'Welsh',
                glyph: 'Cymraeg',
                speakers: '~880K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Most vital Brythonic language, possessing an uninterrupted medieval bardic tradition and intricate initial consonant mutations.'
              },
              {
                id: 'breton',
                name: 'Breton',
                glyph: 'Brezhoneg',
                speakers: '~200K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Insular Brythonic language brought across the English Channel to Brittany during the 4th–6th centuries.'
              },
              {
                id: 'cornish',
                name: 'Cornish',
                glyph: 'Kernowek',
                speakers: '~3K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Southwestern Brythonic sibling of Welsh and Breton actively revitalized across Cornwall from medieval miracle plays.'
              }
            ]
          },
          {
            id: 'armenian-branch',
            name: 'Armenian',
            glyph: 'Հայերեն',
            speakers: '~6.7M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: false,
            note: 'An independent branch of Indo-European written in Mesrop Mashtots’s 405 CE alphabet with deep Iranian lexical stratification.',
            children: [
              {
                id: 'classical-armenian',
                name: 'Classical Armenian',
                glyph: 'Գրաբար',
                speakers: 'Classical / Liturgical',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Grabar, the 5th-century literary and liturgical language preserving early Christian texts lost in their Greek originals.'
              },
              {
                id: 'armenian',
                name: 'Modern Armenian',
                glyph: 'Հայերեն',
                speakers: '~6.7M',
                status: 'Vital',
                rank: 'Language',
                clade: 'indo-european',
                extinct: false,
                note: 'Divided into Eastern and Western standards, combining agglutinative case endings with Caucasian-influenced ejective stops.'
              }
            ]
          },
          {
            id: 'albanian',
            name: 'Albanian',
            glyph: 'Shqip',
            speakers: '~7.6M',
            status: 'Vital',
            rank: 'Language',
            clade: 'indo-european',
            extinct: false,
            note: 'Sole living representative of a distinct Paleo-Balkan Indo-European branch, divided into Tosk and Gheg dialects.'
          },
          {
            id: 'tocharian',
            name: 'Tocharian',
            glyph: 'Kuśiññe',
            speakers: 'Extinct (~9th c. CE)',
            status: 'Classical / Extinct',
            rank: 'Classical',
            clade: 'indo-european',
            extinct: true,
            note: 'Easternmost ancient centum branch (Tocharian A and B), recovered from Silk Road Buddhist manuscripts in the Tarim Basin.'
          },
          {
            id: 'anatolian',
            name: 'Anatolian',
            glyph: '𒉌𒅆𒇷',
            speakers: 'Extinct (~1st c. BCE)',
            status: 'Classical / Extinct',
            rank: 'Branch',
            clade: 'indo-european',
            extinct: true,
            note: 'Earliest branching and first attested Indo-European subfamily, preserving laryngeal *h₂ sounds lost in all other branches.',
            children: [
              {
                id: 'hittite',
                name: 'Hittite',
                glyph: '𒉌𒅆𒇷',
                speakers: 'Extinct (~12th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Oldest documented Indo-European language (c. 1650 BCE), written in cuneiform at Hattusa with common/neuter animacy genders.'
              },
              {
                id: 'luwian',
                name: 'Luwian',
                glyph: 'Luwili',
                speakers: 'Extinct (~6th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Anatolian cousin of Hittite attested in both cuneiform and bespoke Neo-Hittite Anatolian hieroglyphs.'
              },
              {
                id: 'lycian',
                name: 'Lycian',
                glyph: 'Trm̃mili',
                speakers: 'Extinct (~4th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'indo-european',
                extinct: true,
                note: 'Iron Age Luwic language of southwestern Anatolia inscribed in an adapted Greek-derived alphabet on funerary monuments.'
              }
            ]
          }
        ]
      },
      {
        id: 'sino-tibetan',
        name: 'Sino-Tibetan',
        glyph: '漢藏',
        speakers: '~1.4B',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'sino-tibetan',
        extinct: false,
        note: 'Second-largest human language family, pairing Sinitic logographic history with hundreds of Tibeto-Burman Himalayan and Southeast Asian tongues.',
        children: [
          {
            id: 'sinitic',
            name: 'Sinitic',
            glyph: '漢語',
            speakers: '~1.3B',
            status: 'Vital',
            rank: 'Branch',
            clade: 'sino-tibetan',
            extinct: false,
            note: 'Analytic tonal languages united by a shared morphosyllabic character heritage stretching back over 3,200 years.',
            children: [
              {
                id: 'old-chinese',
                name: 'Old Chinese',
                glyph: '上古漢語',
                speakers: 'Classical / Extinct',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'sino-tibetan',
                extinct: true,
                note: 'From Shang oracle bones to Qin-Han classics; untonal consonant clusters later evolved into tones and fueled East Asian Sinosphere literacy.',
                children: [
                  {
                    id: 'mandarin',
                    name: 'Mandarin',
                    glyph: '普通話 / 國語',
                    speakers: '~1.1B',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'sino-tibetan',
                    extinct: false,
                    note: 'World’s largest native-speaker language, featuring four lexical tones, retroflex sibilants, and disyllabic compounding.'
                  },
                  {
                    id: 'cantonese',
                    name: 'Cantonese (Yue)',
                    glyph: '粵語',
                    speakers: '~85M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'sino-tibetan',
                    extinct: false,
                    note: 'Southern Sinitic prestige variety retaining six contrasting tones and Middle Chinese final stops (-p, -t, -k).'
                  },
                  {
                    id: 'wu',
                    name: 'Wu (Shanghainese)',
                    glyph: '吳語',
                    speakers: '~82M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'sino-tibetan',
                    extinct: false,
                    note: 'Lower Yangtze Sinitic branch unique for preserving a three-way voiced/voiceless/aspirated stop contrast from Middle Chinese.'
                  },
                  {
                    id: 'hokkien',
                    name: 'Hokkien (Min Nan)',
                    glyph: '閩南語',
                    speakers: '~49M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'sino-tibetan',
                    extinct: false,
                    note: 'Descended from an archaic coastal branch predating Middle Chinese, retaining bilabial stops and intricate tone sandhi.'
                  },
                  {
                    id: 'hakka',
                    name: 'Hakka',
                    glyph: '客家話',
                    speakers: '~44M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'sino-tibetan',
                    extinct: false,
                    note: 'Dispersed across southern China, Taiwan, and Southeast Asia, maintaining conservative Middle Chinese final consonants.'
                  }
                ]
              }
            ]
          },
          {
            id: 'tibeto-burman',
            name: 'Tibeto-Burman',
            glyph: 'བོད་འབར',
            speakers: '~60M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'sino-tibetan',
            extinct: false,
            note: 'Over 400 predominantly verb-final (SOV) languages curving across the Tibetan Plateau, Himalayas, and Myanmar.',
            children: [
              {
                id: 'tibetan',
                name: 'Tibetan',
                glyph: 'བོད་ཡིག',
                speakers: '~6M',
                status: 'Vital',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Written in a 7th-century Gupta-derived abugida whose conservative spelling preserves lost Classical Tibetan consonant clusters.'
              },
              {
                id: 'dzongkha',
                name: 'Dzongkha',
                glyph: 'རྫོང་ཁ',
                speakers: '~640K',
                status: 'Vital',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Southern Tibetic national language of Bhutan, displaying register tone splits and honorific vocabulary.'
              },
              {
                id: 'burmese',
                name: 'Burmese',
                glyph: 'မြန်မာ',
                speakers: '~43M',
                status: 'Vital',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Written in circular Mon-Brahmi script; contrasts four voice-quality/pitch tones and postpositional case markers.'
              },
              {
                id: 'karen',
                name: "S'gaw Karen",
                glyph: 'ကညီကျိာ်',
                speakers: '~2M',
                status: 'Vital',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Unusual among Tibeto-Burman tongues for adopting SVO word order under Austroasiatic and Tai areal contact.'
              },
              {
                id: 'newar',
                name: 'Newar (Nepal Bhasa)',
                glyph: 'नेपाल भाषा',
                speakers: '~860K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Kathmandu Valley’s indigenous Tibeto-Burman literary tongue featuring conjunct/disjunct verbal evidentiality and heavy Sanskrit contact.'
              },
              {
                id: 'meitei',
                name: 'Meitei (Manipuri)',
                glyph: 'ꯃꯩꯇꯩꯂꯣꯟ',
                speakers: '~1.8M',
                status: 'Vital',
                rank: 'Language',
                clade: 'sino-tibetan',
                extinct: false,
                note: 'Official language of Manipur written in the indigenous Meitei Mayek abugida with rich agglutinative verb morphology.'
              }
            ]
          }
        ]
      },
      {
        id: 'afroasiatic',
        name: 'Afroasiatic',
        glyph: 'أفروآسيوية',
        speakers: '~580M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'afroasiatic',
        extinct: false,
        note: 'Ancient transcontinental family linking North Africa, the Horn of Africa, and the Levant via triconsonantal roots and grammatical gender.',
        children: [
          {
            id: 'egyptian-branch',
            name: 'Egyptian',
            glyph: '𓆎𓅓𓏏𓊖',
            speakers: 'Classical / Liturgical',
            status: 'Classical / Extinct',
            rank: 'Branch',
            clade: 'afroasiatic',
            extinct: true,
            note: 'Single-language branch boasting one of humanity’s longest continuous written lifespans (~3200 BCE to 17th c. CE).',
            children: [
              {
                id: 'ancient-egyptian',
                name: 'Ancient Egyptian',
                glyph: '𓂋𓏺𓈖 𓆎𓅓𓏏𓀀',
                speakers: 'Extinct (~4th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'afroasiatic',
                extinct: true,
                note: 'Attested in monumental hieroglyphs, cursive hieratic, and demotic scripts from the Old Kingdom through Roman rule.',
                children: [
                  {
                    id: 'coptic',
                    name: 'Coptic',
                    glyph: 'ⲙⲉⲧⲣⲉⲙⲛ̀ⲭⲏⲙⲓ',
                    speakers: 'Liturgical (Extinct ~17th c.)',
                    status: 'Classical / Extinct',
                    rank: 'Classical',
                    clade: 'afroasiatic',
                    extinct: true,
                    note: 'Final stage of Egyptian written in the Greek alphabet plus Demotic letters, crucial to Champollion’s decipherment of hieroglyphs.'
                  }
                ]
              }
            ]
          },
          {
            id: 'semitic',
            name: 'Semitic',
            glyph: 'ש־ל־ם',
            speakers: '~430M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'afroasiatic',
            extinct: false,
            note: 'Famed for non-concatenative triconsonantal root-and-pattern morphology and the birthplace of the Phoenician-derived alphabet.',
            children: [
              {
                id: 'akkadian',
                name: 'Akkadian',
                glyph: '𒀝𒅗𒁺𒌑',
                speakers: 'Extinct (~1st c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'afroasiatic',
                extinct: true,
                note: 'Oldest attested Semitic language (Assyrian and Babylonian), written in Sumero-Akkadian cuneiform across ancient Near Eastern diplomacy.'
              },
              {
                id: 'phoenician',
                name: 'Phoenician',
                glyph: '𐤊𐤍𐤏𐤍',
                speakers: 'Extinct (~2nd c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'afroasiatic',
                extinct: true,
                note: 'Canaanite maritime tongue whose 22-letter consonantal abjad became ancestor to Greek, Latin, Cyrillic, Hebrew, and Arabic scripts.'
              },
              {
                id: 'aramaic',
                name: 'Aramaic',
                glyph: 'ארמית / ܐܪܡܝܐ',
                speakers: '~500K (Neo-Aramaic)',
                status: 'Endangered',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Ancient lingua franca of the Neo-Assyrian and Achaemenid empires that survives today in endangered Neo-Aramaic communities.'
              },
              {
                id: 'syriac',
                name: 'Syriac',
                glyph: 'ܣܘܪܝܝܐ',
                speakers: 'Classical / Liturgical',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'afroasiatic',
                extinct: true,
                note: 'Edessan literary Aramaic whose cursive script catalyzed early Christian scholarship and inspired Sogdian and Old Uyghur alphabets.'
              },
              {
                id: 'hebrew',
                name: 'Hebrew',
                glyph: 'עברית',
                speakers: '~9.5M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Northwest Semitic Canaanite language uniquely revitalized in the 19th–20th centuries from classical liturgical use into a modern mother tongue.'
              },
              {
                id: 'arabic',
                name: 'Arabic',
                glyph: 'العربية',
                speakers: '~380M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Diglossic Central Semitic macro-language pairing Classical/MSA with vibrant regional dialects and exporting script and vocabulary globally.'
              },
              {
                id: 'maltese',
                name: 'Maltese',
                glyph: 'Malti',
                speakers: '~530K',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Descended from medieval Siculo-Arabic and written in Latin script, blending Semitic root grammar with Sicilian and English loanwords.'
              },
              {
                id: 'geez',
                name: "Ge'ez",
                glyph: 'ግዕዝ',
                speakers: 'Classical / Liturgical',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'afroasiatic',
                extinct: true,
                note: 'Classical language of the Kingdom of Aksum, continuing as the liturgical tongue of Ethiopian and Eritrean churches in Ethiopic abugida.'
              },
              {
                id: 'amharic',
                name: 'Amharic',
                glyph: 'አማርኛ',
                speakers: '~57M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Ethiopia’s federal working Ethiosemitic language written in Fidel abugida, exhibiting Cushitic-influenced SOV syntax and ejectives.'
              },
              {
                id: 'tigrinya',
                name: 'Tigrinya',
                glyph: 'ትግርኛ',
                speakers: '~9.5M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Northern Ethiosemitic language preserving pharyngeal consonants lost in Amharic, spoken across Eritrea and Tigray.'
              }
            ]
          },
          {
            id: 'berber',
            name: 'Berber (Amazigh)',
            glyph: 'ⵜⴰⵎⴰⵣⵉⵖⵜ',
            speakers: '~35M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'afroasiatic',
            extinct: false,
            note: 'Indigenous languages of North Africa from Morocco to Siwa Oasis, retaining ancient Libyco-Berber Tifinagh script traditions.',
            children: [
              {
                id: 'tamazight',
                name: 'Tamazight',
                glyph: 'ⵜⴰⵎⴰⵣⵉⵖⵜ',
                speakers: '~15M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Atlas and Moroccan Amazigh continuum co-official in Morocco using Neo-Tifinagh, notable for construct-state noun prefixes.'
              },
              {
                id: 'tuareg',
                name: 'Tuareg',
                glyph: 'ⵜⴰⵎⴰⵌⵗⵜ',
                speakers: '~1.5M',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Saharan nomadic Amazigh languages (Tamasheq, Tamajaq) preserving unbroken indigenous Tifinagh abjad transmission.'
              }
            ]
          },
          {
            id: 'cushitic',
            name: 'Cushitic',
            glyph: 'Af-Kush',
            speakers: '~80M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'afroasiatic',
            extinct: false,
            note: 'Horn of Africa branch noted for tonal pitch-accent, focus particles, and long-standing convergence with Ethiosemitic.',
            children: [
              {
                id: 'somali',
                name: 'Somali',
                glyph: 'Af-Soomaali',
                speakers: '~22M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Lowland East Cushitic language featuring grammatical tone, obligatory preverbal focus markers, and classical oral alliterative poetry.'
              },
              {
                id: 'oromo',
                name: 'Oromo',
                glyph: 'Afaan Oromoo',
                speakers: '~40M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'Most widely spoken Cushitic language, employing marked-nominative case alignment and Qubee Latin orthography.'
              }
            ]
          },
          {
            id: 'chadic',
            name: 'Chadic',
            glyph: 'Chadic',
            speakers: '~90M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'afroasiatic',
            extinct: false,
            note: 'Sahelian and Lake Chad basin Afroasiatic branch rich in implosive consonants and lexical tone.',
            children: [
              {
                id: 'hausa',
                name: 'Hausa',
                glyph: 'Harshen Hausa',
                speakers: '~85M',
                status: 'Vital',
                rank: 'Language',
                clade: 'afroasiatic',
                extinct: false,
                note: 'West African Sahelian lingua franca combining Afroasiatic gender and ejective consonants with Ajami and Boko writing.'
              }
            ]
          }
        ]
      },
      {
        id: 'niger-congo',
        name: 'Niger-Congo',
        glyph: 'Ntu / Èdè',
        speakers: '~700M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'niger-congo',
        extinct: false,
        note: 'The world’s largest family by language count (~1,500 tongues), typified by intricate noun-class prefix systems and grammatical tone.',
        children: [
          {
            id: 'atlantic-congo',
            name: 'Atlantic-Congo',
            glyph: 'Atlantic-Congo',
            speakers: '~600M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'niger-congo',
            extinct: false,
            note: 'Core Niger-Congo clade uniting West African Volta-Niger and Atlantic languages with the vast Bantu expansion.',
            children: [
              {
                id: 'yoruba',
                name: 'Yoruba',
                glyph: 'Èdè Yorùbá',
                speakers: '~47M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Three-tone Volta-Niger language famed for doubly articulated labial-velar stops (kp, gb) and talking-drum tonal prosody.'
              },
              {
                id: 'igbo',
                name: 'Igbo',
                glyph: 'Asụsụ Igbo',
                speakers: '~31M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Southeast Nigerian Volta-Niger language notable for ATR vowel harmony, tonal downstep, and serial verb constructions.'
              },
              {
                id: 'wolof',
                name: 'Wolof',
                glyph: 'Wolof',
                speakers: '~12M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Senegambian Atlantic lingua franca unusual in Niger-Congo for lacking lexical tone while maintaining postposed noun-class determiners.'
              },
              {
                id: 'fula',
                name: 'Fula (Fulfulde)',
                glyph: 'Fulfulde',
                speakers: '~40M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Pastoral Atlantic continuum stretching from Senegal to Sudan, famous for twenty-plus noun classes and initial consonant mutation.'
              },
              {
                id: 'akan',
                name: 'Akan (Twi)',
                glyph: 'Twi / Akan',
                speakers: '~11M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Kwa language of Ghana uniting Asante Twi, Akuapem, and Fante with strict ATR vowel harmony and tonal grammar.'
              },
              {
                id: 'bantu',
                name: 'Bantu',
                glyph: 'ba-Ntu',
                speakers: '~350M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'niger-congo',
                extinct: false,
                note: 'Over 500 closely related languages carried across Central, Eastern, and Southern Africa with pervasive noun-class agreement.',
                children: [
                  {
                    id: 'swahili',
                    name: 'Swahili',
                    glyph: 'Kiswahili',
                    speakers: '~200M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'East African coastal Bantu lingua franca that shed lexical tone while absorbing rich Arabic maritime and cultural vocabulary.'
                  },
                  {
                    id: 'zulu',
                    name: 'Zulu',
                    glyph: 'isiZulu',
                    speakers: '~28M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Nguni Bantu language of South Africa incorporating dental, lateral, and palatal click consonants from neighboring Khoisan languages.'
                  },
                  {
                    id: 'xhosa',
                    name: 'Xhosa',
                    glyph: 'isiXhosa',
                    speakers: '~19M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Southern Nguni Bantu tongue boasting 18 distinct click consonants alongside tonal morphosyntax.'
                  },
                  {
                    id: 'shona',
                    name: 'Shona',
                    glyph: 'chiShona',
                    speakers: '~15M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Major Bantu language of Zimbabwe celebrated for labiodental whistled sibilants and classic mbira-accompanied oral poetry.'
                  },
                  {
                    id: 'lingala',
                    name: 'Lingala',
                    glyph: 'Lingála',
                    speakers: '~45M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Congo River trade lingua franca rooted in Bobangi Bantu grammar and famously carried worldwide by Congolese rumba.'
                  },
                  {
                    id: 'kinyarwanda',
                    name: 'Kinyarwanda',
                    glyph: 'Ikinyarwanda',
                    speakers: '~15M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Great Lakes Bantu tongue mutually intelligible with Kirundi, displaying Dahl’s consonant dissimilation law and sixteen noun classes.'
                  },
                  {
                    id: 'luganda',
                    name: 'Luganda',
                    glyph: 'Oluganda',
                    speakers: '~11M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Major Great Lakes Bantu language of Uganda preserving geminate consonants and tonal vowel length.'
                  },
                  {
                    id: 'kikuyu',
                    name: 'Kikuyu',
                    glyph: 'Gĩkũyũ',
                    speakers: '~8.1M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'niger-congo',
                    extinct: false,
                    note: 'Central Kenyan Bantu tongue featuring a seven-vowel system and Ngũgĩ wa Thiong’o’s modern literary corpus.'
                  }
                ]
              }
            ]
          },
          {
            id: 'mande',
            name: 'Mande',
            glyph: 'ߓߊߡߊߣߊ߲ߞߊ߲',
            speakers: '~40M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'niger-congo',
            extinct: false,
            note: 'West African family (traditionally grouped in Niger-Congo, though some scholars treat it as independent) marked by rigid SOVX word order.',
            children: [
              {
                id: 'bambara',
                name: 'Bambara',
                glyph: 'Bamanankan',
                speakers: '~14M',
                status: 'Vital',
                rank: 'Language',
                clade: 'niger-congo',
                extinct: false,
                note: 'Mali’s Manding lingua franca, written in Latin and indigenous N’Ko script with two lexical tones and lacking noun classes.'
              }
            ]
          }
        ]
      },
      {
        id: 'austronesian',
        name: 'Austronesian',
        glyph: 'Austronesian',
        speakers: '~386M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'austronesian',
        extinct: false,
        note: 'Ocean-spanning family originating in Taiwan and voyaging across half the globe from Madagascar to Easter Island.',
        children: [
          {
            id: 'formosan',
            name: 'Formosan',
            glyph: 'Pangcah',
            speakers: '~260K',
            status: 'Endangered',
            rank: 'Branch',
            clade: 'austronesian',
            extinct: false,
            note: 'Nine of Austronesian’s ten primary branches reside in Taiwan, preserving archaic voice alignment and Proto-Austronesian roots.',
            children: [
              {
                id: 'amis',
                name: 'Amis',
                glyph: 'Pangcah',
                speakers: '~140K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'austronesian',
                extinct: false,
                note: 'Taiwan’s largest indigenous Formosan language, maintaining complex symmetrical voice marking and VSO/VOS verb-initial syntax.'
              }
            ]
          },
          {
            id: 'malayo-polynesian',
            name: 'Malayo-Polynesian',
            glyph: 'Nusantara',
            speakers: '~385M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'austronesian',
            extinct: false,
            note: 'Single vast clade encompassing every Austronesian tongue outside Taiwan across Southeast Asia, Madagascar, and Oceania.',
            children: [
              {
                id: 'philippine',
                name: 'Philippine',
                glyph: 'ᜏᜒᜃ',
                speakers: '~110M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'austronesian',
                extinct: false,
                note: 'Renowned for symmetrical Philippine-type voice morphology that aligns verbs with agent, patient, location, or instrument.',
                children: [
                  {
                    id: 'tagalog',
                    name: 'Tagalog',
                    glyph: 'Wikang Tagalog',
                    speakers: '~82M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Basis of national Filipino, preserving symmetrical voice focus prefixes alongside rich Spanish and Hokkien contact strata.'
                  },
                  {
                    id: 'cebuano',
                    name: 'Cebuano',
                    glyph: 'Binisaya',
                    speakers: '~27M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Central Visayan language with a three-vowel system and vibrant oral and printed traditions across Mindanao and the Visayas.'
                  },
                  {
                    id: 'ilocano',
                    name: 'Ilocano',
                    glyph: 'Ilokano',
                    speakers: '~10M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Northern Luzon lingua franca distinguished by reduplicative plurals and pre-Spanish Baybayin Kur-itan heritage.'
                  }
                ]
              },
              {
                id: 'western-malayo-polynesian',
                name: 'Sunda-Sulawesi & Barito',
                glyph: 'Bahasa',
                speakers: '~270M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'austronesian',
                extinct: false,
                note: 'Major insular Southeast Asian and Indian Ocean languages blending Austronesian roots with millennia of Sanskrit and Arabic contact.',
                children: [
                  {
                    id: 'indonesian',
                    name: 'Indonesian',
                    glyph: 'Bahasa Indonesia',
                    speakers: '~200M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Standardized from Riau literary Malay as Indonesia’s unifying national tongue, uniting hundreds of regional archipelagic societies.'
                  },
                  {
                    id: 'malay',
                    name: 'Malay',
                    glyph: 'Bahasa Melayu',
                    speakers: '~80M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Historically the Strait of Malacca trade lingua franca written in both Rumi Latin and Arabic-derived Jawi scripts.'
                  },
                  {
                    id: 'javanese',
                    name: 'Javanese',
                    glyph: 'ꦧꦱꦗꦮ',
                    speakers: '~82M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Richly stratified into Ngoko and Krama politeness registers, carrying a millennium of Kawi literature and Aksara Jawa script.'
                  },
                  {
                    id: 'sundanese',
                    name: 'Sundanese',
                    glyph: 'Basa Sunda',
                    speakers: '~42M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Western Java’s second-largest language featuring speech-level registers and a distinct Sundanese script heritage.'
                  },
                  {
                    id: 'malagasy',
                    name: 'Malagasy',
                    glyph: 'Malagasy',
                    speakers: '~27M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Descended from Southeast Bornean Barito seafarers who crossed the Indian Ocean to Madagascar, preserving VOS clause structure.'
                  }
                ]
              },
              {
                id: 'oceanic',
                name: 'Oceanic',
                glyph: 'Moana',
                speakers: '~3.5M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'austronesian',
                extinct: false,
                note: 'Carried by Lapita outrigger navigators across Melanesia, Micronesia, and the immense Polynesian Triangle.',
                children: [
                  {
                    id: 'fijian',
                    name: 'Fijian',
                    glyph: 'Na Vosa Vakaviti',
                    speakers: '~450K',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Central Pacific sibling of Polynesian famous for prenasalized voiced stops and dual/paucal/plural pronoun distinctions.'
                  },
                  {
                    id: 'samoan',
                    name: 'Samoan',
                    glyph: 'Gagana Sāmoa',
                    speakers: '~510K',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Polynesian anchor tongue noted for ergative case marking, inclusive/exclusive pronouns, and formal vs. colloquial k/t consonant registers.'
                  },
                  {
                    id: 'tongan',
                    name: 'Tongan',
                    glyph: 'Lea faka-Tonga',
                    speakers: '~190K',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Tongic Polynesian language retaining Proto-Polynesian glottal stops and three-tier royal and chiefly honorific lexicons.'
                  },
                  {
                    id: 'maori',
                    name: 'Māori',
                    glyph: 'Te Reo Māori',
                    speakers: '~185K',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Eastern Polynesian language of Aotearoa New Zealand, a flagship of global indigenous language-nest (Kōhanga Reo) revitalization.'
                  },
                  {
                    id: 'hawaiian',
                    name: 'Hawaiian',
                    glyph: 'ʻŌlelo Hawaiʻi',
                    speakers: '~24K',
                    status: 'Endangered',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Polynesian tongue celebrated for its compact 8-consonant inventory (including the ʻokina glottal stop) and immersion revival.'
                  },
                  {
                    id: 'tahitian',
                    name: 'Tahitian',
                    glyph: 'Reo Tahiti',
                    speakers: '~68K',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Society Islands Eastern Polynesian tongue famous for glottalizing both *k and *ŋ stops into an open vowel-rich cadence.'
                  },
                  {
                    id: 'rapa-nui',
                    name: 'Rapa Nui',
                    glyph: 'Vananga Rapa Nui',
                    speakers: '~3.5K',
                    status: 'Endangered',
                    rank: 'Language',
                    clade: 'austronesian',
                    extinct: false,
                    note: 'Southeasternmost vertex of the Polynesian Triangle on Easter Island, associated with the enigmatic Rongorongo glyphs.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'dravidian',
        name: 'Dravidian',
        glyph: 'தமிழ் / తెలుగు',
        speakers: '~250M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'dravidian',
        extinct: false,
        note: 'Ancient South Asian agglutinative SOV family whose retroflex consonants and participial syntax deeply shaped Indian areal grammar.',
        children: [
          {
            id: 'south-dravidian',
            name: 'South Dravidian',
            glyph: 'தென் திராவிடம்',
            speakers: '~150M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'dravidian',
            extinct: false,
            note: 'Peninsular branch hosting the earliest attested Dravidian inscriptions and classical Sangam literature.',
            children: [
              {
                id: 'old-tamil',
                name: 'Old Tamil',
                glyph: 'பழந்தமிழ்',
                speakers: 'Classical (~3rd c. BCE–7th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'dravidian',
                extinct: true,
                note: 'Attested in Tamil-Brahmi cave inscriptions and the Tolkāppiyam grammar, anchoring two millennia of Dravidian letters.',
                children: [
                  {
                    id: 'tamil',
                    name: 'Tamil',
                    glyph: 'தமிழ்',
                    speakers: '~85M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'dravidian',
                    extinct: false,
                    note: 'Longest-surviving classical Dravidian language, maintaining diglossia between literary Centamiḻ and spoken Koṭuntamiḻ.'
                  },
                  {
                    id: 'malayalam',
                    name: 'Malayalam',
                    glyph: 'മലയാളം',
                    speakers: '~38M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'dravidian',
                    extinct: false,
                    note: 'Evolved from western Old Tamil dialects between the 9th and 13th centuries, dropping verbal person-number endings while preserving rich Sanskrit loanwords.'
                  }
                ]
              },
              {
                id: 'kannada',
                name: 'Kannada',
                glyph: 'ಕನ್ನಡ',
                speakers: '~59M',
                status: 'Vital',
                rank: 'Language',
                clade: 'dravidian',
                extinct: false,
                note: 'Classical Deccan language attested from the 450 CE Halmidi inscription, sharing a rounded Brahmi-derived script heritage with Telugu.'
              },
              {
                id: 'tulu',
                name: 'Tulu',
                glyph: 'ತುಳು',
                speakers: '~2M',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'dravidian',
                extinct: false,
                note: 'Coastal Karnataka language preserving an independent South Dravidian verb paradigm and ancient Tigalari manuscript tradition.'
              }
            ]
          },
          {
            id: 'south-central-dravidian',
            name: 'South-Central Dravidian',
            glyph: 'తెలుగు',
            speakers: '~99M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'dravidian',
            extinct: false,
            note: 'Branch uniting Telugu across the eastern Deccan with Gondi across central India’s tribal highlands.',
            children: [
              {
                id: 'telugu',
                name: 'Telugu',
                glyph: 'తెలుగు',
                speakers: '~96M',
                status: 'Vital',
                rank: 'Language',
                clade: 'dravidian',
                extinct: false,
                note: 'Most populous Dravidian language, celebrated as "Italian of the East" for vowel-ending words and rich classical poetry.'
              },
              {
                id: 'gondi',
                name: 'Gondi',
                glyph: 'గోండి / गोंडी',
                speakers: '~3M',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'dravidian',
                extinct: false,
                note: 'Central Indian Dravidian cluster bridging northern and southern branches, preserving archaic sex-based gender distinctions.'
              }
            ]
          },
          {
            id: 'north-dravidian',
            name: 'North Dravidian',
            glyph: 'براہوئی',
            speakers: '~4.5M',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'dravidian',
            extinct: false,
            note: 'Dispersed pockets across Jharkhand, Nepal, and Balochistan offering key evidence for deep prehistoric Dravidian distribution.',
            children: [
              {
                id: 'brahui',
                name: 'Brahui',
                glyph: 'براہوئی',
                speakers: '~2.5M',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'dravidian',
                extinct: false,
                note: 'Spoken in Balochistan far from peninsular India, retaining Dravidian pronouns and negative verb morphology amid Balochi contact.'
              }
            ]
          }
        ]
      },
      {
        id: 'turkic',
        name: 'Turkic',
        glyph: '𐱅𐰇𐰼𐰜',
        speakers: '~200M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'turkic',
        extinct: false,
        note: 'Trans-Eurasian steppe family stretching from the Balkans to Sakha, renowned for front/back vowel harmony and transparent agglutination.',
        children: [
          {
            id: 'chuvash',
            name: 'Chuvash',
            glyph: 'Чӑвашла',
            speakers: '~1.1M',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'turkic',
            extinct: false,
            note: 'Sole surviving member of the divergent Oghur (Lir-Turkic) branch, preserving r/l correspondences against Common Turkic z/š.'
          },
          {
            id: 'common-turkic',
            name: 'Common Turkic',
            glyph: 'Türk',
            speakers: '~199M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'turkic',
            extinct: false,
            note: 'Mainstream Shaz-Turkic clade attested from 8th-century Orkhon runiform monuments across Siberia and Central Asia.',
            children: [
              {
                id: 'old-turkic',
                name: 'Old Turkic',
                glyph: '𐱅𐰇𐰼𐰜',
                speakers: 'Extinct (~13th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'turkic',
                extinct: true,
                note: 'Earliest written Turkic language, carved onto the Orkhon Valley Göktürk stelae in angular runiform letters.'
              },
              {
                id: 'oghuz',
                name: 'Oghuz',
                glyph: 'Oğuz',
                speakers: '~125M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'turkic',
                extinct: false,
                note: 'Southwestern Turkic branch carried westward by Seljuk and Ottoman migrations to the Mediterranean and Caspian.',
                children: [
                  {
                    id: 'turkish',
                    name: 'Turkish',
                    glyph: 'Türkçe',
                    speakers: '~90M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Most spoken Turkic tongue, exhibiting eight-vowel harmony, evidential past suffixes (-miş), and 1928 Latin script reform.'
                  },
                  {
                    id: 'azerbaijani',
                    name: 'Azerbaijani',
                    glyph: 'Azərbaycanca',
                    speakers: '~33M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Eastern Oghuz bridge between Turkey and Iran, written in Latin in Azerbaijan and Perso-Arabic in Iranian Azerbaijan.'
                  },
                  {
                    id: 'turkmen',
                    name: 'Turkmen',
                    glyph: 'Türkmençe',
                    speakers: '~7M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Central Asian Oghuz language notable for retaining Proto-Turkic primary long vowels and interdental fricatives.'
                  }
                ]
              },
              {
                id: 'karluk',
                name: 'Karluk',
                glyph: 'چاغاتای',
                speakers: '~55M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'turkic',
                extinct: false,
                note: 'Southeastern Silk Road branch descending from Chagatai literary traditions across the Tarim and Oxus oases.',
                children: [
                  {
                    id: 'uzbek',
                    name: 'Uzbek',
                    glyph: 'Oʻzbekcha',
                    speakers: '~40M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Urban dialects famously lost classic Turkic vowel harmony under centuries of deep Tajik Persian bilingualism.'
                  },
                  {
                    id: 'uyghur',
                    name: 'Uyghur',
                    glyph: 'ئۇيغۇرچە',
                    speakers: '~12M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Written in a fully vocalized Perso-Arabic alphabet, displaying systematic vowel umlauting across Tarim Basin oases.'
                  }
                ]
              },
              {
                id: 'kipchak',
                name: 'Kipchak',
                glyph: 'Қыпшақ',
                speakers: '~30M',
                status: 'Vital',
                rank: 'Branch',
                clade: 'turkic',
                extinct: false,
                note: 'Northwestern steppe branch uniting Kazakh, Kyrgyz, and Volga-Ural languages with labial vowel harmony.',
                children: [
                  {
                    id: 'kazakh',
                    name: 'Kazakh',
                    glyph: 'Қазақша',
                    speakers: '~18M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Largest Kipchak steppe tongue, notable for initial j- shifts and systematic labial harmony across suffixes.'
                  },
                  {
                    id: 'kyrgyz',
                    name: 'Kyrgyz',
                    glyph: 'Кыргызча',
                    speakers: '~5.5M',
                    status: 'Vital',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Tian Shan mountain Kipchak language preserving secondary long vowels and the monumental Epic of Manas.'
                  },
                  {
                    id: 'tatar',
                    name: 'Tatar',
                    glyph: 'Татарча',
                    speakers: '~5.2M',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Volga-Kama Kipchak tongue exhibiting the distinctive Volga vowel rotation (*o > u, *u > o, *e > i).'
                  }
                ]
              },
              {
                id: 'siberian-turkic',
                name: 'Siberian Turkic',
                glyph: 'Саха',
                speakers: '~800K',
                status: 'Vulnerable',
                rank: 'Branch',
                clade: 'turkic',
                extinct: false,
                note: 'Northeastern taiga and tundra branch shaped by long-term contact with Mongolic, Tungusic, and Yukaghir neighbors.',
                children: [
                  {
                    id: 'yakut',
                    name: 'Yakut (Sakha)',
                    glyph: 'Саха тыла',
                    speakers: '~450K',
                    status: 'Vulnerable',
                    rank: 'Language',
                    clade: 'turkic',
                    extinct: false,
                    note: 'Northeasternmost Turkic language spoken in Arctic Siberia, preserving Proto-Turkic vowel length alongside Mongolic loanwords.'
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'uralic',
        name: 'Uralic',
        glyph: 'Suomi / Magyar',
        speakers: '~25M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'uralic',
        extinct: false,
        note: 'Northern Eurasian family spanning the Danube, Baltic, and Arctic tundra, renowned for 14–18 grammatical cases and negative auxiliary verbs.',
        children: [
          {
            id: 'finnic',
            name: 'Finnic',
            glyph: 'Itämerensuomi',
            speakers: '~6.5M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'uralic',
            extinct: false,
            note: 'Circum-Baltic branch characterized by consonant gradation, vowel harmony, and rich local spatial cases.',
            children: [
              {
                id: 'finnish',
                name: 'Finnish',
                glyph: 'Suomi',
                speakers: '~5.5M',
                status: 'Vital',
                rank: 'Language',
                clade: 'uralic',
                extinct: false,
                note: 'Features 15 productive noun cases, quantitative consonant gradation, and phonemic vowel/consonant length distinctions.'
              },
              {
                id: 'estonian',
                name: 'Estonian',
                glyph: 'Eesti keel',
                speakers: '~1.1M',
                status: 'Vital',
                rank: 'Language',
                clade: 'uralic',
                extinct: false,
                note: 'Rare among world languages for contrasting three distinct phonemic quantity degrees (short, long, overlong).'
              },
              {
                id: 'karelian',
                name: 'Karelian',
                glyph: 'Karjala',
                speakers: '~30K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'uralic',
                extinct: false,
                note: 'Eastern Finnic sibling of Finnish spoken across Karelia and preserving archaic Kalevala runic-song traditions.'
              }
            ]
          },
          {
            id: 'northern-sami',
            name: 'Northern Sámi',
            glyph: 'Davvisámegiella',
            speakers: '~25K',
            status: 'Endangered',
            rank: 'Language',
            clade: 'uralic',
            extinct: false,
            note: 'Most widely spoken Sámi tongue across Sápmi, featuring dual pronouns, complex consonant gradation, and rich reindeer-herding lexicon.'
          },
          {
            id: 'hungarian',
            name: 'Hungarian',
            glyph: 'Magyar',
            speakers: '~13M',
            status: 'Vital',
            rank: 'Language',
            clade: 'uralic',
            extinct: false,
            note: 'Largest Uralic language and Ugric outlier in Central Europe, contrasting definite vs. indefinite verb conjugations and 18 cases.'
          },
          {
            id: 'permic',
            name: 'Permic',
            glyph: 'Коми / Удмурт',
            speakers: '~600K',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'uralic',
            extinct: false,
            note: 'Northeastern European Uralic branch preserving conservative Uralic suffixes alongside Volga-Kama areal innovations.',
            children: [
              {
                id: 'komi',
                name: 'Komi',
                glyph: 'Коми кыв',
                speakers: '~220K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'uralic',
                extinct: false,
                note: 'First Uralic tongue outside Hungary to gain a native alphabet—14th-century Old Permic (Abur) devised by Stephen of Perm.'
              },
              {
                id: 'udmurt',
                name: 'Udmurt',
                glyph: 'Удмурт кыл',
                speakers: '~340K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'uralic',
                extinct: false,
                note: 'Permic language spoken between the Kama and Vyatka rivers, displaying final-syllable stress under Turkic contact.'
              }
            ]
          },
          {
            id: 'nenets',
            name: 'Nenets',
            glyph: 'Ненэцяʼ вада',
            speakers: '~22K',
            status: 'Endangered',
            rank: 'Language',
            clade: 'uralic',
            extinct: false,
            note: 'Primary Samoyedic language of the Eurasian Arctic tundra, contrasting palatalized consonants and marking possession across cases.'
          }
        ]
      },
      {
        id: 'japonic',
        name: 'Japonic',
        glyph: '日本語',
        speakers: '~126M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'japonic',
        extinct: false,
        note: 'Archipelagic family uniting Japanese and the Ryukyuan languages, characterized by SOV syntax, pitch accent, and honorific verbs.',
        children: [
          {
            id: 'old-japanese',
            name: 'Old Japanese',
            glyph: '上代日本語',
            speakers: 'Extinct (~8th c. CE)',
            status: 'Classical / Extinct',
            rank: 'Classical',
            clade: 'japonic',
            extinct: true,
            note: 'Nara-period language of the Man’yōshū anthology written in Man’yōgana phonograms and preserving an eight-vowel system.',
            children: [
              {
                id: 'japanese',
                name: 'Japanese',
                glyph: '日本語',
                speakers: '~125M',
                status: 'Vital',
                rank: 'Language',
                clade: 'japonic',
                extinct: false,
                note: 'Fuses agglutinative verb morphology with a hybrid writing system of Chinese Kanji, Hiragana, and Katakana syllabaries.'
              }
            ]
          },
          {
            id: 'ryukyuan',
            name: 'Ryukyuan',
            glyph: '琉球語',
            speakers: '~1M (largely elderly)',
            status: 'Endangered',
            rank: 'Branch',
            clade: 'japonic',
            extinct: false,
            note: 'Southern archipelagic sister branch of Japanese diverging prior to Old Japanese across Okinawa and Sakishima.',
            children: [
              {
                id: 'okinawan',
                name: 'Okinawan',
                glyph: 'うちなーぐち',
                speakers: '~900K (endangered)',
                status: 'Endangered',
                rank: 'Language',
                clade: 'japonic',
                extinct: false,
                note: 'Historical court tongue of the Ryukyu Kingdom, preserving classical Japonic consonant distinctions lost in Tokyo Japanese.'
              },
              {
                id: 'miyako',
                name: 'Miyako',
                glyph: 'ミャークフツ',
                speakers: '~50K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'japonic',
                extinct: false,
                note: 'Southern Ryukyuan language celebrated by phonologists for syllabic fricative vowels and consonant clusters.'
              }
            ]
          }
        ]
      },
      {
        id: 'koreanic',
        name: 'Koreanic',
        glyph: '한국어',
        speakers: '~82M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'koreanic',
        extinct: false,
        note: 'Compact East Asian family of the Korean Peninsula and Jeju Island featuring honorific speech levels and Hangul featural script.',
        children: [
          {
            id: 'middle-korean',
            name: 'Middle Korean',
            glyph: '중세국어',
            speakers: 'Extinct (~16th c. CE)',
            status: 'Classical / Extinct',
            rank: 'Classical',
            clade: 'koreanic',
            extinct: true,
            note: 'Documented in King Sejong’s 1443 Hangul promulgation (Hunminjeongeum), featuring lexical pitch tones and strict vowel harmony.',
            children: [
              {
                id: 'korean',
                name: 'Korean',
                glyph: '한국어',
                speakers: '~81M',
                status: 'Vital',
                rank: 'Language',
                clade: 'koreanic',
                extinct: false,
                note: 'Written in scientific featural Hangul blocks, pairing agglutinative topic-comment grammar with a three-way lax/tense/aspirated stop contrast.'
              }
            ]
          },
          {
            id: 'jeju',
            name: 'Jeju',
            glyph: '제줏말',
            speakers: '~5K fluent',
            status: 'Endangered',
            rank: 'Language',
            clade: 'koreanic',
            extinct: false,
            note: 'Divergent insular sibling of mainland Korean retaining the archaic Middle Korean vowel ㆍ (arae-a) and unique verb endings.'
          }
        ]
      },
      {
        id: 'austroasiatic',
        name: 'Austroasiatic',
        glyph: 'ភាសាខ្មែរ / Tiếng Việt',
        speakers: '~117M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'austroasiatic',
        extinct: false,
        note: 'Ancient mainland Southeast Asian and eastern Indian substrate family spanning sesquisyllabic Mon-Khmer and agglutinative Munda tongues.',
        children: [
          {
            id: 'vietnamese',
            name: 'Vietnamese',
            glyph: 'Tiếng Việt',
            speakers: '~85M',
            status: 'Vital',
            rank: 'Language',
            clade: 'austroasiatic',
            extinct: false,
            note: 'Monosyllabic six-tone Vietic tongue written in Latin Quốc Ngữ, relexified over a millennium of Sinitic contact.'
          },
          {
            id: 'khmer',
            name: 'Khmer',
            glyph: 'ភាសាខ្មែរ',
            speakers: '~16M',
            status: 'Vital',
            rank: 'Language',
            clade: 'austroasiatic',
            extinct: false,
            note: 'Cambodia’s untonal Mon-Khmer language of Angkor inscriptions, contrasting vowel series and preserving rich infix morphology.'
          },
          {
            id: 'mon',
            name: 'Mon',
            glyph: 'ဘာသာမန်',
            speakers: '~850K',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'austroasiatic',
            extinct: false,
            note: 'Ancient Dvaravati civilization language whose Pallava-derived script transmitted literacy to the Burmese kingdom.'
          },
          {
            id: 'santali',
            name: 'Santali (Munda)',
            glyph: 'ᱥᱟᱱᱛᱟᱲᱤ',
            speakers: '~7.6M',
            status: 'Vital',
            rank: 'Language',
            clade: 'austroasiatic',
            extinct: false,
            note: 'Largest Munda language of eastern India written in Ol Chiki, showing SOV polysynthetic verbs shaped by Indic and Dravidian contact.'
          },
          {
            id: 'khasi',
            name: 'Khasi',
            glyph: 'Ka Ktien Khasi',
            speakers: '~1.4M',
            status: 'Vital',
            rank: 'Language',
            clade: 'austroasiatic',
            extinct: false,
            note: 'Matrilineal Meghalaya Plateau island of Austroasiatic speech surrounded by Indo-Aryan and Tibeto-Burman neighbors.'
          }
        ]
      },
      {
        id: 'kra-dai',
        name: 'Kra-Dai',
        glyph: 'ไทย / ລາວ',
        speakers: '~93M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'kra-dai',
        extinct: false,
        note: 'Tonal SVO family originating in southern China and expanding across Mainland Southeast Asia, historically linked via deep contact to Austronesian.',
        children: [
          {
            id: 'thai',
            name: 'Thai',
            glyph: 'ไทย',
            speakers: '~61M',
            status: 'Vital',
            rank: 'Language',
            clade: 'kra-dai',
            extinct: false,
            note: 'Southwestern Tai national tongue of Thailand blending five-tone analytic syntax with Pali-Sanskrit royal lexicon and Sukhothai script.'
          },
          {
            id: 'lao',
            name: 'Lao',
            glyph: 'ພາສາລາວ',
            speakers: '~30M',
            status: 'Vital',
            rank: 'Language',
            clade: 'kra-dai',
            extinct: false,
            note: 'Tonal Mekong River Tai language sharing deep mutual intelligibility with Isan and written in a rounded Brahmi-derived abugida.'
          },
          {
            id: 'shan',
            name: 'Shan',
            glyph: 'လိၵ်ႈတႆး',
            speakers: '~3.3M',
            status: 'Vital',
            rank: 'Language',
            clade: 'kra-dai',
            extinct: false,
            note: 'Northwestern Tai language of Myanmar’s Shan State written in a circular Myanmar-derived script with explicit tone marks.'
          },
          {
            id: 'zhuang',
            name: 'Zhuang',
            glyph: 'Vahcuengh',
            speakers: '~18M',
            status: 'Vital',
            rank: 'Language',
            clade: 'kra-dai',
            extinct: false,
            note: 'Largest Northern/Central Tai cluster in Guangxi, historically written in logographic Sawndip characters alongside modern Latin orthography.'
          }
        ]
      },
      {
        id: 'indigenous-americas',
        name: 'Indigenous Americas',
        glyph: 'Runasimi / ᏣᎳᎩ',
        speakers: '~25M',
        status: 'Vulnerable',
        rank: 'Macro-Family',
        clade: 'americas',
        extinct: false,
        note: 'Spans dozens of genetically distinct families across the Americas, prized for polysynthetic verbs, evidentiality, and indigenous scripts.',
        children: [
          {
            id: 'quechua',
            name: 'Quechua',
            glyph: 'Runasimi',
            speakers: '~8M',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Quechuan family flagship and Inca Empire lingua franca across the Andes, featuring agglutinative evidential suffixes and inclusive/exclusive plurals.'
          },
          {
            id: 'aymara',
            name: 'Aymara',
            glyph: 'Aymar aru',
            speakers: '~2.2M',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Aymaran family anchor of the Altiplano famous for spatializing the past in front of the speaker and the unseen future behind.'
          },
          {
            id: 'nahuatl',
            name: 'Nahuatl',
            glyph: 'Nāhuatl',
            speakers: '~1.7M',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Uto-Aztecan language of the Mexica empire, donating "chocolate", "tomato", and "coyote" worldwide via polysynthetic noun incorporation.'
          },
          {
            id: 'mayan',
            name: 'Mayan',
            glyph: "Maaya t'aan",
            speakers: '~6.5M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'americas',
            extinct: false,
            note: 'Mesoamerican family spanning logosyllabic Classic Maya monuments and over thirty living ergative languages with ejective stops.',
            children: [
              {
                id: 'classical-maya',
                name: 'Classical Maya',
                glyph: "Maya'",
                speakers: 'Extinct (~10th c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'americas',
                extinct: true,
                note: 'Ch’olan prestige language carved onto stelae and bark-paper codices in Mesoamerica’s most complete logosyllabic script.'
              },
              {
                id: 'yucatec-maya',
                name: 'Yucatec Maya',
                glyph: "Maaya t'aan",
                speakers: '~800K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Northern Mayan lowland tongue notable for developing contrastive lexical tone and split-ergative aspectual alignment.'
              },
              {
                id: 'kiche',
                name: "K'iche'",
                glyph: "K'iche'",
                speakers: '~1.1M',
                status: 'Vital',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Most populous Mayan language of the Guatemalan highlands and original tongue of the mythic Popol Vuh.'
              }
            ]
          },
          {
            id: 'zapotec',
            name: 'Zapotec',
            glyph: 'Diidxazá',
            speakers: '~500K',
            status: 'Vulnerable',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Oto-Manguean cluster of Oaxaca boasting 2,500-year-old Monte Albán inscriptions, VSO syntax, and intricate lexical tones.'
          },
          {
            id: 'na-dene',
            name: 'Na-Dene',
            glyph: 'Diné Bizaad',
            speakers: '~200K',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'americas',
            extinct: false,
            note: 'Athabaskan-Eyak-Tlingit family spanning Alaska to the US Southwest, famed for complex prefixal verb templates and classificatory stems.',
            children: [
              {
                id: 'navajo',
                name: 'Navajo',
                glyph: 'Diné Bizaad',
                speakers: '~170K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Largest Indigenous language north of Mexico, featuring tone, nasalized vowels, animacy hierarchies, and WWII Code Talker fame.'
              },
              {
                id: 'apache',
                name: 'Western Apache',
                glyph: "Ndee biyáti'",
                speakers: '~14K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Southern Athabaskan sister of Navajo sharing polysynthetic verb prefixes and deeply place-anchored oral storytelling.'
              }
            ]
          },
          {
            id: 'iroquoian',
            name: 'Iroquoian',
            glyph: 'ᏣᎳᎩ',
            speakers: '~18K',
            status: 'Endangered',
            rank: 'Branch',
            clade: 'americas',
            extinct: false,
            note: 'Polysynthetic North American family lacking bilabial stops (m/p/b) in core vocabulary and tracking pronominal relationships on verbs.',
            children: [
              {
                id: 'cherokee',
                name: 'Cherokee',
                glyph: 'ᏣᎳᎩ',
                speakers: '~2K fluent',
                status: 'Endangered',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Southern Iroquoian language uniquely propelled to rapid 19th-century literacy by Sequoyah’s 85-character indigenous syllabary.'
              },
              {
                id: 'mohawk',
                name: 'Mohawk',
                glyph: "Kanien'kéha",
                speakers: '~3.5K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Northern Iroquoian Haudenosaunee tongue employing extensive noun incorporation and dual/plural verb morphology.'
              }
            ]
          },
          {
            id: 'lakota',
            name: 'Lakota',
            glyph: 'Lakȟótiyapi',
            speakers: '~2K',
            status: 'Endangered',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Siouan Plains language distinguishing active vs. stative verbs and gendered sentence-final evidential particles.'
          },
          {
            id: 'algic',
            name: 'Algic (Algonquian)',
            glyph: 'ᓀᐦᐃᔭᐍᐏᐣ',
            speakers: '~150K',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'americas',
            extinct: false,
            note: 'Boreal and Plains North American family famed for proximate vs. obviative third-person tracking and animate/inanimate noun genders.',
            children: [
              {
                id: 'cree',
                name: 'Cree',
                glyph: 'ᓀᐦᐃᔭᐍᐏᐣ',
                speakers: '~96K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Canada’s largest Indigenous dialect continuum, widely written in geometric Canadian Aboriginal Syllabics where rotation encodes vowels.'
              },
              {
                id: 'ojibwe',
                name: 'Ojibwe',
                glyph: 'ᐊᓂᔑᓈᐯᒧᐎᓐ',
                speakers: '~50K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Anishinaabemowin, a central Great Lakes Algonquian language showcasing direct/inverse verb alignment and syllabic literacy.'
              }
            ]
          },
          {
            id: 'eskimo-aleut',
            name: 'Eskimo-Aleut',
            glyph: 'ᐃᓄᒃᑎᑐᑦ',
            speakers: '~105K',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'americas',
            extinct: false,
            note: 'Circumpolar family stretching from Chukotka to Greenland, celebrated for textbook polysynthesis packing whole sentences into single words.',
            children: [
              {
                id: 'inuktitut',
                name: 'Inuktitut',
                glyph: 'ᐃᓄᒃᑎᑐᑦ',
                speakers: '~40K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Eastern Canadian Inuit language co-official in Nunavut, written in Qaniujaaqpait syllabics and ergative polysynthetic morphology.'
              },
              {
                id: 'kalaallisut',
                name: 'Greenlandic (Kalaallisut)',
                glyph: 'Kalaallisut',
                speakers: '~57K',
                status: 'Vital',
                rank: 'Language',
                clade: 'americas',
                extinct: false,
                note: 'Official national language of Greenland, thriving across education and media with rich recursive derivational suffixes.'
              }
            ]
          },
          {
            id: 'guarani',
            name: 'Guarani',
            glyph: "Avañe'ẽ",
            speakers: '~6.5M',
            status: 'Vital',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Tupian family flagship and co-official majority tongue of Paraguay, noted for spreading nasalization harmony across entire words.'
          },
          {
            id: 'mapudungun',
            name: 'Mapudungun',
            glyph: 'Mapudungun',
            speakers: '~260K',
            status: 'Endangered',
            rank: 'Language',
            clade: 'americas',
            extinct: false,
            note: 'Araucanian family/isolate of southern Chile and Argentina featuring dual number, inverse voice, and rich nominal compounding.'
          }
        ]
      },
      {
        id: 'australian-papuan',
        name: 'Australian & Papuan',
        glyph: 'Wangka / Tok Pisin',
        speakers: '~8.5M',
        status: 'Vital',
        rank: 'Macro-Family',
        clade: 'pacific',
        extinct: false,
        note: 'Encompasses Pama-Nyungan across Australia alongside hundreds of deeply diverse Papuan families and Melanesian contact languages.',
        children: [
          {
            id: 'pama-nyungan',
            name: 'Pama-Nyungan',
            glyph: 'Pama-Nyungan',
            speakers: '~45K',
            status: 'Endangered',
            rank: 'Branch',
            clade: 'pacific',
            extinct: false,
            note: 'Largest Australian family covering 90% of the continent, characterized by exclusively suffixing grammar, split ergativity, and avoidance registers.',
            children: [
              {
                id: 'warlpiri',
                name: 'Warlpiri',
                glyph: 'Warlpiri',
                speakers: '~3K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Central Desert Pama-Nyungan tongue famous in syntactic theory for completely free non-configurational word order.'
              },
              {
                id: 'pitjantjatjara',
                name: 'Pitjantjatjara',
                glyph: 'Pitjantjatjara',
                speakers: '~3.5K',
                status: 'Endangered',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Western Desert dialect spoken around Uluru, taught in bilingual community schools and rich in kinship-indexed pronouns.'
              },
              {
                id: 'gamilaraay',
                name: 'Gamilaraay',
                glyph: 'Gamilaraay',
                speakers: 'Revitalizing (<500)',
                status: 'Endangered',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Southeastern Australian Pama-Nyungan tongue actively reclaimed across New South Wales via historical grammars and school programs.'
              },
              {
                id: 'yolngu-matha',
                name: 'Yolŋu Matha',
                glyph: 'Yolŋu Matha',
                speakers: '~4.5K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Northeastern Arnhem Land Pama-Nyungan enclave surrounded by non-Pama-Nyungan neighbors, sustaining clan-linked exogamous multilingualism.'
              },
              {
                id: 'guugu-yimithirr',
                name: 'Guugu Yimithirr',
                glyph: 'Guugu Yimithirr',
                speakers: '~780',
                status: 'Endangered',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Cape York tongue that gave English "kangaroo" and reshaped cognitive science by navigating space strictly via cardinal compass directions.'
              }
            ]
          },
          {
            id: 'papuan',
            name: 'Papuan & New Guinea',
            glyph: 'Enga / Dani',
            speakers: '~8.5M',
            status: 'Vital',
            rank: 'Branch',
            clade: 'pacific',
            extinct: false,
            note: 'The world’s densest linguistic mosaic—over 800 languages across dozens of Papuan families plus national creole bridges.',
            children: [
              {
                id: 'enga',
                name: 'Enga',
                glyph: 'Enga',
                speakers: '~230K',
                status: 'Vital',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Papua New Guinea’s largest indigenous Trans-New Guinea tongue, exhibiting switch-reference clause chaining and evidential verb suffixes.'
              },
              {
                id: 'dani',
                name: 'Dani (Grand Valley)',
                glyph: 'Dani',
                speakers: '~270K',
                status: 'Vital',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Highland Trans-New Guinea language of West Papua famous in perceptual anthropology for its two basic macro-color terms.'
              },
              {
                id: 'tok-pisin',
                name: 'Tok Pisin',
                glyph: 'Tok Pisin',
                speakers: '~5M',
                status: 'Vital',
                rank: 'Language',
                clade: 'pacific',
                extinct: false,
                note: 'Papua New Guinea’s national English-lexified creole, fusing Pacific plantation vocabularies with Oceanic-Papuan inclusive pronouns and transitivity (-im).'
              }
            ]
          }
        ]
      },
      {
        id: 'isolates-ancient',
        name: 'Isolates & Ancient Mysteries',
        glyph: '𒅴𒂠 / Euskara',
        speakers: '~900K (living)',
        status: 'Vulnerable',
        rank: 'Macro-Family',
        clade: 'isolate',
        extinct: false,
        note: 'Lineages with no demonstrably proven genetic kin—spanning surviving pre-expansion islands and the earliest written scripts on Earth.',
        children: [
          {
            id: 'living-isolates',
            name: 'Living Isolates',
            glyph: 'Euskara',
            speakers: '~900K',
            status: 'Vulnerable',
            rank: 'Branch',
            clade: 'isolate',
            extinct: false,
            note: 'Modern orphan languages preserving unique typological traits predating surrounding agricultural and imperial expansions.',
            children: [
              {
                id: 'basque',
                name: 'Basque',
                glyph: 'Euskara',
                speakers: '~750K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Western Europe’s sole surviving pre-Indo-European tongue, exhibiting ergative-absolutive alignment and polypersonal auxiliary verbs.'
              },
              {
                id: 'ainu',
                name: 'Ainu',
                glyph: 'アイヌ・イタㇰ',
                speakers: 'Critically Endangered (<100)',
                status: 'Endangered',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Indigenous polysynthetic isolate of Hokkaidō and Sakhalin possessing noun incorporation, four-part number prefixes, and Yukar epics.'
              },
              {
                id: 'burushaski',
                name: 'Burushaski',
                glyph: 'بروشسکی',
                speakers: '~130K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Karakoram isolate of Hunza and Nagar featuring four noun classes and complex polypersonal verb agreement.'
              },
              {
                id: 'nivkh',
                name: 'Nivkh',
                glyph: 'Нивхгу диф',
                speakers: '~200',
                status: 'Endangered',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Amur estuary and Sakhalin Paleosiberian isolate renowned for 26 semantic numeral classes and initial consonant alternations.'
              },
              {
                id: 'piraha',
                name: 'Pirahã',
                glyph: "Hi'aiti'ihi",
                speakers: '~800',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Sole survivor of the Amazonian Mura lineage, central to linguistic debates over recursion, whistle-speech, and numeral absence.'
              },
              {
                id: 'hadza',
                name: 'Hadza',
                glyph: 'Hadzane',
                speakers: '~1.2K',
                status: 'Vulnerable',
                rank: 'Language',
                clade: 'isolate',
                extinct: false,
                note: 'Tanzanian hunter-gatherer click isolate genetically unrelated to Southern African Khoisan families despite shared click phonemes.'
              }
            ]
          },
          {
            id: 'ancient-isolates',
            name: 'Ancient Isolates & Unclassified',
            glyph: '𒅴𒂠',
            speakers: 'Extinct',
            status: 'Classical / Extinct',
            rank: 'Branch',
            clade: 'isolate',
            extinct: true,
            note: 'Extinct ancient Near Eastern and Mediterranean isolates, including humanity’s oldest written tongue and undeciphered scripts.',
            children: [
              {
                id: 'sumerian',
                name: 'Sumerian',
                glyph: '𒅴𒂠',
                speakers: 'Extinct (~2000 BCE, lit. to 1st c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'isolate',
                extinct: true,
                note: 'Earliest attested written language (~3200 BCE), birthing wedge-shaped cuneiform in southern Mesopotamia with agglutinative ergative grammar.'
              },
              {
                id: 'elamite',
                name: 'Elamite',
                glyph: '𒄩𒆗𒋾',
                speakers: 'Extinct (~4th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'isolate',
                extinct: true,
                note: 'Ancient Iranian plateau administrative isolate co-inscribed alongside Old Persian and Akkadian on Achaemenid royal monuments.'
              },
              {
                id: 'hurrian',
                name: 'Hurrian',
                glyph: '𒄷𒌨𒊑',
                speakers: 'Extinct (~11th c. BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'isolate',
                extinct: true,
                note: 'Agglutinative ergative tongue of the Mitanni kingdom (related only to Urartian), famed for the world’s oldest notated hymn at Ugarit.'
              },
              {
                id: 'etruscan',
                name: 'Etruscan',
                glyph: '𐌓𐌀𐌔𐌍𐌀',
                speakers: 'Extinct (~1st c. CE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'isolate',
                extinct: true,
                note: 'Pre-Roman Tyrsenian tongue of Tuscany that mediated the Greek alphabet to Rome and seeded Latin words like "persona".'
              },
              {
                id: 'minoan',
                name: 'Minoan (Linear A)',
                glyph: '𐙂𐘁',
                speakers: 'Extinct (~1450 BCE)',
                status: 'Classical / Extinct',
                rank: 'Classical',
                clade: 'isolate',
                extinct: true,
                note: 'Unclassified Bronze Age language of Minoan Crete recorded in still-undeciphered Linear A tablets and the Phaistos Disc.'
              }
            ]
          }
        ]
      }
    ]
  },
  crossLinks: [
    {
      source: 'sanskrit',
      target: 'javanese',
      label: 'Kawi literary lexicon & Old Javanese Brahmi-derived script',
      kind: 'lexical'
    },
    {
      source: 'sanskrit',
      target: 'thai',
      label: 'Pali-Sanskrit royal/Buddhist stratum & Indic abugida',
      kind: 'script'
    },
    {
      source: 'arabic',
      target: 'persian',
      label: 'Perso-Arabic abjad & post-7th c. scholarly lexicon',
      kind: 'script'
    },
    {
      source: 'arabic',
      target: 'spanish',
      label: 'Al-Andalus contact (~4,000 Andalusi Arabic loanwords)',
      kind: 'lexical'
    },
    {
      source: 'arabic',
      target: 'swahili',
      label: 'Indian Ocean trade & coastal Swahili lexical stratum',
      kind: 'lexical'
    },
    {
      source: 'french',
      target: 'english',
      label: 'Post-1066 Norman French superstrate reshaping English lexis',
      kind: 'lexical'
    },
    {
      source: 'latin',
      target: 'english',
      label: 'Ecclesiastical, legal & Renaissance Latin terminology',
      kind: 'lexical'
    },
    {
      source: 'old-chinese',
      target: 'japanese',
      label: 'Kanji logographs & Sino-Japanese (On-yomi) vocabulary',
      kind: 'script'
    },
    {
      source: 'old-chinese',
      target: 'korean',
      label: 'Hanja literary script & Sino-Korean vocabulary layer',
      kind: 'lexical'
    },
    {
      source: 'romanian',
      target: 'bulgarian',
      label: 'Balkan Sprachbund: suffixed articles & infinitive loss',
      kind: 'sprachbund'
    }
  ],
  tour: [
    'sumerian',
    'ancient-egyptian',
    'sanskrit',
    'tamil',
    'old-chinese',
    'swahili',
    'maori',
    'cherokee'
  ]
};

  HC.data.WORLD_LANGUAGES = WORLD_LANGUAGES;
})();
