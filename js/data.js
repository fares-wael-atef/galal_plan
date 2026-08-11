// ============================================================
// GALAL PLAN — Data Layer  (with calories & protein per 100g)
// ============================================================

// ─────────────────────────────────────────
// i18n strings
// ─────────────────────────────────────────
const STRINGS = {
  en: {
    site_name:         'Galal Plan',
    lang_switch:       'AR',
    hero_tag:          'Meal Alternatives Tool',
    hero_title_1:      'Find the Best',
    hero_title_2:      'Alternative for You',
    hero_sub:          'Enter your assigned food and amount — instantly see every swap with the same calories and protein.',
    step1_label:       'Step 1 — Choose Category',
    step2_label:       'Step 2 — Your Assigned Food & Amount',
    cat_carb_main:     'Carbohydrates',
    cat_carb_sub:      'Rice, Bread, Pasta, Potatoes…',
    cat_prot_main:     'Proteins',
    cat_prot_sub:      'Chicken, Meat, Fish, Eggs…',
    lbl_food:          'Your assigned food',
    lbl_amount:        'Amount assigned',
    lbl_unit:          'Unit',
    calc_btn:          'Show Alternatives',
    results_title:     'Your Alternatives',
    same_tag:          'Your food',
    carb_note:         'Carbohydrates: weigh BEFORE cooking. Amounts calculated to match the same calories.',
    prot_note:         'Proteins: weigh AFTER cooking. Amounts calculated to match the same protein.',
    placeholder_title: 'Your alternatives will appear here',
    placeholder_sub:   'Select a category, choose your food, enter the amount, then tap "Show Alternatives".',
    count_label:       'alternatives found',
    source_label:      'Equivalent to',
    source_macros:     'Your food provides',
    group_grain:       'Grains & Cereals',
    group_pasta:       'Pasta & Noodles',
    group_bread:       'Bread & Wraps',
    group_potato:      'Potatoes',
    group_snack:       'Snack Carbs',
    group_legume:      'Legumes & Beans',
    group_poultry:     'Poultry',
    group_meat:        'Red Meat & Offal',
    group_fish:        'Fish & Seafood',
    group_eggs:        'Eggs',
    group_dairy:       'Dairy',
    group_plant:       'Plant Protein',
    unit_g:            'g',
    unit_slices:       'slices',
    unit_pieces:       'pieces',
    unit_eggs:         'eggs',
    unit_whites:       'whites',
    note_uncooked:     'Before cooking',
    note_cooked:       'After cooking',
    cal_label:         'kcal',
    pro_label:         'g protein',
    lbl_match_by:      'Match alternatives by',
    lbl_match_cal:     'Same Calories',
    lbl_match_pro:     'Same Protein',
    note_match_cal:    'Amounts calculated to give you the same calories as your assigned food.',
    note_match_pro:    'Amounts calculated to give you the same protein as your assigned food.',
    footer:            'Galal Plan · Meal Alternatives Tool · All rights reserved',
    no_food_sel:       'Please select a food first.',
    no_amount:         'Please enter a valid amount.',
    select_placeholder:'— Select food —',
  },
  ar: {
    site_name:         'خطة جلال',
    lang_switch:       'EN',
    hero_tag:          'أداة بدائل الوجبات',
    hero_title_1:      'اكتشف أفضل',
    hero_title_2:      'البديل المناسب لك',
    hero_sub:          'أدخل الأكل والكمية المحددة لك — شوف فوراً كل البدائل بنفس السعرات والبروتين.',
    step1_label:       'الخطوة 1 — اختر الفئة',
    step2_label:       'الخطوة 2 — الأكل والكمية المحددة لك',
    cat_carb_main:     'الكربوهيدرات',
    cat_carb_sub:      'رز، خبز، مكرونة، بطاطس…',
    cat_prot_main:     'البروتينات',
    cat_prot_sub:      'فراخ، لحمة، سمك، بيض…',
    lbl_food:          'الأكل المحدد لك',
    lbl_amount:        'الكمية المحددة',
    lbl_unit:          'الوحدة',
    calc_btn:          'اعرض البدائل',
    results_title:     'البدائل المتاحة لك',
    same_tag:          'أكلك الأصلي',
    carb_note:         'الكربوهيدرات: اتزنها قبل الطبخ. الكميات محسوبة بنفس السعرات.',
    prot_note:         'البروتين: اتزنه بعد الطبخ. الكميات محسوبة بنفس البروتين.',
    placeholder_title: 'البدائل هتظهر هنا',
    placeholder_sub:   'اختر الفئة، حدد أكلك، أدخل الكمية، ثم اضغط "اعرض البدائل".',
    count_label:       'بديل متاح',
    source_label:      'يعادل',
    source_macros:     'أكلك يحتوي على',
    group_grain:       'حبوب وبذور',
    group_pasta:       'مكرونة ونودلز',
    group_bread:       'خبز وتورتيلا',
    group_potato:      'بطاطس',
    group_snack:       'سناك كاربو',
    group_legume:      'بقوليات',
    group_poultry:     'دواجن',
    group_meat:        'لحوم حمراء',
    group_fish:        'أسماك ومأكولات بحرية',
    group_eggs:        'بيض',
    group_dairy:       'منتجات ألبان',
    group_plant:       'بروتين نباتي',
    unit_g:            'جرام',
    unit_slices:       'شريحة',
    unit_pieces:       'قطعة',
    unit_eggs:         'بيضة',
    unit_whites:       'بياض',
    note_uncooked:     'قبل الطبخ',
    note_cooked:       'بعد الطبخ',
    cal_label:         'سعر حراري',
    pro_label:         'جرام بروتين',
    lbl_match_by:      'طابق البدائل حسب',
    lbl_match_cal:     'نفس السعرات',
    lbl_match_pro:     'نفس البروتين',
    note_match_cal:    'الكميات محسوبة عشان تودلك نفس السعرات بتاعت أكلك الأصلي.',
    note_match_pro:    'الكميات محسوبة عشان تودلك نفس البروتين بتاعت أكلك الأصلي.',
    footer:            'خطة جلال · أداة بدائل الوجبات · جميع الحقوق محفوظة',
    no_food_sel:       'من فضلك اختر الأكل أولاً.',
    no_amount:         'من فضلك أدخل كمية صحيحة.',
    select_placeholder:'— اختر الأكل —',
  }
};

