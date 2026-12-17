/* Egyptian antibiotic policy data — source file: egyptian_antibiotic_policy_v1 (EDA + EHC). Do not edit numbers by hand. */
window.EGY_POLICY = {
 "meta": {
  "title": "Egyptian antibiotic policy block – ICU handover app",
  "title_ar": "بند السياسات المصرية للمضادات الحيوية – تاب المضادات في تطبيق تسليم العناية",
  "version": "1.0",
  "date": "2025-12-17",
  "language": "English drug names and doses, Arabic short explanations",
  "scope": "Adult ICU empiric and targeted therapy for HAP/VAP, UTI, bacteraemia/sepsis, CNS, skin and soft tissue, intra-abdominal infection",
  "disclaimer_ar": "مرجع للسياسة والمراجعة، مش وصفة لمريض معيّن. القرار النهائي للطبيب المعالج، ويُراجع على الأنتيبيوجرام والفصل والوزن ووظائف الكلى.",
  "disclaimer_en": "Policy reference for review, not a prescription for an individual patient. Final decision stays with the treating physician and must be checked against the local antibiogram, cultures, weight and renal function.",
  "source_rules": "Egyptian national sources first (EDA, EHC). Where no Egyptian national guidance exists for a syndrome, an international reference is named explicitly and the item is flagged.",
  "units": "Doses are adult IV unless stated. CBA = colistin base activity."
 },
 "sources": [
  {
   "id": "S1",
   "org": "Egyptian Drug Authority (EDA)",
   "title": "Egyptian National Antimicrobial Formulary 2023, EDREX: GL.CAP.Care.018",
   "year": "2023",
   "url": "https://edaegypt.gov.eg/media/qzvhzsrl/egyptian-national-antimicrobial-formulary-2023-v1.pdf",
   "used_for": "Egyptian-registered dosage forms, adult doses, renal adjustment tables, AWaRe group per drug"
  },
  {
   "id": "S2",
   "org": "EDA – National Rational Antimicrobial Use Committee",
   "title": "National Guidance for Antimicrobial Use in Infections with MDROs, EDREX:GL.CAP.Care.026",
   "year": "2024",
   "url": "https://www.edaegypt.gov.eg/media/me5bwkal/guide-line-national-guidance-for-antimicrobial-use-in-infections-mdros.pdf",
   "used_for": "Egyptian regimens for CRAB, CRE, CRPA, VRE, S. maltophilia; suggested adult doses (Table 18); duration by syndrome (Table 19)"
  },
  {
   "id": "S3",
   "org": "EDA – National Rational Antimicrobial Use Committee",
   "title": "National Guidelines for Preauthorization of Restricted Antimicrobials in Hospitals, Issue 4",
   "year": "2022",
   "url": "https://www.edaegypt.gov.eg/media/of1bgvnf/national-guidelines-for-preauthorization-of-restricted-ab-in-hospitals-issue-4.pdf",
   "used_for": "Egyptian preauthorization (restricted) list and the Watch/Reserve agents registered in Egypt"
  },
  {
   "id": "S4",
   "org": "EDA",
   "title": "National Guidance of Rational Antimicrobial Use in the Management of Skin and Soft Tissue Infection, EDREX:GU.CAP.Care.015",
   "year": "2025",
   "url": "https://www.edaegypt.gov.eg/media/wvqldwxa/guidance-for-the-use-of-antibiotics-in-skin.pdf",
   "used_for": "Egyptian hospital SSTI empiric regimens and durations"
  },
  {
   "id": "S5",
   "org": "Egyptian Health Council (EHC)",
   "title": "Urinary Tract Infection – national clinical practice guideline, last update 7 Sep 2025",
   "year": "2025",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=4511&id=682",
   "used_for": "cUTI, pyelonephritis, CA-UTI, urosepsis recommendations; ban on empiric fluoroquinolone in cUTI"
  },
  {
   "id": "S6",
   "org": "Egyptian Health Council (EHC)",
   "title": "Management of Sepsis and Septic Shock 2026",
   "year": "2026",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?id=760",
   "used_for": "Sepsis bundle, antibiotic timing, prolonged beta-lactam infusion, rules for empiric MDR, antifungal and anaerobic coverage"
  },
  {
   "id": "S7",
   "org": "Egyptian Health Council (EHC)",
   "title": "Management and Prevention of Peritonitis",
   "year": "2025",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/tool/print/index.php?id=733",
   "used_for": "Intra-abdominal infection principles: cultures, source control, short duration, antifungal rules"
  },
  {
   "id": "S8",
   "org": "ATS / IDSA (international)",
   "title": "Clinical Practice Guidelines for the Management of Adults With HAP/VAP",
   "year": "2016",
   "url": "https://www.idsociety.org/practice-guideline/hap_vap/",
   "used_for": "HAP/VAP empiric regimens – no Egyptian treatment guideline exists; flagged as international"
  },
  {
   "id": "S9",
   "org": "ERS/ESICM/ESCMID/ALAT (international)",
   "title": "International guidelines for the management of HAP/VAP",
   "year": "2017",
   "url": "https://publications.ersnet.org/content/erj/50/3/1700582.full",
   "used_for": "HAP/VAP MDR risk factors and when dual Gram-negative coverage is justified"
  },
  {
   "id": "S10",
   "org": "IDSA (international)",
   "title": "Clinical Practice Guidelines for Healthcare-Associated Ventriculitis and Meningitis",
   "year": "2017",
   "url": "https://www.idsociety.org/practice-guideline/healthcare-associated-ventriculitis-and-meningitis/",
   "used_for": "CNS device-related infection empiric regimens, intraventricular therapy – flagged as international"
  },
  {
   "id": "S11",
   "org": "IDSA (international)",
   "title": "Guidance on the Treatment of Antimicrobial-Resistant Gram-Negative Infections",
   "year": "2026",
   "url": "https://www.idsociety.org/practice-guideline/amr-guidance/",
   "used_for": "CRE, CRAB and DTR-P. aeruginosa targeted options where Egyptian guidance is silent"
  },
  {
   "id": "S12",
   "org": "EDA",
   "title": "National Guidance on Rational Antimicrobial Use Guided by Antibiogram Data",
   "year": "2026",
   "url": "https://edaegypt.gov.eg/media/joqnsv4i/guidance-final-antibiogram_-27-july.pdf",
   "used_for": "Empiric choice must follow the facility antibiogram; ICU-specific resistance thresholds"
  }
 ],
 "infections": [
  {
   "id": "hap_vap_no_mdr",
   "infection_en": "HAP / VAP – no risk factors for MDR",
   "infection_ar": "التهاب رئوي مكتسب من المستشفى أو المنفسة – بدون عوامل خطر مقاومة",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV",
     "freq": "every 6 hours",
     "duration": "7 days",
     "note_ar": "يُعطى على 3 ساعات في الحالات الشديدة"
    },
    {
     "drug": "Cefepime",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "7 days"
    },
    {
     "drug": "Meropenem",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "7 days",
     "note_ar": "مقيّد: موافقة مسبقة"
    },
    {
     "drug": "Levofloxacin",
     "dose": "750 mg IV",
     "freq": "once daily",
     "duration": "7 days",
     "note_ar": "مقيّد؛ تجنّبه لو فيه استخدام كينولون حديث"
    }
   ],
   "alternative": [
    {
     "drug": "Ceftazidime",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "7 days",
     "note_ar": "لو Pseudomonas محتملة وبدون خطر MDR"
    },
    {
     "drug": "Ertapenem",
     "dose": "1 g IV",
     "freq": "once daily",
     "duration": "7 days",
     "note_ar": "لو خطر ESBL عالي وما فيش تغطية Pseudomonas مطلوبة؛ مقيّد"
    }
   ],
   "restricted": [
    "Meropenem",
    "Ertapenem",
    "Levofloxacin",
    "Cefepime"
   ],
   "notes_ar": "عينة BAL/ETT ودم قبل أول جرعة. فانكومايسين لتغطية MRSA بس لو فيه عوامل خطر (مضاد وريدي حديث، دخول مستشفى أكتر من ٥ أيام، صدمة، ARDS، غسيل كلوي). مفيش دليل مصري لعلاج HAP/VAP – الموجود مصريًا هو دليل الوقاية فقط، فالاختيار هنا عالمي (ATS/IDSA + ERS) والجرعات من الفورمولاري المصري.",
   "sources": [
    "S8",
    "S9",
    "S1",
    "S2"
   ]
  },
  {
   "id": "hap_vap_mdr",
   "infection_en": "HAP / VAP – risk factors for MDR (CRAB, CRE, DTR-P. aeruginosa)",
   "infection_ar": "التهاب رئوي مكتسب من المستشفى/المنفسة – خطر مقاومة متعددة",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Meropenem",
     "dose": "2 g IV over 3 hours",
     "freq": "every 8 hours",
     "duration": "7–10 days",
     "note_ar": "الأساس لتغطية ESBL/CRE؛ مقيّد"
    },
    {
     "drug": "Amikacin",
     "dose": "20 mg/kg IV",
     "freq": "once daily",
     "duration": "7–10 days",
     "note_ar": "على الوزن المعدّل (120% من المثالي)؛ متابعة الكلى والمستويات"
    },
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "7–10 days",
     "note_ar": "لو فيه خطر MRSA؛ متابعة AUC"
    }
   ],
   "alternative": [
    {
     "drug": "Ceftazidime-avibactam",
     "dose": "2.5 g IV over 3 hours",
     "freq": "every 8 hours",
     "duration": "7–14 days",
     "note_ar": "CRE مثبت أو مشتبه (KPC/OXA-48)؛ مقيّد Reserve"
    },
    {
     "drug": "Ceftazidime-avibactam + Aztreonam",
     "dose": "2.5 g + 2 g IV over 3 hours",
     "freq": "CAZ-AVI q8h + aztreonam q6–8h",
     "duration": "7–14 days",
     "note_ar": "لو MBL (NDM)؛ مقيّد Reserve"
    },
    {
     "drug": "Colistimethate (CBA)",
     "dose": "2.5 mg/kg loading ثم 1.5 mg/kg",
     "freq": "every 12 hours",
     "duration": "7–10 days",
     "note_ar": "لو CRAB أو مفيش بديل؛ يُفضّل معاه سولباكتام بجرعة عالية"
    },
    {
     "drug": "Ampicillin-sulbactam (high dose)",
     "dose": "9 g (6 g ampicillin + 3 g sulbactam) IV over 4 hours",
     "freq": "every 8 hours",
     "duration": "7–10 days",
     "note_ar": "خيار CRAB الحساس للسولباكتام؛ مفيش إجماع على الجرعة المثلى"
    },
    {
     "drug": "Tigecycline",
     "dose": "100 mg loading ثم 50 mg",
     "freq": "every 12 hours",
     "duration": "7–14 days",
     "note_ar": "احتياطي؛ تركيزه في الدم منخفض – مش أساسي في تجرثم الدم"
    }
   ],
   "restricted": [
    "Meropenem",
    "Ceftazidime-avibactam",
    "Aztreonam",
    "Colistimethate",
    "Tigecycline",
    "Linezolid"
   ],
   "notes_ar": "القرار يمشي على الأنتيبيوجرام بتاع الرعاية: لو مقاومة P. aeruginosa أقل من 5% مش محتاج تغطية تجريبية ليها. المدة 7–10 أيام، و10–14 يوم لـ CRPA أو تجرثم الدم. مراجعة يومية وتخفيض بعد نتيجة الحساسية.",
   "sources": [
    "S2",
    "S11",
    "S12",
    "S1"
   ]
  },
  {
   "id": "cuti_pyelonephritis",
   "infection_en": "Complicated UTI / acute pyelonephritis – hospitalised",
   "infection_ar": "التهاب مسالك بولية معقّد أو التهاب حويضة وكلى – داخل المستشفى",
   "setting": "ward / ICU",
   "first_line": [
    {
     "drug": "Ceftriaxone",
     "dose": "1–2 g IV",
     "freq": "once daily",
     "duration": "7–14 days",
     "note_ar": "أو Cefotaxime 1–2 g q8h"
    },
    {
     "drug": "Amikacin",
     "dose": "15 mg/kg IV",
     "freq": "once daily",
     "duration": "7–14 days",
     "note_ar": "قوي للـ ESBL؛ متابعة الكلى والسمع"
    },
    {
     "drug": "Ampicillin + Gentamicin",
     "dose": "2 g IV q6h + 5 mg/kg IV q24h",
     "freq": "—",
     "duration": "7–14 days",
     "note_ar": "الوصفة المذكورة في الدليل المصري: أمينوجليكوزيد مع أو بدون أمبيسيلين"
    }
   ],
   "alternative": [
    {
     "drug": "Ertapenem",
     "dose": "1 g IV",
     "freq": "once daily",
     "duration": "7–14 days",
     "note_ar": "لو ESBL مشتبه؛ مقيّد"
    },
    {
     "drug": "Meropenem",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "7–14 days",
     "note_ar": "لو صدمة إنتانية أو مقاومة مثبتة؛ مقيّد"
    },
    {
     "drug": "Fosfomycin",
     "dose": "3 g PO",
     "freq": "single dose",
     "duration": "1 day",
     "note_ar": "للسيستيت فقط، مش لالتهاب الحويضة"
    }
   ],
   "restricted": [
    "Ertapenem",
    "Meropenem",
    "Ciprofloxacin",
    "Levofloxacin"
   ],
   "notes_ar": "دليل المجلس الصحي المصري: ممنوع الكينولونات تجريبيًا في الالتهاب المعقّد (خاصة قسم المسالك أو كينولون في آخر ٦ شهور). الكاربابينيم للـ MDR المثبت فقط. لازم إزالة/تغيير القسطرة وإصلاح العائق (حصوة/ضيق)، وإلا مش هيخف. المدة 7–14 يوم حسب معالجة العائق.",
   "sources": [
    "S5",
    "S1",
    "S2"
   ]
  },
  {
   "id": "ca_uti",
   "infection_en": "Catheter-associated UTI (CA-UTI)",
   "infection_ar": "التهاب مسالك بولية مرتبط بالقسطرة",
   "setting": "ward / ICU",
   "first_line": [
    {
     "drug": "Amoxicillin-clavulanate",
     "dose": "875/125 mg PO",
     "freq": "every 12 hours",
     "duration": "5–7 days",
     "note_ar": "لو المريض بيبلع ويستحمل الفم"
    },
    {
     "drug": "Nitrofurantoin",
     "dose": "100 mg PO",
     "freq": "every 12 hours",
     "duration": "5–7 days",
     "note_ar": "للسيستيت فقط؛ ممنوع لو CrCl أقل من 60"
    },
    {
     "drug": "Ceftriaxone",
     "dose": "1 g IV",
     "freq": "once daily",
     "duration": "5–7 days",
     "note_ar": "لو محتاج وريد"
    }
   ],
   "alternative": [
    {
     "drug": "Cefotaxime",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "5–7 days"
    },
    {
     "drug": "Gentamicin",
     "dose": "5 mg/kg IV",
     "freq": "once daily",
     "duration": "5–7 days",
     "note_ar": "لو حساسية بنسلين"
    }
   ],
   "restricted": [
    "Fluoroquinolones (ciprofloxacin, levofloxacin)"
   ],
   "notes_ar": "متعتبرش كل بكتيريا في المزرعة عدوى: مفيش علاج للـ asymptomatic bacteriuria إلا قبل إجراء مسالك أو في الحمل. خد العينة من القسطرة بأسالوب معقّم، وغيّر أو اشيل القسطرة لو ممكن. مفيش داعي للـ pyuria كدليل.",
   "sources": [
    "S5",
    "S2"
   ]
  },
  {
   "id": "urosepsis",
   "infection_en": "Urosepsis / uroseptic shock",
   "infection_ar": "إنتان أو صدمة إنتانية منشأها المسالك البولية",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Ceftriaxone",
     "dose": "2 g IV",
     "freq": "once daily",
     "duration": "7–10 days",
     "note_ar": "لو مفيش خطر مقاومة"
    },
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV over 3 hours",
     "freq": "every 6 hours",
     "duration": "7–10 days",
     "note_ar": "لو خطر مقاومة متوسط أو المريض في صدمة"
    }
   ],
   "alternative": [
    {
     "drug": "Meropenem",
     "dose": "1–2 g IV over 3 hours",
     "freq": "every 8 hours",
     "duration": "7–10 days",
     "note_ar": "صدمة إنتانية + خطر ESBL/CRE؛ مقيّد"
    },
    {
     "drug": "Amikacin",
     "dose": "20 mg/kg IV",
     "freq": "once daily",
     "duration": "7–10 days",
     "note_ar": "مع أو بدون سيفالوسبورين حسب الأنتيبيوجرام"
    }
   ],
   "restricted": [
    "Meropenem",
    "Piperacillin-tazobactam (Watch)",
    "Fluoroquinolones"
   ],
   "notes_ar": "دليل المجلس الصحي المصري للـ urosepsis: qSOFA، ومزرعة بول + مجموعتين دم قبل المضاد، ولاكتات. السؤال الأهم: هل فيه انسداد يحتاج تصريف عاجل (نيفروستومي أو دبل J) – من غير تصريف المضاد لوحده مش هيكفي. الجرعات تُعدّل بالـ CrCl.",
   "sources": [
    "S5",
    "S6",
    "S1"
   ]
  },
  {
   "id": "bsi_clabsi",
   "infection_en": "Bacteraemia / CLABSI – empiric and targeted",
   "infection_ar": "تجرثم دم أو عدوى دم مرتبطة بالقسطرة الوريدية المركزية",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV (loading 25–30 mg/kg لو حاد)",
     "freq": "every 8–12 hours",
     "duration": "10–14 days",
     "note_ar": "تغطية تجريبية لـ MRSA في الرعاية لحد نتيجة الحساسية؛ متابعة AUC"
    },
    {
     "drug": "Cefepime",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "10–14 days",
     "note_ar": "تغطية جرام سالب تجريبية لو المصدر مش واضح"
    },
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV over 3 hours",
     "freq": "every 6 hours",
     "duration": "10–14 days",
     "note_ar": "بديل للجرام سالب + تغطية لاهوائية لو مصدر بطني محتمل"
    }
   ],
   "alternative": [
    {
     "drug": "Cefazolin",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "≥14 days",
     "note_ar": "علاج موجّه لـ MSSA (أفضل من فانكومايسين)"
    },
    {
     "drug": "Daptomycin",
     "dose": "8–12 mg/kg IV",
     "freq": "once daily",
     "duration": "10–14 days",
     "note_ar": "لو MRSA مقاوم للفانكومايسين أو فشل علاج؛ مقيّد Reserve"
    },
    {
     "drug": "Linezolid",
     "dose": "600 mg IV",
     "freq": "every 12 hours",
     "duration": "10–14 days",
     "note_ar": "بديل لـ MRSA في الرئة؛ مقيّد Reserve"
    }
   ],
   "restricted": [
    "Vancomycin (Watch)",
    "Daptomycin",
    "Linezolid"
   ],
   "notes_ar": "مجموعتين دم من مكانين قبل المضاد. القسطرة المركزية تتشال لو مشتبه CLABSI أو مثبت، وده جزء من العلاج مش اختياري. المدة 10–14 يوم من أول يوم تكون فيه الدم سالب، وحسب المصدر (endocarditis تحتاج مدة أطول).",
   "sources": [
    "S2",
    "S1",
    "S3"
   ]
  },
  {
   "id": "bsi_cre",
   "infection_en": "Bloodstream infection due to CRE / CRAB",
   "infection_ar": "تجرثم دم بسبب ميكروب مقاوم للكاربابينيم (CRE) أو Acinetobacter مقاوم",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Ceftazidime-avibactam",
     "dose": "2.5 g IV over 3 hours",
     "freq": "every 8 hours",
     "duration": "7–14 days",
     "note_ar": "الأفضل لـ KPC/OXA-48؛ مقيّد Reserve"
    },
    {
     "drug": "Ceftazidime-avibactam + Aztreonam",
     "dose": "2.5 g + 2 g IV",
     "freq": "CAZ-AVI q8h + aztreonam q6–8h",
     "duration": "7–14 days",
     "note_ar": "لو MBL (NDM/VIM)؛ مقيّد Reserve"
    }
   ],
   "alternative": [
    {
     "drug": "Meropenem (high dose, prolonged infusion)",
     "dose": "2 g IV over 3 hours",
     "freq": "every 8 hours",
     "duration": "7–14 days",
     "note_ar": "لو MIC منخفض (أقل من 8)؛ مقيّد"
    },
    {
     "drug": "Colistimethate (CBA)",
     "dose": "2.5 mg/kg loading ثم 1.5 mg/kg",
     "freq": "every 12 hours",
     "duration": "7–14 days",
     "note_ar": "لازم معاه جرعة عالية من سولباكتام أو كاربابينيم حسب الحساسية"
    },
    {
     "drug": "Tigecycline",
     "dose": "100 mg loading ثم 50 mg",
     "freq": "every 12 hours",
     "duration": "7–14 days",
     "note_ar": "احتياطي؛ تركيزه في الدم منخفض – مش أساسي في التجرثم"
    }
   ],
   "restricted": [
    "Ceftazidime-avibactam",
    "Aztreonam",
    "Colistimethate",
    "Tigecycline",
    "Meropenem"
   ],
   "notes_ar": "حدّد آلية المقاومة (KPC / OXA-48 / NDM) قبل الاختيار – الاختيار بيختلف تمامًا. المدة 7–14 يوم. المصدر المتوقع للعدوى لازم يتشال (قسطرة، بول، جرح)؛ غير كده الارتكاس بيفضل مستمر.",
   "sources": [
    "S2",
    "S11",
    "S3"
   ]
  },
  {
   "id": "community_meningitis",
   "infection_en": "Community-acquired bacterial meningitis",
   "infection_ar": "التهاب سحايا بكتيري مكتسب من المجتمع",
   "setting": "ICU / ward",
   "first_line": [
    {
     "drug": "Ceftriaxone",
     "dose": "2 g IV",
     "freq": "every 12 hours",
     "duration": "7–14 days (21 for pneumococcus)",
     "note_ar": "الجرعة القصوى 4 g/يوم"
    },
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "مع السيفالوسبورين لحد ما تظهر الحساسية",
     "note_ar": "لتغطية pneumococcus مقاوم"
    },
    {
     "drug": "Ampicillin",
     "dose": "2 g IV",
     "freq": "every 4 hours",
     "duration": "≥21 days لو Listeria",
     "note_ar": "يُضاف لو السن أكبر من 50 أو نقص مناعة"
    }
   ],
   "alternative": [
    {
     "drug": "Cefotaxime",
     "dose": "2 g IV",
     "freq": "every 4–6 hours",
     "duration": "7–21 days",
     "note_ar": "بديل مكافئ للسيفترياكسون"
    },
    {
     "drug": "Meropenem",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "7–21 days",
     "note_ar": "لو مقاومة سيفالوسبورين مثبتة أو ما بعد جراحة عصبية؛ مقيّد"
    }
   ],
   "restricted": [
    "Meropenem",
    "Vancomycin (Watch)"
   ],
   "notes_ar": "ديكساميثازون قبل أو مع أول جرعة مضاد لو pneumococcus محتمل (ممارسة معتادة – مش من مصدر مصري، راجع بروتوكول المستشفى). مفيش دليل مصري منشور لالتهاب السحايا البكتيري عند الكبار – الموجود مصريًا أدلة الأطفال والوقاية؛ الجرعات من الفورمولاري المصري والاختيار يحتاج تأكيد محلي.",
   "sources": [
    "S1",
    "S10"
   ]
  },
  {
   "id": "hca_ventriculitis",
   "infection_en": "Healthcare-associated ventriculitis / meningitis (shunt, EVD, post-neurosurgery)",
   "infection_ar": "التهاب سحايا أو بطينات مرتبط بالرعاية (شنت، درناج خارجي، بعد جراحة عصبية)",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "10–14 days",
     "note_ar": "تغطية staphylococci مقاومة"
    },
    {
     "drug": "Cefepime",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "10–14 days",
     "note_ar": "تغطية جرام سالب بما فيها Pseudomonas"
    },
    {
     "drug": "Meropenem",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "10–14 days",
     "note_ar": "لو خطر ESBL عالي أو بعد جراحة؛ مقيّد"
    }
   ],
   "alternative": [
    {
     "drug": "Ceftazidime",
     "dose": "2 g IV",
     "freq": "every 8 hours",
     "duration": "10–14 days",
     "note_ar": "بديل لـ Pseudomonas"
    },
    {
     "drug": "Colistimethate (intraventricular)",
     "dose": "125,000 IU/day (about 10 mg CBA)",
     "freq": "once daily",
     "duration": "حسب الاستجابة",
     "note_ar": "لو جرام سالب مقاوم للكاربابينيم؛ مقيّد Reserve – يحتاج قرار فريق"
    }
   ],
   "restricted": [
    "Meropenem",
    "Colistimethate",
    "Ceftazidime-avibactam"
   ],
   "notes_ar": "لازم عينة CSF من الشنت/الدرناج قبل المضاد، وتغيير أو إزالة الجهاز الملوّث هو الأساس. مفيش دليل مصري منشور للحالة دي – المرجع عالمي (IDSA 2017) والجرعات من الفورمولاري المصري.",
   "sources": [
    "S10",
    "S1",
    "S2"
   ]
  },
  {
   "id": "sepsis_empiric",
   "infection_en": "Sepsis / septic shock – empiric rules",
   "infection_ar": "إنتان أو صدمة إنتانية – قواعد الاختيار التجريبي",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Prolonged-infusion beta-lactam (per source)",
     "dose": "جرعة تحميل ثم تسريب ممتد",
     "freq": "حسب الدواء والمصدر",
     "duration": "7–10 days typical",
     "note_ar": "توصية قوية: تسريب ممتد أفضل من البلعة السريعة"
    },
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "حتى استبعاد MRSA",
     "note_ar": "لو خطر MRSA أو صدمة أو خط مركزي"
    }
   ],
   "alternative": [
    {
     "drug": "Antifungal (echinocandin)",
     "dose": "حسب الدواء",
     "freq": "once daily",
     "duration": "حتى استبعاد الفطريات",
     "note_ar": "مش تجريبي روتيني – للحالات عالية الخطورة فقط"
    }
   ],
   "restricted": [
    "Meropenem",
    "Colistimethate",
    "Ceftazidime-avibactam",
    "Antifungals"
   ],
   "notes_ar": "دليل المجلس الصحي المصري (2026): مضاد فوري لو الصدمة أو الاحتمال عالي، تغطية MDR تجريبيًا بس لو فيه خطر واضح، من غير مضاد فطري تجريبي، وتغطية لاهوائية بس لو فيه خطر (بطني/حوض). مراجعة يومية وتوقيف المضاد لو التشخيص اتغير.",
   "sources": [
    "S6",
    "S2"
   ]
  },
  {
   "id": "ssti_cellulitis",
   "infection_en": "Cellulitis / erysipelas – hospitalised, moderate to severe",
   "infection_ar": "التهاب نسيج خلوي أو حمرة – داخل المستشفى، متوسط إلى شديد",
   "setting": "ward / ICU",
   "first_line": [
    {
     "drug": "Cefazolin",
     "dose": "1–2 g IV",
     "freq": "every 8 hours",
     "duration": "7–14 days",
     "note_ar": "الحالة غير القيحية المتوسطة؛ Access"
    },
    {
     "drug": "Ceftriaxone",
     "dose": "1–2 g IV",
     "freq": "once daily",
     "duration": "7–14 days"
    },
    {
     "drug": "Amoxicillin-clavulanate",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "7–14 days"
    }
   ],
   "alternative": [
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "7–14 days",
     "note_ar": "لو خطر CA-MRSA أو فشل الخط الأول أو المريض حرج"
    },
    {
     "drug": "Linezolid",
     "dose": "600 mg IV",
     "freq": "every 12 hours",
     "duration": "7–14 days",
     "note_ar": "بديل لـ MRSA؛ مقيّد Reserve"
    },
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV",
     "freq": "every 6 hours",
     "duration": "7–14 days",
     "note_ar": "لو عدوى مختلطة (جرام سالب + MRSA + لاهوائي)"
    }
   ],
   "restricted": [
    "Vancomycin (Watch)",
    "Linezolid",
    "Piperacillin-tazobactam (Watch)"
   ],
   "notes_ar": "دليل هيئة الدواء المصرية للجلد (2025): المدة 7–14 يوم، والمضاد الوريدي يستمر لحد التحسن والقدرة على الفم. الخراج أساسه تصريف جراحي مش مضاد. ضمّ فانكومايسين لو فيه خطر MRSA (تلامس حديث، دخول مستشفى في آخر سنة، مضاد في آخر 90 يوم، إدمان وريدي).",
   "sources": [
    "S4",
    "S1"
   ]
  },
  {
   "id": "ssti_necrotizing",
   "infection_en": "Necrotizing fasciitis",
   "infection_ar": "التهاب لفافة نخري",
   "setting": "ICU / OR",
   "first_line": [
    {
     "drug": "Vancomycin",
     "dose": "15–20 mg/kg IV",
     "freq": "every 8–12 hours",
     "duration": "حتى توقف التنضير",
     "note_ar": "أو Linezolid 600 mg q12h"
    },
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV",
     "freq": "every 6 hours",
     "duration": "حتى توقف التنضير والتحسن",
     "note_ar": "مع فانكومايسين"
    },
    {
     "drug": "Clindamycin",
     "dose": "600–900 mg IV",
     "freq": "every 8 hours",
     "duration": "مع الخط الأول",
     "note_ar": "لوقف إنتاج السموم في العدوى بالـ streptococci/الكلوستريديا"
    }
   ],
   "alternative": [
    {
     "drug": "Meropenem",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "حسب الاستجابة",
     "note_ar": "بديل pip-tazo؛ مقيّد"
    },
    {
     "drug": "Imipenem-cilastatin",
     "dose": "500 mg IV",
     "freq": "every 6 hours",
     "duration": "حسب الاستجابة",
     "note_ar": "مقيّد"
    }
   ],
   "restricted": [
    "Vancomycin (Watch)",
    "Linezolid",
    "Meropenem",
    "Imipenem-cilastatin"
   ],
   "notes_ar": "الجراحة الفورية هي العلاج الأساسي – المضاد لوحده مش كفاية. الاستشارة الجراحية من أول دقيقة. المدة: لحد ما التنضير ميبقاش محتاج، والتحسن الإكليني، ومرور 48–72 ساعة بدون حرارة (دليل EDA).",
   "sources": [
    "S4",
    "S1"
   ]
  },
  {
   "id": "iai_community",
   "infection_en": "Intra-abdominal infection – community-acquired",
   "infection_ar": "عدوى داخل البطن مكتسبة من المجتمع",
   "setting": "ward / ICU",
   "first_line": [
    {
     "drug": "Ceftriaxone + Metronidazole",
     "dose": "2 g IV + 500 mg IV",
     "freq": "once daily + every 8 hours",
     "duration": "5–7 days",
     "note_ar": "بعد التحكم في المصدر"
    },
    {
     "drug": "Piperacillin-tazobactam",
     "dose": "4.5 g IV",
     "freq": "every 6 hours",
     "duration": "5–7 days",
     "note_ar": "خط واحد يغطي جرام سالب ولاهوائي"
    }
   ],
   "alternative": [
    {
     "drug": "Cefotaxime + Metronidazole",
     "dose": "2 g IV + 500 mg IV",
     "freq": "every 8 hours",
     "duration": "5–7 days"
    },
    {
     "drug": "Ciprofloxacin + Metronidazole",
     "dose": "400 mg IV + 500 mg IV",
     "freq": "every 12 hours + every 8 hours",
     "duration": "5–7 days",
     "note_ar": "لو حساسية بنسلين؛ مقيّد"
    },
    {
     "drug": "Ertapenem",
     "dose": "1 g IV",
     "freq": "once daily",
     "duration": "5–7 days",
     "note_ar": "خط واحد لو خطر ESBL؛ مقيّد"
    }
   ],
   "restricted": [
    "Ertapenem",
    "Piperacillin-tazobactam (Watch)",
    "Ciprofloxacin"
   ],
   "notes_ar": "دليل المجلس الصحي المصري للالتهاب البريتوني: مضاد عريض الطيف وريدي بعد أخذ العينات، والتحكم في المصدر أهم من المضاد، والمدة تُقصّر لما المصدر يتضبط (5–7 أيام). مفيش مضاد فطري تجريبي في العدوى المجتمعية غير الشديدة.",
   "sources": [
    "S7",
    "S2",
    "S1"
   ]
  },
  {
   "id": "iai_healthcare",
   "infection_en": "Intra-abdominal infection – healthcare-associated / MDR risk",
   "infection_ar": "عدوى داخل البطن مرتبطة بالرعاية أو بخطر مقاومة",
   "setting": "ICU",
   "first_line": [
    {
     "drug": "Meropenem",
     "dose": "1 g IV",
     "freq": "every 8 hours",
     "duration": "5–7 days",
     "note_ar": "بعد التحكم في المصدر؛ مقيّد"
    },
    {
     "drug": "Metronidazole",
     "dose": "500 mg IV",
     "freq": "every 8 hours",
     "duration": "5–7 days",
     "note_ar": "تغطية لاهوائية إضافية لو مش متغطية"
    }
   ],
   "alternative": [
    {
     "drug": "Ceftazidime-avibactam + Metronidazole",
     "dose": "2.5 g IV over 3 hours + 500 mg IV",
     "freq": "every 8 hours",
     "duration": "5–14 days",
     "note_ar": "لو CRE مثبت؛ مقيّد Reserve"
    },
    {
     "drug": "Tigecycline",
     "dose": "100 mg loading ثم 50 mg",
     "freq": "every 12 hours",
     "duration": "5–14 days",
     "note_ar": "لو مقاومة متعددة وما فيش بديل؛ مقيّد"
    },
    {
     "drug": "Echinocandin (caspofungin/micafungin)",
     "dose": "حسب الدواء",
     "freq": "once daily",
     "duration": "10–14 days",
     "note_ar": "لو خمائر في الفحص المباشر أو المزرعة؛ مقيّد"
    }
   ],
   "restricted": [
    "Meropenem",
    "Ceftazidime-avibactam",
    "Tigecycline",
    "Echinocandins"
   ],
   "notes_ar": "الدليل المصري: في العدوى المرتبطة بالرعاية يُفترض وجود Enterobacteriaceae مقاومة و MRSA و Enterococcus، فلازم تغطيتها تجريبيًا لحد نتيجة المزرعة. المضاد الفطري يبدأ لو الخمائر ظهرت في الفحص المباشر. المدة 5–7 أيام بعد التحكم في المصدر.",
   "sources": [
    "S2",
    "S7",
    "S1"
   ]
  }
 ],
 "drugs": [
  {
   "name": "Vancomycin",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial"
   ],
   "adult_dose": "15–20 mg/kg/dose IV every 8–12 h; loading 25–30 mg/kg in severe infection",
   "weight_based": {
    "mg_per_kg": [
     15,
     20
    ],
    "max_mg_per_dose": 3000
   },
   "target": "AUC/MIC 400–600; trough 10–20 mg/L for serious infection",
   "renal": [
    {
     "crcl": ">90",
     "dose": "loading 25–30 mg/kg, then 15–20 mg/kg every 8–12 h"
    },
    {
     "crcl": "50–90",
     "dose": "loading 20–25 mg/kg, then 15–20 mg/kg every 12 h"
    },
    {
     "crcl": "15–<50",
     "dose": "loading 20–25 mg/kg, then 10–15 mg/kg every 24 h"
    },
    {
     "crcl": "<15",
     "dose": "loading dose then redose by serum level"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Teicoplanin",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "200 mg vial",
    "400 mg vial"
   ],
   "adult_dose": "loading 6 mg/kg IV every 12 h for 3 doses, then 6 mg/kg once daily; severe infection 12 mg/kg",
   "weight_based": {
    "mg_per_kg": [
     6,
     12
    ],
    "max_mg_per_dose": 800
   },
   "renal": [
    {
     "crcl": "30–80",
     "dose": "half the maintenance dose daily, or full dose every 2 days"
    },
    {
     "crcl": "<30",
     "dose": "one-third of the dose daily, or full dose every 3 days"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Linezolid",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "600 mg tablet",
    "600 mg/300 mL infusion"
   ],
   "adult_dose": "600 mg IV/PO every 12 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no adjustment needed"
    }
   ],
   "warnings_ar": "أكتر من أسبوعين: خطر سمية دموية وعصبية – متابعة CBC",
   "source": "S1"
  },
  {
   "name": "Daptomycin",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "500 mg vial (listed in EDA Reserve list; no formulary monograph)"
   ],
   "adult_dose": "8–12 mg/kg IV once daily (VRE, MRSA bacteraemia)",
   "weight_based": {
    "mg_per_kg": [
     8,
     12
    ],
    "max_mg_per_dose": null
   },
   "renal": [
    {
     "crcl": "<30",
     "dose": "dose interval every 48 h (per label); confirm locally"
    }
   ],
   "source": "S2"
  },
  {
   "name": "Meropenem",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial"
   ],
   "adult_dose": "500 mg every 6 h or 1 g every 8 h; meningitis 2 g every 8 h; MDR 2 g over 3 h every 8 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": ">50",
     "dose": "no adjustment (1 g q8h)"
    },
    {
     "crcl": "25–50",
     "dose": "1 g every 12 h"
    },
    {
     "crcl": "10–25",
     "dose": "500 mg every 12 h"
    },
    {
     "crcl": "<10",
     "dose": "500 mg every 24 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Imipenem-cilastatin",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "500 mg vial"
   ],
   "adult_dose": "500 mg every 6 h or 1 g every 8 h (max 4 g/day)",
   "weight_based": null,
   "renal": [
    {
     "crcl": "60–90",
     "dose": "400 mg every 6 h (for 500 q6h regimen); 500 mg every 6 h (for 1 g q8h regimen)"
    },
    {
     "crcl": "30–60",
     "dose": "300 mg every 6 h; 500 mg every 8 h"
    },
    {
     "crcl": "15–30",
     "dose": "200 mg every 6 h; 500 mg every 12 h"
    },
    {
     "crcl": "<15",
     "dose": "avoid unless haemodialysis within 48 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ertapenem",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "1 g vial"
   ],
   "adult_dose": "1 g IV once daily",
   "weight_based": null,
   "renal": [
    {
     "crcl": "≤30",
     "dose": "500 mg once daily"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ceftazidime-avibactam",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "2.5 g vial (2 g ceftazidime / 0.5 g avibactam)"
   ],
   "adult_dose": "2.5 g IV over 2–3 h every 8 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": ">50",
     "dose": "2.5 g every 8 h"
    },
    {
     "crcl": "31–50",
     "dose": "1.25 g every 8 h"
    },
    {
     "crcl": "16–30",
     "dose": "0.94 g every 12 h"
    },
    {
     "crcl": "6–15",
     "dose": "0.94 g every 24 h"
    },
    {
     "crcl": "≤5",
     "dose": "0.94 g every 48 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ceftriaxone",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "250 mg vial",
    "500 mg vial",
    "1 g vial",
    "2 g vial"
   ],
   "adult_dose": "1–2 g IV/IM once daily or divided every 12 h; meningitis 2 g every 12 h; max 4 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no adjustment; if combined renal and hepatic failure max 2 g/day"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Cefotaxime",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial"
   ],
   "adult_dose": "1 g every 12 h; 1–2 g every 8 h for severe infection; 2 g every 6–8 h for high-dose; max 12 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": "<20",
     "dose": "reduce the dose by 50%"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ceftazidime",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "250 mg vial",
    "500 mg vial",
    "1 g vial",
    "2 g vial"
   ],
   "adult_dose": "1–2 g IV every 8 h; severe/life-threatening 2 g every 8 h; extended infusion 2 g over 3–4 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "31–50",
     "dose": "1 g every 12 h (for 1 g q8h) or 2 g every 12 h (for 2 g q8h)"
    },
    {
     "crcl": "16–30",
     "dose": "1 g every 24 h (for 1 g q8h) or 2 g every 24 h (for 2 g q8h)"
    },
    {
     "crcl": "<15",
     "dose": "500 mg every 24 h (for 1 g q8h) or 1 g every 24 h (for 2 g q8h)"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Cefepime",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial",
    "2 g vial"
   ],
   "adult_dose": "1–2 g IV every 8–12 h; Pseudomonas 2 g every 8 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": ">60",
     "dose": "no adjustment"
    },
    {
     "crcl": "30–60",
     "dose": "1 g every 24 h / 2 g every 24 h / 2 g every 12 h depending on the usual dose"
    },
    {
     "crcl": "11–29",
     "dose": "500 mg every 24 h / 1 g every 24 h / 2 g every 24 h"
    },
    {
     "crcl": "<11",
     "dose": "250 mg every 24 h / 500 mg every 24 h / 1 g every 24 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Cefazolin",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial"
   ],
   "adult_dose": "1–2 g IV every 8 h; MSSA pneumonia 2 g every 8 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "≥50",
     "dose": "1–2 g every 8 h"
    },
    {
     "crcl": "30–<50",
     "dose": "1–2 g every 8–12 h"
    },
    {
     "crcl": "10–<30",
     "dose": "500 mg–1 g every 12 h"
    },
    {
     "crcl": "≤10 or haemodialysis",
     "dose": "500 mg–1 g every 24 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Piperacillin-tazobactam",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "2.25 g vial",
    "4.5 g vial"
   ],
   "adult_dose": "3.375 g every 6 h (mild-moderate); 4.5 g every 6–8 h (severe); Pseudomonas 4.5 g every 6 h; max 18 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": ">40",
     "dose": "4.5 g every 6–8 h"
    },
    {
     "crcl": "20–40",
     "dose": "2.25 g every 6 h"
    },
    {
     "crcl": "<20",
     "dose": "2.25 g every 8 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ampicillin-sulbactam",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "1.5 g vial",
    "3 g vial"
   ],
   "adult_dose": "1.5–3 g IV/IM every 6 h (max 12 g/day); CRAB high dose 9 g every 8 h over 4 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "≥30",
     "dose": "no adjustment"
    },
    {
     "crcl": "15–29",
     "dose": "1.5–3 g every 12 h"
    },
    {
     "crcl": "5–14",
     "dose": "1.5–3 g every 24 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Amoxicillin-clavulanate",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "1.2 g vial",
    "625 mg tablet",
    "1 g tablet"
   ],
   "adult_dose": "IV 1 g every 8 h or 2 g every 8–12 h; PO 875/125 mg every 12 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "≥30",
     "dose": "no adjustment"
    },
    {
     "crcl": "10–<30",
     "dose": "250–500 mg PO every 12 h; IV dosing interval extended to 12 h"
    },
    {
     "crcl": "<10",
     "dose": "250–500 mg every 12–24 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Colistimethate (CBA)",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "1 million IU vial",
    "2 million IU vial"
   ],
   "adult_dose": "loading 2.5 mg CBA/kg, then 1.5 mg CBA/kg every 12 h; max 360 mg CBA/day",
   "weight_based": {
    "mg_per_kg_loading": 2.5,
    "mg_per_kg_maintenance": 1.5,
    "max_daily_mg": 360
   },
   "renal": [
    {
     "crcl": "≥80",
     "dose": "2.5–5 mg CBA/kg/day divided every 12 h"
    },
    {
     "crcl": "50–79",
     "dose": "2.5–3.8 mg CBA/kg/day divided every 12 h"
    },
    {
     "crcl": "30–49",
     "dose": "2.5 mg CBA/kg/day once daily or divided every 12 h"
    },
    {
     "crcl": "10–29",
     "dose": "1.5 mg CBA/kg every 36 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Amikacin",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "100 mg/2 mL",
    "250 mg/2 mL",
    "500 mg/2 mL",
    "1 g/4 mL"
   ],
   "adult_dose": "15–20 mg/kg once daily; CRPA 15 mg/kg; severe 20 mg/kg; use adjusted body weight (120% of IBW)",
   "weight_based": {
    "mg_per_kg": [
     15,
     20
    ],
    "max_mg_per_dose": 1500
   },
   "renal": [
    {
     "crcl": "≥60",
     "dose": "no adjustment"
    },
    {
     "crcl": "40–<60",
     "dose": "5–7.5 mg/kg every 12 h"
    },
    {
     "crcl": "20–<40",
     "dose": "5–7.5 mg/kg every 24 h"
    },
    {
     "crcl": "<20",
     "dose": "5–7.5 mg/kg every 48 h (level-guided)"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Gentamicin",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "20 mg/2 mL",
    "40 mg/2 mL",
    "80 mg/2 mL"
   ],
   "adult_dose": "5–7 mg/kg once daily (extended interval); conventional 3–5 mg/kg/day divided every 8 h",
   "weight_based": {
    "mg_per_kg": [
     5,
     7
    ],
    "max_mg_per_dose": 560
   },
   "renal": [
    {
     "crcl": "≥60",
     "dose": "every 24 h"
    },
    {
     "crcl": "40–<60",
     "dose": "every 36 h"
    },
    {
     "crcl": "20–<40",
     "dose": "every 48 h"
    },
    {
     "crcl": "<20",
     "dose": "one dose then level-guided"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Ciprofloxacin",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "250 mg tablet",
    "500 mg tablet",
    "200 mg/100 mL infusion"
   ],
   "adult_dose": "400 mg IV every 8–12 h or 500–750 mg PO every 12 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": ">=30",
     "dose": "no adjustment needed"
    },
    {
     "crcl": "<30",
     "dose": "400 mg IV every 24 h (or 500 mg PO every 24 h)"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Levofloxacin",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "250 mg tablet",
    "500 mg tablet",
    "500 mg/100 mL infusion"
   ],
   "adult_dose": "500–750 mg IV/PO once daily",
   "weight_based": null,
   "renal": [
    {
     "crcl": "50–80",
     "dose": "no adjustment for 500 mg; 750 mg every 48 h"
    },
    {
     "crcl": "20–49",
     "dose": "initial 500 mg then 250 mg every 24 h"
    },
    {
     "crcl": "10–19",
     "dose": "initial 500 mg then 250 mg every 48 h"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Metronidazole",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "250 mg tablet",
    "500 mg tablet",
    "500 mg/100 mL infusion"
   ],
   "adult_dose": "500 mg IV every 8 h (intra-abdominal); 500 mg every 6 h (necrotizing infection)",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no renal adjustment; in severe hepatic impairment reduce the dose by 50%"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Clindamycin",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "150 mg capsule",
    "300 mg capsule",
    "600 mg/4 mL injection"
   ],
   "adult_dose": "600–900 mg IV every 8 h; severe 1.2–2.7 g/day divided; life-threatening up to 4.8 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no adjustment needed"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Tigecycline",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "50 mg vial"
   ],
   "adult_dose": "100 mg loading then 50 mg every 12 h; severe hepatic impairment 25 mg every 12 h",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no renal adjustment"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Aztreonam",
   "aware": "Reserve",
   "restricted": true,
   "forms_egypt": [
    "500 mg vial",
    "1 g vial",
    "2 g vial"
   ],
   "adult_dose": "1–2 g IV every 8–12 h; severe/Pseudomonas 2 g every 6–8 h over 3 h; max 8 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": "10–30",
     "dose": "50% of the usual dose at the usual interval"
    },
    {
     "crcl": "<10",
     "dose": "25% of the usual dose at the usual interval"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Nitrofurantoin",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "50 mg capsule",
    "100 mg capsule"
   ],
   "adult_dose": "50–100 mg PO every 6 h or 100 mg every 12 h (dual release), 5–7 days",
   "weight_based": null,
   "renal": [
    {
     "crcl": "<60",
     "dose": "contraindicated"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Fosfomycin",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "3 g sachet"
   ],
   "adult_dose": "3 g PO single dose (uncomplicated cystitis only)",
   "weight_based": null,
   "renal": [
    {
     "crcl": "<50",
     "dose": "prolonged elimination – monitor, avoid in severe impairment"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Trimethoprim-sulfamethoxazole",
   "aware": "Access",
   "restricted": false,
   "forms_egypt": [
    "480 mg tablet",
    "960 mg tablet",
    "400/80 mg injection"
   ],
   "adult_dose": "8–12 mg/kg/day (trimethoprim component) divided every 8–12 h; max 960 mg TMP/day",
   "weight_based": {
    "mg_per_kg_per_day_tmp": [
     8,
     12
    ],
    "max_daily_mg_tmp": 960
   },
   "renal": [
    {
     "crcl": "15–30",
     "dose": "about 50% of the usual dose"
    },
    {
     "crcl": "<15",
     "dose": "25–50% of the usual dose; use with caution"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Azithromycin",
   "aware": "Watch",
   "restricted": true,
   "forms_egypt": [
    "250 mg tablet",
    "500 mg tablet",
    "500 mg vial"
   ],
   "adult_dose": "500 mg IV once daily (in combination regimens); PO 500 mg day 1 then 250 mg days 2–5",
   "weight_based": null,
   "renal": [
    {
     "crcl": "any",
     "dose": "no adjustment; caution if GFR <10"
    }
   ],
   "source": "S1"
  },
  {
   "name": "Cefoperazone-sulbactam",
   "aware": "Watch",
   "restricted": false,
   "forms_egypt": [
    "1 g vial",
    "2 g vial"
   ],
   "adult_dose": "1–2 g (cefoperazone) IV/IM every 12 h; serious infection up to 160 mg/kg/day; max 4 g/day",
   "weight_based": null,
   "renal": [
    {
     "crcl": "15–30",
     "dose": "max 1 g sulbactam every 12 h"
    },
    {
     "crcl": "<15",
     "dose": "max 500 mg sulbactam every 12 h"
    }
   ],
   "source": "S1"
  }
 ],
 "restricted_list": {
  "source": "S3",
  "note_ar": "دي قائمة هيئة الدواء المصرية للأدوية اللي محتاجة موافقة مسبقة قبل الصرف في المستشفى، مع تصنيف AWaRe للأدوية المسجلة في مصر.",
  "preauthorization": [
   "Colistin IV",
   "Tigecycline",
   "Aztreonam",
   "Ceftaroline fosamil",
   "Ceftazidime-avibactam",
   "Ceftolozane-tazobactam",
   "Tedizolid",
   "Carbapenems (meropenem, imipenem-cilastatin, ertapenem)",
   "Azithromycin",
   "Fluoroquinolones (ciprofloxacin, ofloxacin, levofloxacin)",
   "Teicoplanin",
   "Linezolid",
   "Aminoglycosides (gentamicin, amikacin)"
  ],
  "reserve_aware_egypt": [
   "Aztreonam",
   "Ceftaroline fosamil",
   "Ceftazidime-avibactam",
   "Ceftolozane-tazobactam",
   "Colistimethate IV/oral",
   "Linezolid",
   "Tedizolid",
   "Tigecycline",
   "Dalbavancin",
   "Daptomycin"
  ],
  "watch_aware_egypt": [
   "Azithromycin",
   "Cefepime",
   "Cefotaxime",
   "Ceftazidime",
   "Ceftriaxone",
   "Cefoperazone",
   "Cefoperazone-sulbactam",
   "Ciprofloxacin",
   "Levofloxacin",
   "Moxifloxacin",
   "Ertapenem",
   "Imipenem-cilastatin",
   "Meropenem",
   "Piperacillin-tazobactam",
   "Teicoplanin",
   "Vancomycin",
   "Fosfomycin",
   "Nitrofurantoin"
  ],
  "access_aware_egypt": [
   "Amikacin",
   "Amoxicillin",
   "Amoxicillin-clavulanate",
   "Ampicillin",
   "Ampicillin-sulbactam",
   "Cefazolin",
   "Cephalexin",
   "Clindamycin",
   "Doxycycline",
   "Gentamicin",
   "Metronidazole",
   "Nitrofurantoin",
   "Sulfamethoxazole-trimethoprim",
   "Sultamicillin",
   "Chloramphenicol"
  ]
 },
 "duration_table": {
  "source": "S2",
  "note_ar": "مدد العلاج حسب الدليل المصري (EDA) – تُقصّر لو المصدر اتضبط والعلامات تحسّنت.",
  "rows": [
   {
    "syndrome": "VAP / HAP",
    "duration": "7–10 days"
   },
   {
    "syndrome": "Complicated UTI",
    "duration": "10 days"
   },
   {
    "syndrome": "Catheter-associated UTI",
    "duration": "5–7 days"
   },
   {
    "syndrome": "Intra-abdominal infection",
    "duration": "5–7 days"
   },
   {
    "syndrome": "Central line-associated bloodstream infection",
    "duration": "10–14 days"
   },
   {
    "syndrome": "BSI due to CRE",
    "duration": "7–14 days"
   },
   {
    "syndrome": "CRPA infection (any syndrome)",
    "duration": "5–14 days (5–10 for cUTI and cIAI; 10–14 for HAP/VAP and BSI)"
   },
   {
    "syndrome": "DTR-P. aeruginosa infection",
    "duration": "10–14 days"
   },
   {
    "syndrome": "SSTI (bacterial, hospital)",
    "duration": "7–14 days"
   },
   {
    "syndrome": "Bacterial meningitis (community)",
    "duration": "7–21 days depending on pathogen"
   }
  ]
 },
 "coverage_map": {
  "VAP/HAP": [
   "hap_vap_no_mdr",
   "hap_vap_mdr"
  ],
  "UTI": [
   "cuti_pyelonephritis",
   "ca_uti",
   "urosepsis"
  ],
  "bacteraemia/sepsis": [
   "bsi_clabsi",
   "bsi_cre",
   "sepsis_empiric"
  ],
  "CNS": [
   "community_meningitis",
   "hca_ventriculitis"
  ],
  "skin/soft tissue": [
   "ssti_cellulitis",
   "ssti_necrotizing"
  ],
  "intra-abdominal": [
   "iai_community",
   "iai_healthcare"
  ]
 },
 "open_items": [
  {
   "item": "HAP/VAP treatment",
   "status": "No Egyptian national treatment guideline found; EHC has VAP prevention only. Regimens follow ATS/IDSA 2016 + ERS 2017, doses from the Egyptian formulary.",
   "needs": "Confirm with hospital ICU committee / local antibiogram"
  },
  {
   "item": "Adult community bacterial meningitis",
   "status": "No Egyptian adult guideline found (Egypt has pediatric CAP/meningitis guidance). Regimens are standard international + Egyptian formulary doses.",
   "needs": "Confirm with Egyptian infectious diseases reference before publishing as 'policy'"
  },
  {
   "item": "Healthcare-associated ventriculitis",
   "status": "IDSA 2017 only; no Egyptian national source.",
   "needs": "Local neurosurgery/ICU protocol"
  },
  {
   "item": "Intraventricular colistin dose",
   "status": "Taken as 125,000 IU/day (about 10 mg CBA) from international practice; EDA MDRO guidance does not give an intraventricular dose.",
   "needs": "Pharmacy confirmation before use"
  },
  {
   "item": "Daptomycin",
   "status": "Listed in EDA Reserve annex as registered, but has no monograph in the 2023 formulary; dose taken from EDA MDRO guidance (8–12 mg/kg/day).",
   "needs": "Confirm local availability"
  },
  {
   "item": "Ceftolozane-tazobactam, ceftaroline, tedizolid, dalbavancin",
   "status": "Listed in EDA Reserve annex; no Egyptian dosing monograph found, so left out of the drug table.",
   "needs": "Add only if the hospital stocks them"
  },
  {
   "item": "Local antibiogram",
   "status": "Every empiric choice must be checked against the facility antibiogram (EDA antibiogram guidance). No Egyptian national ICU antibiogram data was available to me.",
   "needs": "Hospital microbiology data"
  }
 ],
 "integration_notes": {
  "how_to_use": "infections[] is the policy table (id, infection_en/ar, first_line[], alternative[], restricted[], notes_ar, sources[]). drugs[] carries adult dose, weight-based fields and renal bands for the dose calculator. restricted_list and duration_table are lookups.",
  "render_rule_ar": "كل بند يعرض: التشخيص، الخط الأول (دواء/جرعة/تكرار/مدة)، البديل، وتحذير 'مقيّد – موافقة مسبقة' لو الدواء في قائمة هيئة الدواء. الجرعة تتعدّل بالوزن والـ CrCl من drugs[].renal.",
  "flag": "Items whose sources[] contains only S8-S11 have no Egyptian national guideline; the UI should say 'مرجع عالمي – مفيش دليل مصري' instead of 'سياسة مصرية'.",
  "counts": {
   "infections": 14,
   "drugs": 30,
   "sources": 12,
   "restricted_preauth": 13
  }
 }
};
