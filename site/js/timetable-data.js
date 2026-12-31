/* BRS Study Hub — timetable data.
   Updated by the curator (via Cursor): goals once, then weekly schedules.
   Do not edit from the browser — the page only reads this file. */
window.BRS_TIMETABLE = {
  meta: {
    deadline: "2027-03-15",
    timezone: "Europe/London",
    updated: "2026-12-31",
    status: "active"
  },

  assumptions: {
    weekdayStudyAfter: "20:00",
    weekendStudyAfter: "12:00",
    weekdayDefaultBlocks: [
      { start: "20:00", end: "21:00" },
      { start: "21:00", end: "22:00" }
    ],
    weekendDefaultBlocks: [
      { start: "12:00", end: "14:00" },
      { start: "14:30", end: "16:30" },
      { start: "17:00", end: "18:30" }
    ],
    notes:
      "This plan is weekends only, after midday, through 15 March 2027. Completed lectures stay ticked on the checklist and drop off the calendar. Weekday evenings stay free unless school lectures are added later."
  },

  topicLabels: {
    "cardiovascular-and-resp": "Cardiovascular & Resp",
    "neurology-and-neuroscience": "Neurology & Neuroscience",
    "endocrinology": "Endocrinology",
    "pharmacology-and-therapeutics": "Pharmacology & Therapeutics",
    "psychiatry": "Psychiatry",
    "dermatology": "Dermatology",
    "development-and-aging": "Development & Aging",
    "gastroenterology": "Gastroenterology",
    "msk-and-rheumatology": "MSK & Rheumatology",
    "population-health": "Population Health",
    "urology-and-renal": "Urology & Renal",
  },

  goals: [
    /* —— Cardiovascular & Resp (16) —— */
    { id: "structural-heart-i", name: "Structural Heart Diseases I", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/structural-heart-i.html" },
    { id: "structural-heart-ii", name: "Structural Heart Disease II", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/structural-heart-ii.html" },
    { id: "valvular-heart-failure", name: "Valvular Disease & Heart Failure", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/valvular-heart-failure.html" },
    { id: "asthma-respiratory-immunology", name: "Asthma & Respiratory Immunology", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/asthma-respiratory-immunology.html" },
    { id: "respiratory-failure", name: "Respiratory Failure", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/respiratory-failure.html" },
    { id: "lung-cancer", name: "Lung Cancer", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/lung-cancer.html" },
    { id: "ecg-rhythm-i", name: "ECG & Rhythm Disorders I", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/ecg-rhythm-i.html" },
    { id: "cardiomyopathies", name: "Cardiomyopathies", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/cardiomyopathies.html" },
    { id: "atherosclerosis", name: "Atherosclerosis", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/atherosclerosis.html" },
    { id: "haemostasis", name: "Haemostasis", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/haemostasis.html" },
    { id: "vascular-endothelium", name: "Vascular Endothelium", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/vascular-endothelium.html" },
    { id: "respiratory-tract-infections", name: "Respiratory Tract Infections & Immunity", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/respiratory-tract-infections.html" },
    { id: "ecg-rhythm-ii", name: "ECG & Rhythm Disorders II", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/ecg-rhythm-ii.html" },
    { id: "restrictive-lung-disease", name: "Restrictive Lung Disease", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/restrictive-lung-disease.html" },
    { id: "abg-acid-base", name: "ABGs & Acid–Base Regulation", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/abg-acid-base.html" },
    { id: "cardiovascular-tbl", name: "Cardiovascular TBL", topic: "cardiovascular-and-resp", status: "pending", href: "topics/cardiovascular-and-resp/cardiovascular-tbl.html" },
    /* —— Neurology & Neuroscience (16) —— */
    { id: "cortical-organisation-i", name: "Cortical Organisation & Function I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cortical-organisation-i.html" },
    { id: "cortical-organisation-ii", name: "Cortical Organisation & Function II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cortical-organisation-ii.html" },
    { id: "cerebrovascular-i", name: "Cerebrovascular Disorders I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cerebrovascular-i.html" },
    { id: "cerebrovascular-ii", name: "Cerebrovascular Disorders II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cerebrovascular-ii.html" },
    { id: "motor-control-i", name: "Motor Control & Movement Disorders I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/motor-control-i.html" },
    { id: "motor-control-ii", name: "Motor Control & Movement Disorders II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/motor-control-ii.html" },
    { id: "headache-i", name: "Headache I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/headache-i.html" },
    { id: "headache-ii", name: "Headache II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/headache-ii.html" },
    { id: "auditory-vestibular-i-ii", name: "Auditory & Vestibular Systems I–II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/auditory-vestibular-i-ii.html" },
    { id: "auditory-vestibular-iii", name: "Auditory & Vestibular Systems III", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/auditory-vestibular-iii.html" },
    { id: "dementia-i", name: "Dementia I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/dementia-i.html" },
    { id: "dementia-ii", name: "Dementia II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/dementia-ii.html" },
    { id: "cerebral-inflammation-i", name: "Cerebral Inflammation & Disorders I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cerebral-inflammation-i.html" },
    { id: "cerebral-inflammation-ii", name: "Cerebral Inflammation & Disorders II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/cerebral-inflammation-ii.html" },
    { id: "visual-system-i", name: "Visual System I", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/visual-system-i.html" },
    { id: "visual-system-ii", name: "Visual System II", topic: "neurology-and-neuroscience", status: "pending", href: "topics/neurology-and-neuroscience/visual-system-ii.html" },
    /* —— Endocrinology (19) —— */
    { id: "hypopituitarism", name: "Hypopituitarism", topic: "endocrinology", status: "pending", href: "topics/endocrinology/hypopituitarism.html" },
    { id: "anterior-pituitary-dysfunction", name: "Anterior Pituitary Dysfunction", topic: "endocrinology", status: "pending", href: "topics/endocrinology/anterior-pituitary-dysfunction.html" },
    { id: "vasopressin-i", name: "Disorders of Vasopressin I", topic: "endocrinology", status: "pending", href: "topics/endocrinology/vasopressin-i.html" },
    { id: "vasopressin-ii", name: "Disorders of Vasopressin II", topic: "endocrinology", status: "pending", href: "topics/endocrinology/vasopressin-ii.html" },
    { id: "calcium-dysregulation-i", name: "Calcium Dysregulation I", topic: "endocrinology", status: "pending", href: "topics/endocrinology/calcium-dysregulation-i.html" },
    { id: "calcium-dysregulation-ii", name: "Calcium Dysregulation II", topic: "endocrinology", status: "pending", href: "topics/endocrinology/calcium-dysregulation-ii.html" },
    { id: "infertility-i", name: "Infertility I", topic: "endocrinology", status: "pending", href: "topics/endocrinology/infertility-i.html" },
    { id: "reproductive-treatments", name: "Reproductive Treatments", topic: "endocrinology", status: "pending", href: "topics/endocrinology/reproductive-treatments.html" },
    { id: "infertility-ii", name: "Infertility II", topic: "endocrinology", status: "pending", href: "topics/endocrinology/infertility-ii.html" },
    { id: "adrenal-disorders-i", name: "Adrenal Disorders I", topic: "endocrinology", status: "pending", href: "topics/endocrinology/adrenal-disorders-i.html" },
    { id: "adrenal-disorders-ii", name: "Adrenal Disorders II", topic: "endocrinology", status: "pending", href: "topics/endocrinology/adrenal-disorders-ii.html" },
    { id: "pituitary-tumours", name: "Pituitary Tumours", topic: "endocrinology", status: "pending", href: "topics/endocrinology/pituitary-tumours.html" },
    { id: "hyperthyroidism", name: "Hyperthyroidism", topic: "endocrinology", status: "pending", href: "topics/endocrinology/hyperthyroidism.html" },
    { id: "thyroid-disorders", name: "Thyroid Disorders", topic: "endocrinology", status: "pending", href: "topics/endocrinology/thyroid-disorders.html" },
    { id: "type-1-diabetes", name: "Type 1 Diabetes Mellitus", topic: "endocrinology", status: "pending", href: "topics/endocrinology/type-1-diabetes.html" },
    { id: "diagnosing-diabetes", name: "Diagnosing Diabetes Mellitus", topic: "endocrinology", status: "pending", href: "topics/endocrinology/diagnosing-diabetes.html" },
    { id: "type-2-diabetes", name: "Type 2 Diabetes Mellitus", topic: "endocrinology", status: "pending", href: "topics/endocrinology/type-2-diabetes.html" },
    { id: "obesity", name: "Obesity", topic: "endocrinology", status: "pending", href: "topics/endocrinology/obesity.html" },
    { id: "diabetes-complications-i", name: "Diabetes Complications I", topic: "endocrinology", status: "pending", href: "topics/endocrinology/diabetes-complications-i.html" },
    /* —— Pharmacology & Therapeutics (8) —— */
    { id: "pharmacology-of-diabetes", name: "Pharmacology of Diabetes", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-diabetes.html" },
    { id: "pharmacology-of-parkinsons-disease", name: "Pharmacology of Parkinson's Disease", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-parkinsons-disease.html" },
    { id: "pharmacology-of-depression", name: "Pharmacology of Depression", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-depression.html" },
    { id: "pharmacology-of-hypertension", name: "Pharmacology of Hypertension", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-hypertension.html" },
    { id: "pharmacology-of-asthma", name: "Pharmacology of Asthma", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-asthma.html" },
    { id: "pharmacology-of-gord-peptic-ulcer-disease", name: "Pharmacology of GORD / PUD", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-gord-peptic-ulcer-disease.html" },
    { id: "pharmacology-of-ckd", name: "Pharmacology of CKD", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-ckd.html" },
    { id: "pharmacology-of-pain", name: "Pharmacology of Pain", topic: "pharmacology-and-therapeutics", status: "pending", href: "topics/pharmacology-and-therapeutics/pharmacology-of-pain.html" },
    /* —— Psychiatry (9) —— */
    { id: "psychiatry-physical-health", name: "Psychiatry and Physical Health", topic: "psychiatry", status: "pending", href: "topics/psychiatry/psychiatry-physical-health.html" },
    { id: "psychosis", name: "Psychosis", topic: "psychiatry", status: "pending", href: "topics/psychiatry/psychosis.html" },
    { id: "mood-disorders", name: "Mood Disorders", topic: "psychiatry", status: "pending", href: "topics/psychiatry/mood-disorders.html" },
    { id: "mood-disorders-tutorial", name: "Mood Disorders — Tutorial", topic: "psychiatry", status: "pending", href: "topics/psychiatry/mood-disorders-tutorial.html" },
    { id: "substance-use-addiction", name: "Substance Use & Addiction", topic: "psychiatry", status: "pending", href: "topics/psychiatry/substance-use-addiction.html" },
    { id: "substance-misuse-tutorial", name: "Substance Misuse Tutorial", topic: "psychiatry", status: "pending", href: "topics/psychiatry/substance-misuse-tutorial.html" },
    { id: "psychopharmacology", name: "Psychopharmacology", topic: "psychiatry", status: "pending", href: "topics/psychiatry/psychopharmacology.html" },
    { id: "psychiatry-lifecourse", name: "Psychiatry Through the Lifecourse", topic: "psychiatry", status: "pending", href: "topics/psychiatry/psychiatry-lifecourse.html" },
    { id: "eating-disorders", name: "Eating Disorders", topic: "psychiatry", status: "pending", href: "topics/psychiatry/eating-disorders.html" },
    /* —— Dermatology (3) —— */
    { id: "skin-systemic-disease", name: "The Skin in Systemic Disease", topic: "dermatology", status: "pending", href: "topics/dermatology/skin-systemic-disease.html" },
    { id: "infections-infestations", name: "Infections and Infestations of the Skin", topic: "dermatology", status: "pending", href: "topics/dermatology/infections-infestations.html" },
    { id: "skin-cancer", name: "Skin Cancer", topic: "dermatology", status: "pending", href: "topics/dermatology/skin-cancer.html" },
    /* —— Gastroenterology (8) —— */
    { id: "upper-gi-tract", name: "Upper Gastrointestinal Tract", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/upper-gi-tract.html" },
    { id: "appetite", name: "Appetite", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/appetite.html" },
    { id: "abdominal-pain", name: "Abdominal Pain", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/abdominal-pain.html" },
    { id: "gut-immunology", name: "Immunology of the Gut", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/gut-immunology.html" },
    { id: "malnutrition-nutrition", name: "Malnutrition and Nutritional Assessment", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/malnutrition-nutrition.html" },
    { id: "gi-cancers-i", name: "Gastrointestinal Cancers I", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/gi-cancers-i.html" },
    { id: "general-surgery-gi", name: "General Surgery in the GI Tract", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/general-surgery-gi.html" },
    { id: "surgical-management-gi", name: "Surgical Management of the GI Tract", topic: "gastroenterology", status: "pending", href: "topics/gastroenterology/surgical-management-gi.html" },
    /* —— MSK & Rheumatology (4) —— */
    { id: "specific-fractures", name: "Management of Specific Fractures", topic: "msk-and-rheumatology", status: "pending", href: "topics/msk-and-rheumatology/specific-fractures.html" },
    { id: "back-pain", name: "Back Pain", topic: "msk-and-rheumatology", status: "pending", href: "topics/msk-and-rheumatology/back-pain.html" },
    { id: "inflammatory-arthritis", name: "Rheumatoid & Other Inflammatory Arthritis", topic: "msk-and-rheumatology", status: "pending", href: "topics/msk-and-rheumatology/inflammatory-arthritis.html" },
    { id: "lupus-connective-tissue", name: "Lupus & Related Connective Tissue Disease", topic: "msk-and-rheumatology", status: "pending", href: "topics/msk-and-rheumatology/lupus-connective-tissue.html" },
    /* —— Urology & Renal (5) —— */
    { id: "sodium-potassium-balance", name: "Sodium and Potassium Balance", topic: "urology-and-renal", status: "pending", href: "topics/urology-and-renal/sodium-potassium-balance.html" },
    { id: "water-acid-base", name: "Water and Acid–Base Balance", topic: "urology-and-renal", status: "pending", href: "topics/urology-and-renal/water-acid-base.html" },
    { id: "urological-cancers", name: "Urological Cancers I", topic: "urology-and-renal", status: "pending", href: "topics/urology-and-renal/urological-cancers.html" },
    { id: "ckd-renal-failure", name: "CKD and Renal Failure", topic: "urology-and-renal", status: "pending", href: "topics/urology-and-renal/ckd-renal-failure.html" },
    { id: "incontinence-luts", name: "Incontinence & LUTS", topic: "urology-and-renal", status: "pending", href: "topics/urology-and-renal/incontinence-luts.html" },
    /* —— Development & Aging (3) —— */
    { id: "disorders-of-pregnancy", name: "Disorders of Pregnancy & Parturition I–II", topic: "development-and-aging", status: "pending", href: "topics/development-and-aging/disorders-of-pregnancy.html" },
    { id: "early-environmental-impacts", name: "Early Environmental & Biological Impacts", topic: "development-and-aging", status: "pending", href: "topics/development-and-aging/early-environmental-impacts.html" },
    { id: "postnatal-child-development", name: "Postnatal & Child Development", topic: "development-and-aging", status: "pending", href: "topics/development-and-aging/postnatal-child-development.html" },
    /* —— Population Health (2) —— */
    { id: "population-health-1", name: "Population Health 1", topic: "population-health", status: "pending", href: "topics/population-health/population-health-1.html" },
    { id: "population-health-2", name: "Population Health 2", topic: "population-health", status: "pending", href: "topics/population-health/population-health-2.html" },
  ],

  weeks: [
    {
      id: "2026-W53",
      start: "2026-12-28",
      notes: "Weekend revision 2 Jan–3 Jan: Cardiovascular & Resp.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Structural Heart Diseases I", type: "notes", topicId: "structural-heart-i", href: "topics/cardiovascular-and-resp/structural-heart-i.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Structural Heart Disease II", type: "notes", topicId: "structural-heart-ii", href: "topics/cardiovascular-and-resp/structural-heart-ii.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Asthma & Respiratory Immunology", type: "notes", topicId: "asthma-respiratory-immunology", href: "topics/cardiovascular-and-resp/asthma-respiratory-immunology.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Respiratory Failure", type: "notes", topicId: "respiratory-failure", href: "topics/cardiovascular-and-resp/respiratory-failure.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Lung Cancer", type: "notes", topicId: "lung-cancer", href: "topics/cardiovascular-and-resp/lung-cancer.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Cardiomyopathies", type: "notes", topicId: "cardiomyopathies", href: "topics/cardiovascular-and-resp/cardiomyopathies.html" }
      ]
    },
    {
      id: "2027-W01",
      start: "2027-01-04",
      notes: "Weekend revision 9 Jan–10 Jan: Cardiovascular & Resp, Neurology & Neuroscience.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Atherosclerosis", type: "notes", topicId: "atherosclerosis", href: "topics/cardiovascular-and-resp/atherosclerosis.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Haemostasis", type: "notes", topicId: "haemostasis", href: "topics/cardiovascular-and-resp/haemostasis.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Vascular Endothelium", type: "notes", topicId: "vascular-endothelium", href: "topics/cardiovascular-and-resp/vascular-endothelium.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Respiratory Tract Infections & Immunity", type: "notes", topicId: "respiratory-tract-infections", href: "topics/cardiovascular-and-resp/respiratory-tract-infections.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Restrictive Lung Disease", type: "notes", topicId: "restrictive-lung-disease", href: "topics/cardiovascular-and-resp/restrictive-lung-disease.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Cortical Organisation & Function I", type: "notes", topicId: "cortical-organisation-i", href: "topics/neurology-and-neuroscience/cortical-organisation-i.html" }
      ]
    },
    {
      id: "2027-W02",
      start: "2027-01-11",
      notes: "Weekend revision 16 Jan–17 Jan: Neurology & Neuroscience.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Cortical Organisation & Function II", type: "notes", topicId: "cortical-organisation-ii", href: "topics/neurology-and-neuroscience/cortical-organisation-ii.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Motor Control & Movement Disorders I", type: "notes", topicId: "motor-control-i", href: "topics/neurology-and-neuroscience/motor-control-i.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Motor Control & Movement Disorders II", type: "notes", topicId: "motor-control-ii", href: "topics/neurology-and-neuroscience/motor-control-ii.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Auditory & Vestibular Systems I–II", type: "notes", topicId: "auditory-vestibular-i-ii", href: "topics/neurology-and-neuroscience/auditory-vestibular-i-ii.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Auditory & Vestibular Systems III", type: "notes", topicId: "auditory-vestibular-iii", href: "topics/neurology-and-neuroscience/auditory-vestibular-iii.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Dementia I", type: "notes", topicId: "dementia-i", href: "topics/neurology-and-neuroscience/dementia-i.html" }
      ]
    },
    {
      id: "2027-W03",
      start: "2027-01-18",
      notes: "Weekend revision 23 Jan–24 Jan: Neurology & Neuroscience, Endocrinology.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Visual System I", type: "notes", topicId: "visual-system-i", href: "topics/neurology-and-neuroscience/visual-system-i.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Visual System II", type: "notes", topicId: "visual-system-ii", href: "topics/neurology-and-neuroscience/visual-system-ii.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Infertility I", type: "notes", topicId: "infertility-i", href: "topics/endocrinology/infertility-i.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Reproductive Treatments", type: "notes", topicId: "reproductive-treatments", href: "topics/endocrinology/reproductive-treatments.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Obesity", type: "notes", topicId: "obesity", href: "topics/endocrinology/obesity.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Diabetes Complications I", type: "notes", topicId: "diabetes-complications-i", href: "topics/endocrinology/diabetes-complications-i.html" }
      ]
    },
    {
      id: "2027-W04",
      start: "2027-01-25",
      notes: "Weekend revision 30 Jan–31 Jan: Pharmacology & Therapeutics, Psychiatry.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Pharmacology of Parkinson's Disease", type: "notes", topicId: "pharmacology-of-parkinsons-disease", href: "topics/pharmacology-and-therapeutics/pharmacology-of-parkinsons-disease.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Psychiatry and Physical Health", type: "notes", topicId: "psychiatry-physical-health", href: "topics/psychiatry/psychiatry-physical-health.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Psychosis", type: "notes", topicId: "psychosis", href: "topics/psychiatry/psychosis.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Mood Disorders", type: "notes", topicId: "mood-disorders", href: "topics/psychiatry/mood-disorders.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Mood Disorders — Tutorial", type: "notes", topicId: "mood-disorders-tutorial", href: "topics/psychiatry/mood-disorders-tutorial.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Substance Use & Addiction", type: "notes", topicId: "substance-use-addiction", href: "topics/psychiatry/substance-use-addiction.html" }
      ]
    },
    {
      id: "2027-W05",
      start: "2027-02-01",
      notes: "Weekend revision 6 Feb–7 Feb: Psychiatry, Dermatology.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Substance Misuse Tutorial", type: "notes", topicId: "substance-misuse-tutorial", href: "topics/psychiatry/substance-misuse-tutorial.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Psychopharmacology", type: "notes", topicId: "psychopharmacology", href: "topics/psychiatry/psychopharmacology.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Psychiatry Through the Lifecourse", type: "notes", topicId: "psychiatry-lifecourse", href: "topics/psychiatry/psychiatry-lifecourse.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Eating Disorders", type: "notes", topicId: "eating-disorders", href: "topics/psychiatry/eating-disorders.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "The Skin in Systemic Disease", type: "notes", topicId: "skin-systemic-disease", href: "topics/dermatology/skin-systemic-disease.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Infections and Infestations of the Skin", type: "notes", topicId: "infections-infestations", href: "topics/dermatology/infections-infestations.html" }
      ]
    },
    {
      id: "2027-W06",
      start: "2027-02-08",
      notes: "Weekend revision 13 Feb–14 Feb: Dermatology, Gastroenterology.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Skin Cancer", type: "notes", topicId: "skin-cancer", href: "topics/dermatology/skin-cancer.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Upper Gastrointestinal Tract", type: "notes", topicId: "upper-gi-tract", href: "topics/gastroenterology/upper-gi-tract.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Appetite", type: "notes", topicId: "appetite", href: "topics/gastroenterology/appetite.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Abdominal Pain", type: "notes", topicId: "abdominal-pain", href: "topics/gastroenterology/abdominal-pain.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Immunology of the Gut", type: "notes", topicId: "gut-immunology", href: "topics/gastroenterology/gut-immunology.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Malnutrition and Nutritional Assessment", type: "notes", topicId: "malnutrition-nutrition", href: "topics/gastroenterology/malnutrition-nutrition.html" }
      ]
    },
    {
      id: "2027-W07",
      start: "2027-02-15",
      notes: "Weekend revision 20 Feb–21 Feb: Gastroenterology, MSK & Rheumatology.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:00", focus: "Gastrointestinal Cancers I", type: "notes", topicId: "gi-cancers-i", href: "topics/gastroenterology/gi-cancers-i.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "General Surgery in the GI Tract", type: "notes", topicId: "general-surgery-gi", href: "topics/gastroenterology/general-surgery-gi.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Surgical Management of the GI Tract", type: "notes", topicId: "surgical-management-gi", href: "topics/gastroenterology/surgical-management-gi.html" },
        { day: "Sun", start: "12:00", end: "14:30", focus: "Management of Specific Fractures", type: "notes", topicId: "specific-fractures", href: "topics/msk-and-rheumatology/specific-fractures.html" },
        { day: "Sun", start: "15:00", end: "18:00", focus: "Back Pain", type: "notes", topicId: "back-pain", href: "topics/msk-and-rheumatology/back-pain.html" }
      ]
    },
    {
      id: "2027-W08",
      start: "2027-02-22",
      notes: "Weekend revision 27 Feb–28 Feb: MSK & Rheumatology, Urology & Renal.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:30", focus: "Rheumatoid & Other Inflammatory Arthritis", type: "notes", topicId: "inflammatory-arthritis", href: "topics/msk-and-rheumatology/inflammatory-arthritis.html" },
        { day: "Sat", start: "15:00", end: "18:00", focus: "Lupus & Related Connective Tissue Disease", type: "notes", topicId: "lupus-connective-tissue", href: "topics/msk-and-rheumatology/lupus-connective-tissue.html" },
        { day: "Sun", start: "12:00", end: "14:30", focus: "Sodium and Potassium Balance", type: "notes", topicId: "sodium-potassium-balance", href: "topics/urology-and-renal/sodium-potassium-balance.html" },
        { day: "Sun", start: "15:00", end: "18:00", focus: "Water and Acid–Base Balance", type: "notes", topicId: "water-acid-base", href: "topics/urology-and-renal/water-acid-base.html" }
      ]
    },
    {
      id: "2027-W09",
      start: "2027-03-01",
      notes: "Weekend revision 6 Mar–7 Mar: Urology & Renal, Development & Aging.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:30", focus: "Urological Cancers I", type: "notes", topicId: "urological-cancers", href: "topics/urology-and-renal/urological-cancers.html" },
        { day: "Sat", start: "15:00", end: "18:00", focus: "CKD and Renal Failure", type: "notes", topicId: "ckd-renal-failure", href: "topics/urology-and-renal/ckd-renal-failure.html" },
        { day: "Sun", start: "12:00", end: "14:30", focus: "Incontinence & LUTS", type: "notes", topicId: "incontinence-luts", href: "topics/urology-and-renal/incontinence-luts.html" },
        { day: "Sun", start: "15:00", end: "18:00", focus: "Disorders of Pregnancy & Parturition I–II", type: "notes", topicId: "disorders-of-pregnancy", href: "topics/development-and-aging/disorders-of-pregnancy.html" }
      ]
    },
    {
      id: "2027-W10",
      start: "2027-03-08",
      notes: "Weekend revision 13 Mar–14 Mar: Development & Aging, Population Health.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Sat", start: "12:00", end: "14:30", focus: "Early Environmental & Biological Impacts", type: "notes", topicId: "early-environmental-impacts", href: "topics/development-and-aging/early-environmental-impacts.html" },
        { day: "Sat", start: "15:00", end: "18:00", focus: "Postnatal & Child Development", type: "notes", topicId: "postnatal-child-development", href: "topics/development-and-aging/postnatal-child-development.html" },
        { day: "Sun", start: "12:00", end: "14:30", focus: "Population Health 1", type: "notes", topicId: "population-health-1", href: "topics/population-health/population-health-1.html" },
        { day: "Sun", start: "15:00", end: "18:00", focus: "Population Health 2", type: "notes", topicId: "population-health-2", href: "topics/population-health/population-health-2.html" }
      ]
    }
  ]
};