// ─────────────────────────────────────────
// CARB ALTERNATIVES
//
// cal = kcal per 100g (uncooked, unless noted)
// pro = protein grams per 100g
// gpu = grams per display-unit (for non-gram units only)
//       e.g. 1 slice toast ≈ 28g  →  gpu: 28
// unit = 'g' | 'slices' | 'pieces'
// cat  = category key
// ─────────────────────────────────────────
const CARB_ALTS = [
  // GRAINS
  { id:'white_rice',      en:'White Rice',               ar:'رز أبيض',              cal:365, pro:7,  unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'brown_rice',      en:'Brown Rice',               ar:'رز بني',               cal:370, pro:8,  unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'basmati_rice',    en:'Basmati Rice',             ar:'رز بسمتي',             cal:360, pro:7,  unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'oats',            en:'Oats',                     ar:'شوفان',                cal:389, pro:17, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'freekeh',         en:'Freekeh',                  ar:'فريك',                 cal:345, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'bulgur',          en:'Bulgur',                   ar:'برغل',                 cal:342, pro:12, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'couscous',        en:'Couscous',                 ar:'كسكسي',                cal:376, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'barley',          en:'Barley',                   ar:'شعير',                 cal:354, pro:12, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'millet',          en:'Millet',                   ar:'دخن',                  cal:378, pro:11, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'buckwheat',       en:'Buckwheat',                ar:'حنطة سوداء',           cal:343, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'amaranth',        en:'Amaranth',                 ar:'أمارانث',              cal:371, pro:14, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'semolina',        en:'Semolina',                 ar:'سميد',                 cal:360, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'corn_flour',      en:'Corn Flour',               ar:'دقيق الذرة',           cal:365, pro:7,  unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'rice_flour',      en:'Rice Flour',               ar:'دقيق الأرز',           cal:366, pro:6,  unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'ww_flour',        en:'Whole Wheat Flour',        ar:'دقيق القمح الكامل',    cal:340, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  { id:'oat_flour',       en:'Oat Flour',                ar:'دقيق الشوفان',         cal:404, pro:15, unit:'g',      gpu:1,   note:'uncooked', cat:'grain'  },
  // PASTA & NOODLES
  { id:'pasta',           en:'Pasta',                    ar:'مكرونة',               cal:371, pro:13, unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'rice_noodles',    en:'Rice Noodles',             ar:'نودلز الأرز',          cal:364, pro:6,  unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'wheat_noodles',   en:'Wheat Noodles',            ar:'نودلز القمح',          cal:338, pro:12, unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'lentil_pasta',    en:'Lentil Pasta',             ar:'مكرونة العدس',         cal:350, pro:14, unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'chickpea_pasta',  en:'Chickpea Pasta',           ar:'مكرونة الحمص',         cal:355, pro:20, unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'corn_pasta',      en:'Corn Pasta',               ar:'مكرونة الذرة',         cal:370, pro:8,  unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  { id:'rice_pasta',      en:'Rice Pasta',               ar:'مكرونة الأرز',         cal:363, pro:6,  unit:'g',      gpu:1,   note:'uncooked', cat:'pasta'  },
  // BREAD & WRAPS
  { id:'brown_toast',     en:'Brown Toast',              ar:'توست بني',             cal:252, pro:9,  unit:'slices', gpu:28,  note:'',         cat:'bread'  },
  { id:'ww_bread',        en:'Whole Wheat Bread',        ar:'خبز القمح الكامل',     cal:247, pro:9,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'oat_bread',       en:'Oat Bread',                ar:'خبز الشوفان',          cal:268, pro:10, unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'barley_bread',    en:'Barley Bread',             ar:'خبز الشعير',           cal:250, pro:8,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'corn_bread',      en:'Corn Bread',               ar:'خبز الذرة',            cal:224, pro:6,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'rye_bread',       en:'Rye Bread',                ar:'خبز الجاودار',         cal:259, pro:9,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'sourdough',       en:'Sourdough Bread',          ar:'خبز الساور دو',        cal:247, pro:8,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'ww_tortilla',     en:'Whole Wheat Tortilla',     ar:'تورتيلا القمح الكامل', cal:296, pro:9,  unit:'pieces', gpu:50,  note:'',         cat:'bread'  },
  { id:'corn_tortilla',   en:'Corn Tortilla',            ar:'تورتيلا الذرة',        cal:231, pro:6,  unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  { id:'ww_crackers',     en:'Whole Wheat Crackers',     ar:'كراكرز القمح الكامل',  cal:400, pro:10, unit:'g',      gpu:1,   note:'',         cat:'bread'  },
  // POTATOES
  { id:'potatoes',        en:'Potatoes',                 ar:'بطاطس',                cal:77,  pro:2,  unit:'g',      gpu:1,   note:'uncooked', cat:'potato' },
  { id:'sweet_potatoes',  en:'Sweet Potatoes',           ar:'بطاطا حلوة',           cal:86,  pro:2,  unit:'g',      gpu:1,   note:'uncooked', cat:'potato' },
  // SNACK CARBS
  { id:'rice_cakes',      en:'Rice Cakes',               ar:'رايز كيك',             cal:387, pro:8,  unit:'pieces', gpu:10,  note:'',         cat:'snack'  },
  { id:'popcorn',         en:'Popcorn (plain)',          ar:'فشار (سادة)',           cal:375, pro:11, unit:'g',      gpu:1,   note:'',         cat:'snack'  },
  // LEGUMES
  { id:'lentils',         en:'Lentils',                  ar:'عدس',                  cal:352, pro:25, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'red_lentils',     en:'Red Lentils',              ar:'عدس أحمر',             cal:352, pro:26, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'chickpeas',       en:'Chickpeas',                ar:'حمص',                  cal:378, pro:20, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'fava_beans',      en:'Fava Beans',               ar:'فول',                  cal:341, pro:26, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'red_beans',       en:'Red Kidney Beans',         ar:'فاصوليا حمراء',        cal:337, pro:24, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'white_beans',     en:'White Beans',              ar:'فاصوليا بيضاء',        cal:333, pro:24, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'black_beans',     en:'Black Beans',              ar:'فاصوليا سوداء',        cal:341, pro:22, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'black_eyed_peas', en:'Black-Eyed Peas',          ar:'لوبيا',                cal:336, pro:24, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'dried_peas',      en:'Dried Peas',               ar:'بازلاء مجففة',         cal:342, pro:24, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'soybeans',        en:'Soybeans',                 ar:'فول الصويا',           cal:446, pro:36, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'pinto_beans',     en:'Pinto Beans',              ar:'فاصوليا بينتو',        cal:347, pro:21, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
  { id:'cannellini',      en:'Cannellini Beans',         ar:'فاصوليا كانيليني',     cal:333, pro:24, unit:'g',      gpu:1,   note:'uncooked', cat:'legume' },
];

// ─────────────────────────────────────────
// PROTEIN ALTERNATIVES
//
// cal = kcal per 100g cooked
// pro = protein grams per 100g cooked
// gpu = grams per display-unit (for eggs)
// ─────────────────────────────────────────
const PROT_ALTS = [
  // POULTRY
  { id:'chicken_breast',   en:'Chicken Breast',                ar:'صدر دجاج',                  cal:165, pro:31, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'chicken_thighs',   en:'Chicken Thighs (skinless)',     ar:'أوراك دجاج منزوعة الجلد',   cal:209, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'turkey_breast',    en:'Turkey Breast',                 ar:'صدر تركي',                  cal:157, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'chicken_liver',    en:'Chicken Liver',                 ar:'كبدة دجاج',                 cal:172, pro:25, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'chicken_hearts',   en:'Chicken Hearts',                ar:'قلوب دجاج',                 cal:185, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'chicken_gizzard',  en:'Chicken Gizzard',               ar:'قوانص دجاج',                cal:154, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  { id:'pigeon',           en:'Pigeon',                        ar:'حمام',                      cal:200, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'poultry' },
  // RED MEAT
  { id:'lean_beef',        en:'Lean Beef',                     ar:'لحم بقري قليل الدهون',      cal:218, pro:28, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'beef_steak',       en:'Lean Beef Steak',               ar:'ستيك بقري قليل الدهون',     cal:207, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'veal',             en:'Veal',                          ar:'لحم بتلو',                  cal:196, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'ground_beef',      en:'Lean Ground Beef',              ar:'لحم مفروم قليل الدهون',     cal:215, pro:27, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'roast_beef',       en:'Roast Beef (lean)',             ar:'روست بيف',                  cal:207, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'lamb',             en:'Lamb (lean cuts)',              ar:'لحم ضأن قليل الدهون',       cal:217, pro:25, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'goat',             en:'Goat Meat',                     ar:'لحم ماعز',                  cal:143, pro:27, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'rabbit',           en:'Rabbit',                        ar:'لحم أرنب',                  cal:197, pro:29, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'beef_liver',       en:'Beef Liver',                    ar:'كبدة بقري',                 cal:175, pro:27, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'lamb_liver',       en:'Lamb Liver',                    ar:'كبدة ضأن',                  cal:168, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  { id:'beef_kidney',      en:'Beef Kidney',                   ar:'كلاوي بقري',                cal:148, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'meat'    },
  // FISH & SEAFOOD
  { id:'salmon',           en:'Salmon',                        ar:'سلمون',                     cal:208, pro:28, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'shrimp',           en:'Shrimp',                        ar:'جمبري',                     cal:99,  pro:24, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'tilapia',          en:'Tilapia',                       ar:'سمك بلطي',                  cal:128, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'tuna_canned',      en:'Tuna (canned in water)',        ar:'تونة (معلبة بالماء)',        cal:116, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'tuna_fresh',       en:'Fresh Tuna',                    ar:'تونة طازجة',                cal:144, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'mullet',           en:'Mullet (Bouri)',                ar:'بوري',                      cal:148, pro:25, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'mackerel',         en:'Mackerel',                      ar:'ماكريل',                    cal:205, pro:19, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'sardine',          en:'Sardine',                       ar:'سردين',                     cal:208, pro:25, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'sea_bass',         en:'Sea Bass (Qarous)',             ar:'قاروص',                     cal:124, pro:24, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'sea_bream',        en:'Sea Bream (Denis)',             ar:'دنيس',                      cal:115, pro:23, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'sole',             en:'Sole (Mousa)',                  ar:'موسى',                      cal:86,  pro:18, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'grouper',          en:'Grouper (Hamour)',              ar:'هامور',                     cal:118, pro:25, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'swordfish',        en:'Swordfish',                     ar:'سمك أبو سيف',               cal:172, pro:28, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'cod',              en:'Cod',                           ar:'سمك القد',                  cal:105, pro:23, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'trout',            en:'Trout',                         ar:'تراوت',                     cal:190, pro:27, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'halibut',          en:'Halibut',                       ar:'هلبوت',                     cal:140, pro:27, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'squid',            en:'Squid / Calamari',             ar:'كاليماري / سبيط',            cal:92,  pro:16, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'octopus',          en:'Octopus',                       ar:'أخطبوط',                    cal:164, pro:30, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'crab',             en:'Crab',                          ar:'سلطعون',                    cal:97,  pro:19, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'lobster',          en:'Lobster',                       ar:'لوبستر',                    cal:99,  pro:21, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'mussels',          en:'Mussels',                       ar:'بلح البحر',                 cal:172, pro:24, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'king_shrimp',      en:'King Shrimp',                   ar:'جمبري كبير',                cal:99,  pro:24, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'red_snapper',      en:'Red Snapper',                   ar:'نهاش أحمر',                 cal:128, pro:26, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'anchovy',          en:'Anchovy',                       ar:'أنشوجة',                    cal:210, pro:29, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'herring',          en:'Herring',                       ar:'هيرنج',                     cal:203, pro:23, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  { id:'swai',             en:'Swai Fish',                     ar:'سمك سواي',                  cal:113, pro:23, unit:'g',      gpu:1,  note:'cooked', cat:'fish'    },
  // EGGS
  { id:'whole_eggs',       en:'Whole Eggs',                    ar:'بيض كامل',                  cal:155, pro:13, unit:'eggs',   gpu:50, note:'',       cat:'eggs'    },
  { id:'egg_whites',       en:'Egg Whites',                    ar:'بياض البيض',                cal:52,  pro:11, unit:'whites', gpu:30, note:'',       cat:'eggs'    },
  // DAIRY
  { id:'greek_yogurt',     en:'Greek Yogurt (high protein)',   ar:'زبادي يوناني عالي البروتين', cal:100, pro:17, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  { id:'cottage_cheese',   en:'Cottage Cheese (light)',        ar:'كوتج تشيز لايت',            cal:90,  pro:12, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  { id:'quresh',           en:'Quresh Cheese (low fat)',       ar:'جبنة قريش قليلة الدسم',     cal:75,  pro:12, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  { id:'skyr',             en:'Skyr (Icelandic Yogurt)',       ar:'سكاير (زبادي آيسلندي)',      cal:65,  pro:11, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  { id:'light_mozzarella', en:'Light Mozzarella',              ar:'موزاريلا لايت',              cal:200, pro:25, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  { id:'low_fat_labneh',   en:'Low-Fat Labneh',                ar:'لبنة قليلة الدسم',           cal:100, pro:10, unit:'g',      gpu:1,  note:'',       cat:'dairy'   },
  // PLANT PROTEIN
  { id:'tofu',             en:'Tofu',                          ar:'توفو',                      cal:76,  pro:8,  unit:'g',      gpu:1,  note:'cooked', cat:'plant'   },
  { id:'tempeh',           en:'Tempeh',                        ar:'تمبيه',                     cal:192, pro:19, unit:'g',      gpu:1,  note:'cooked', cat:'plant'   },
  { id:'seitan',           en:'Seitan',                        ar:'سيتان',                     cal:370, pro:75, unit:'g',      gpu:1,  note:'cooked', cat:'plant'   },
  { id:'edamame',          en:'Edamame',                       ar:'إدامامي',                   cal:122, pro:11, unit:'g',      gpu:1,  note:'cooked', cat:'plant'   },
  { id:'foul_medames',     en:'Foul Medames',                  ar:'فول مدمس',                  cal:110, pro:8,  unit:'g',      gpu:1,  note:'cooked', cat:'plant'   },
];

// Category ordering
const CARB_CATS = ['grain','pasta','bread','potato','snack','legume'];
const PROT_CATS = ['poultry','meat','fish','eggs','dairy','plant'];

// ─────────────────────────────────────────
// Helpers used by app.js
// ─────────────────────────────────────────

/** Display unit label in current language */
function getUnitLabel(unitKey, lang) {
  return ({ g:'g', slices:'slices', pieces:'pieces', eggs:'eggs', whites:'whites' }[unitKey]
    || 'g');
}

/** Note label (before/after cooking) */
function getNoteLabel(noteKey, lang) {
  if (!noteKey) return '';
  const map = {
    uncooked: { en:'Before cooking', ar:'قبل الطبخ' },
    cooked:   { en:'After cooking',  ar:'بعد الطبخ'  },
  };
  return (map[noteKey] || {})[lang] || '';
}

/** CSS badge class for a category */
function badgeClass(cat) { return `badge-${cat}`; }

/** Group header label for a category key */
function groupLabel(cat, lang) {
  return (STRINGS[lang] || STRINGS.en)[`group_${cat}`] || cat;
}

/**
 * Convert a user-entered display-amount → grams
 *   e.g. 4 slices of toast × 28 g/slice = 112 g
 */
function toGrams(amount, item) {
  return amount * item.gpu;
}

/**
 * Convert grams → display units for a given item
 *   e.g. 84 g oats → 84 g  (unit='g', gpu=1)
 *        78 g toast → 78/28 ≈ 2.8 slices
 */
function fromGrams(grams, item) {
  return grams / item.gpu;
}
