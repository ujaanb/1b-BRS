/* BRS Study Hub — timetable data.
   Updated by the curator (via Cursor): goals once, then weekly schedules.
   Do not edit from the browser — the page only reads this file. */
window.BRS_TIMETABLE = {
  meta: {
    deadline: "2027-01-04",
    timezone: "Europe/London",
    updated: "2026-12-07",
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
      "Weekday study is evening-first (after 8pm), two blocks. Weekend study starts after midday, three blocks. Short companion lectures (often the ‘II’ sessions) are paired with their parent where possible. School lectures always win the slot — restudy that week’s plan when they arrive."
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
    { id: "eating-disorders", name: "Eating Disorders", topic: "psychiatry", status: "pending", href: "topics/psychiatry/eating-disorders.html" }
  ],

  weeks: [
    {
      id: "2026-W50",
      start: "2026-12-07",
      notes: "Kick-off week — all Cardiovascular & Resp. No school lectures logged yet; send them via Weekly intake and I’ll reshuffle evenings around them. Two blocks/night; short II lectures paired where useful.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "20:00", end: "21:00", focus: "Structural Heart Diseases I", type: "notes", topicId: "structural-heart-i", href: "topics/cardiovascular-and-resp/structural-heart-i.html" },
        { day: "Mon", start: "21:00", end: "22:00", focus: "Structural Heart Disease II", type: "notes", topicId: "structural-heart-ii", href: "topics/cardiovascular-and-resp/structural-heart-ii.html" },
        { day: "Tue", start: "20:00", end: "21:00", focus: "Valvular Disease & Heart Failure", type: "notes", topicId: "valvular-heart-failure", href: "topics/cardiovascular-and-resp/valvular-heart-failure.html" },
        { day: "Tue", start: "21:00", end: "22:00", focus: "Cardiomyopathies", type: "notes", topicId: "cardiomyopathies", href: "topics/cardiovascular-and-resp/cardiomyopathies.html" },
        { day: "Wed", start: "20:00", end: "21:00", focus: "ECG & Rhythm Disorders I", type: "notes", topicId: "ecg-rhythm-i", href: "topics/cardiovascular-and-resp/ecg-rhythm-i.html" },
        { day: "Wed", start: "21:00", end: "22:00", focus: "ECG & Rhythm Disorders II", type: "notes + anki", topicId: "ecg-rhythm-ii", href: "topics/cardiovascular-and-resp/ecg-rhythm-ii.html" },
        { day: "Thu", start: "20:00", end: "21:00", focus: "Atherosclerosis", type: "notes", topicId: "atherosclerosis", href: "topics/cardiovascular-and-resp/atherosclerosis.html" },
        { day: "Thu", start: "21:00", end: "22:00", focus: "Vascular Endothelium", type: "notes", topicId: "vascular-endothelium", href: "topics/cardiovascular-and-resp/vascular-endothelium.html" },
        { day: "Fri", start: "20:00", end: "21:00", focus: "Haemostasis", type: "notes", topicId: "haemostasis", href: "topics/cardiovascular-and-resp/haemostasis.html" },
        { day: "Fri", start: "21:00", end: "22:00", focus: "Cardiovascular TBL (quick pass)", type: "review", topicId: "cardiovascular-tbl", href: "topics/cardiovascular-and-resp/cardiovascular-tbl.html" },
        { day: "Sat", start: "12:00", end: "14:00", focus: "Asthma & Respiratory Immunology", type: "notes", topicId: "asthma-respiratory-immunology", href: "topics/cardiovascular-and-resp/asthma-respiratory-immunology.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Respiratory Failure", type: "notes", topicId: "respiratory-failure", href: "topics/cardiovascular-and-resp/respiratory-failure.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Lung Cancer", type: "notes", topicId: "lung-cancer", href: "topics/cardiovascular-and-resp/lung-cancer.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Respiratory Tract Infections & Immunity", type: "notes", topicId: "respiratory-tract-infections", href: "topics/cardiovascular-and-resp/respiratory-tract-infections.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Restrictive Lung Disease", type: "notes", topicId: "restrictive-lung-disease", href: "topics/cardiovascular-and-resp/restrictive-lung-disease.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "ABGs & Acid–Base + CV Anki catch-up", type: "notes + anki", topicId: "abg-acid-base", href: "topics/cardiovascular-and-resp/abg-acid-base.html" }
      ]
    },
    {
      id: "2026-W51",
      start: "2026-12-14",
      notes: "Neurology week. Dense topics (motor, auditory, visual) get the long weekend slots. Send school lectures to reshape evenings.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "20:00", end: "21:00", focus: "Cortical Organisation & Function I", type: "notes", topicId: "cortical-organisation-i", href: "topics/neurology-and-neuroscience/cortical-organisation-i.html" },
        { day: "Mon", start: "21:00", end: "22:00", focus: "Cortical Organisation & Function II", type: "notes", topicId: "cortical-organisation-ii", href: "topics/neurology-and-neuroscience/cortical-organisation-ii.html" },
        { day: "Tue", start: "20:00", end: "21:00", focus: "Cerebrovascular Disorders I", type: "notes", topicId: "cerebrovascular-i", href: "topics/neurology-and-neuroscience/cerebrovascular-i.html" },
        { day: "Tue", start: "21:00", end: "22:00", focus: "Cerebrovascular Disorders II", type: "notes", topicId: "cerebrovascular-ii", href: "topics/neurology-and-neuroscience/cerebrovascular-ii.html" },
        { day: "Wed", start: "20:00", end: "21:00", focus: "Motor Control & Movement Disorders I", type: "notes", topicId: "motor-control-i", href: "topics/neurology-and-neuroscience/motor-control-i.html" },
        { day: "Wed", start: "21:00", end: "22:00", focus: "Motor Control & Movement Disorders II", type: "notes", topicId: "motor-control-ii", href: "topics/neurology-and-neuroscience/motor-control-ii.html" },
        { day: "Thu", start: "20:00", end: "21:00", focus: "Headache I", type: "notes", topicId: "headache-i", href: "topics/neurology-and-neuroscience/headache-i.html" },
        { day: "Thu", start: "21:00", end: "22:00", focus: "Headache II", type: "notes", topicId: "headache-ii", href: "topics/neurology-and-neuroscience/headache-ii.html" },
        { day: "Fri", start: "20:00", end: "21:00", focus: "Dementia I", type: "notes", topicId: "dementia-i", href: "topics/neurology-and-neuroscience/dementia-i.html" },
        { day: "Fri", start: "21:00", end: "22:00", focus: "Dementia II", type: "notes", topicId: "dementia-ii", href: "topics/neurology-and-neuroscience/dementia-ii.html" },
        { day: "Sat", start: "12:00", end: "14:00", focus: "Auditory & Vestibular Systems I–II", type: "notes", topicId: "auditory-vestibular-i-ii", href: "topics/neurology-and-neuroscience/auditory-vestibular-i-ii.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Auditory & Vestibular Systems III", type: "notes", topicId: "auditory-vestibular-iii", href: "topics/neurology-and-neuroscience/auditory-vestibular-iii.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Cerebral Inflammation I", type: "notes", topicId: "cerebral-inflammation-i", href: "topics/neurology-and-neuroscience/cerebral-inflammation-i.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Cerebral Inflammation II", type: "notes", topicId: "cerebral-inflammation-ii", href: "topics/neurology-and-neuroscience/cerebral-inflammation-ii.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Visual System I", type: "notes", topicId: "visual-system-i", href: "topics/neurology-and-neuroscience/visual-system-i.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Visual System II + Neuro Anki", type: "notes + anki", topicId: "visual-system-ii", href: "topics/neurology-and-neuroscience/visual-system-ii.html" }
      ]
    },
    {
      id: "2026-W52",
      start: "2026-12-21",
      notes: "Endocrinology week. Christmas Day (Fri) is a single lighter block — catch-up Anki only if energy allows. Weekend after Boxing Day finishes the diabetes cluster and starts pharmacology.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "20:00", end: "21:00", focus: "Hypopituitarism", type: "notes", topicId: "hypopituitarism", href: "topics/endocrinology/hypopituitarism.html" },
        { day: "Mon", start: "21:00", end: "22:00", focus: "Anterior Pituitary Dysfunction", type: "notes", topicId: "anterior-pituitary-dysfunction", href: "topics/endocrinology/anterior-pituitary-dysfunction.html" },
        { day: "Tue", start: "20:00", end: "21:00", focus: "Disorders of Vasopressin I", type: "notes", topicId: "vasopressin-i", href: "topics/endocrinology/vasopressin-i.html" },
        { day: "Tue", start: "21:00", end: "22:00", focus: "Disorders of Vasopressin II", type: "notes", topicId: "vasopressin-ii", href: "topics/endocrinology/vasopressin-ii.html" },
        { day: "Wed", start: "20:00", end: "21:00", focus: "Calcium Dysregulation I", type: "notes", topicId: "calcium-dysregulation-i", href: "topics/endocrinology/calcium-dysregulation-i.html" },
        { day: "Wed", start: "21:00", end: "22:00", focus: "Calcium Dysregulation II", type: "notes", topicId: "calcium-dysregulation-ii", href: "topics/endocrinology/calcium-dysregulation-ii.html" },
        { day: "Thu", start: "20:00", end: "21:00", focus: "Infertility I", type: "notes", topicId: "infertility-i", href: "topics/endocrinology/infertility-i.html" },
        { day: "Thu", start: "21:00", end: "22:00", focus: "Infertility II + Reproductive Treatments (start)", type: "notes", topicId: "infertility-ii", href: "topics/endocrinology/infertility-ii.html" },
        { day: "Fri", start: "20:00", end: "21:30", focus: "Reproductive Treatments (finish) — Christmas, one block only", type: "notes", topicId: "reproductive-treatments", href: "topics/endocrinology/reproductive-treatments.html" },
        { day: "Sat", start: "12:00", end: "14:00", focus: "Adrenal Disorders I", type: "notes", topicId: "adrenal-disorders-i", href: "topics/endocrinology/adrenal-disorders-i.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Adrenal Disorders II", type: "notes", topicId: "adrenal-disorders-ii", href: "topics/endocrinology/adrenal-disorders-ii.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Pituitary Tumours", type: "notes", topicId: "pituitary-tumours", href: "topics/endocrinology/pituitary-tumours.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Hyperthyroidism + Thyroid Disorders", type: "notes", topicId: "hyperthyroidism", href: "topics/endocrinology/hyperthyroidism.html" },
        { day: "Sun", start: "14:30", end: "15:30", focus: "Type 1 Diabetes Mellitus", type: "notes", topicId: "type-1-diabetes", href: "topics/endocrinology/type-1-diabetes.html" },
        { day: "Sun", start: "15:30", end: "16:30", focus: "Diagnosing Diabetes Mellitus", type: "notes", topicId: "diagnosing-diabetes", href: "topics/endocrinology/diagnosing-diabetes.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Pharmacology of Diabetes (bridge into Pharm)", type: "notes", topicId: "pharmacology-of-diabetes", href: "topics/pharmacology-and-therapeutics/pharmacology-of-diabetes.html" }
      ]
    },
    {
      id: "2026-W53",
      start: "2026-12-28",
      notes: "Finish Endo + Pharmacology mid-week. Psychiatry starts New Year’s Day and runs through the weekend. Deadline is Mon 4 Jan — see next week for the final evening.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "20:00", end: "21:00", focus: "Type 2 Diabetes Mellitus", type: "notes", topicId: "type-2-diabetes", href: "topics/endocrinology/type-2-diabetes.html" },
        { day: "Mon", start: "21:00", end: "22:00", focus: "Obesity", type: "notes", topicId: "obesity", href: "topics/endocrinology/obesity.html" },
        { day: "Tue", start: "20:00", end: "21:00", focus: "Diabetes Complications I", type: "notes", topicId: "diabetes-complications-i", href: "topics/endocrinology/diabetes-complications-i.html" },
        { day: "Tue", start: "21:00", end: "22:00", focus: "Thyroid Disorders (finish) + Endo Anki", type: "anki", topicId: "thyroid-disorders", href: "topics/endocrinology/thyroid-disorders.html" },
        { day: "Wed", start: "20:00", end: "21:00", focus: "Pharmacology of Parkinson's", type: "notes", topicId: "pharmacology-of-parkinsons-disease", href: "topics/pharmacology-and-therapeutics/pharmacology-of-parkinsons-disease.html" },
        { day: "Wed", start: "21:00", end: "22:00", focus: "Pharmacology of Depression", type: "notes", topicId: "pharmacology-of-depression", href: "topics/pharmacology-and-therapeutics/pharmacology-of-depression.html" },
        { day: "Thu", start: "20:00", end: "21:00", focus: "Pharmacology of Hypertension", type: "notes", topicId: "pharmacology-of-hypertension", href: "topics/pharmacology-and-therapeutics/pharmacology-of-hypertension.html" },
        { day: "Thu", start: "21:00", end: "22:00", focus: "Pharmacology of Asthma", type: "notes", topicId: "pharmacology-of-asthma", href: "topics/pharmacology-and-therapeutics/pharmacology-of-asthma.html" },
        { day: "Fri", start: "20:00", end: "20:40", focus: "Pharmacology of GORD/PUD", type: "notes", topicId: "pharmacology-of-gord-peptic-ulcer-disease", href: "topics/pharmacology-and-therapeutics/pharmacology-of-gord-peptic-ulcer-disease.html" },
        { day: "Fri", start: "20:40", end: "21:20", focus: "Pharmacology of CKD", type: "notes", topicId: "pharmacology-of-ckd", href: "topics/pharmacology-and-therapeutics/pharmacology-of-ckd.html" },
        { day: "Fri", start: "21:20", end: "22:00", focus: "Pharmacology of Pain", type: "notes", topicId: "pharmacology-of-pain", href: "topics/pharmacology-and-therapeutics/pharmacology-of-pain.html" },
        { day: "Sat", start: "12:00", end: "14:00", focus: "Psychiatry & Physical Health", type: "notes", topicId: "psychiatry-physical-health", href: "topics/psychiatry/psychiatry-physical-health.html" },
        { day: "Sat", start: "14:30", end: "16:30", focus: "Psychosis", type: "notes", topicId: "psychosis", href: "topics/psychiatry/psychosis.html" },
        { day: "Sat", start: "17:00", end: "18:30", focus: "Mood Disorders", type: "notes", topicId: "mood-disorders", href: "topics/psychiatry/mood-disorders.html" },
        { day: "Sun", start: "12:00", end: "14:00", focus: "Mood Disorders Tutorial", type: "notes", topicId: "mood-disorders-tutorial", href: "topics/psychiatry/mood-disorders-tutorial.html" },
        { day: "Sun", start: "14:30", end: "16:30", focus: "Substance Use & Addiction", type: "notes", topicId: "substance-use-addiction", href: "topics/psychiatry/substance-use-addiction.html" },
        { day: "Sun", start: "17:00", end: "18:30", focus: "Substance Misuse Tutorial", type: "notes", topicId: "substance-misuse-tutorial", href: "topics/psychiatry/substance-misuse-tutorial.html" }
      ]
    },
    {
      id: "2027-W01",
      start: "2027-01-04",
      notes: "Deadline day (Mon 4 Jan). Finish Psychiatry + full Anki sweep across all five topics. Stop new content after tonight.",
      schoolLectures: [],
      studyBlocks: [
        { day: "Mon", start: "20:00", end: "21:00", focus: "Psychopharmacology", type: "notes", topicId: "psychopharmacology", href: "topics/psychiatry/psychopharmacology.html" },
        { day: "Mon", start: "21:00", end: "22:00", focus: "Psychiatry Lifecourse + Eating Disorders", type: "notes", topicId: "psychiatry-lifecourse", href: "topics/psychiatry/psychiatry-lifecourse.html" },
        { day: "Mon", start: "22:00", end: "23:00", focus: "Eating Disorders + deadline Anki sweep", type: "notes + anki", topicId: "eating-disorders", href: "topics/psychiatry/eating-disorders.html" }
      ]
    }
  ]
};
