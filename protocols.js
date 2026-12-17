/* Protocols & guidelines data — source file: handover_protocols_guidelines_v1. Do not invent content here. */
window.PROTOCOLS = {
 "meta": {
  "app": "تطبيق تسليم العناية — Protocols & Guidelines",
  "version": "1.0",
  "generated": "2026-12-17",
  "language": "شرح عربي مصري + المصطلح والرقم بالإنجليزي",
  "rule_ar": "مفيش رقم من غير وثيقة مصدر. كل بروتوكول معاه مصادره بالاسم واللينك.",
  "schema": {
   "protocol": [
    "id",
    "title_ar",
    "title_en",
    "category",
    "purpose_ar",
    "criteria_ar[]",
    "steps_ar[]",
    "drugs[{name,dose,route,freq}]",
    "targets[]",
    "pitfalls[]",
    "source{name,url}",
    "sources[]"
   ],
   "guideline": [
    "id",
    "title_ar",
    "title_en",
    "org",
    "country",
    "year",
    "tier",
    "covers_ar",
    "url"
   ]
  },
  "protocol_count": 16,
  "guidelines_count": 30,
  "egyptian_guidelines_count": 12,
  "sources_unique_count": 31
 },
 "protocols": [
  {
   "id": "sepsis_septic_shock",
   "title_ar": "الإنتان والصدمة الإنتانية — حزمة الساعة الأولى",
   "title_en": "Sepsis & Septic Shock — Hour-1 Bundle",
   "category": "sepsis",
   "purpose_ar": "تعرّف سريع وإنعاش وعلاج في أول ساعة لتقليل الوفيات وإنقاذ الأعضاء.",
   "criteria_ar": [
    "الإنتان = عدوى + خلل عضو (SOFA ≥2)؛ تشخيص سريري مش تحليل واحد.",
    "الصدمة الإنتانية = حاجة لفازوبريسر للحفاظ على MAP ≥65 mmHg مع lactate >2 mmol/L بعد إنعاش سوائل كافي."
   ],
   "steps_ar": [
    "اقرأ blood lactate فورًا وأعد قياسه (serial lactate).",
    "اسحب blood cultures قبل المضاد الحيوي، من غير تأخير العلاج.",
    "مضاد حيوي فورًا وخلال ساعة في الصدمة أو الإنتان المحتمل/المؤكد؛ في possible sepsis بدون shock: تقييم سريع وقرار خلال 3 ساعات.",
    "سوائل: balanced crystalloid 30 mL/kg خلال أول 3 ساعات.",
    "لو الضغط لسه واطي: ابدأ norepinephrine، وينفع من peripheral line من غير انتظار central access.",
    "الهدف MAP ≥65 mmHg؛ ولو العمر ≥65 سنة: 60–65 mmHg.",
    "لو محتاج جرعات متزايدة: أضف vasopressin بدل رفع norepinephrine لوحده.",
    "hydrocortisone 200 mg/day (50 mg IV كل 6 ساعات) عند norepinephrine ≥0.25 µg/kg/min ومضى ≥4 ساعات.",
    "source control خلال 6 ساعات من التشخيص لو محتاج drainage/debridement/شيل device.",
    "β-lactam prolonged infusion بعد جرعة التحميل، وde-escalation أول ما تطلع الحساسية."
   ],
   "drugs": [
    {
     "name": "Balanced crystalloid",
     "dose": "30 mL/kg",
     "route": "IV",
     "freq": "خلال أول 3 ساعات"
    },
    {
     "name": "Norepinephrine",
     "dose": "titrate to MAP ≥65 mmHg",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Vasopressin",
     "dose": "add-on عند norepinephrine 0.25–0.5 µg/kg/min",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Hydrocortisone",
     "dose": "200 mg/day = 50 mg",
     "route": "IV",
     "freq": "كل 6 ساعات"
    },
    {
     "name": "Insulin (لو glucose ≥180 mg/dL)",
     "dose": "infusion، هدف 144–180 mg/dL",
     "route": "IV",
     "freq": "مستمر"
    }
   ],
   "targets": [
    "MAP ≥65 mmHg (60–65 لو ≥65 سنة)",
    "lactate نازل مع الإنعاش",
    "urine output >0.5 mL/kg/h",
    "capillary refill طبيعي"
   ],
   "pitfalls": [
    "ممنوع starches وgelatin، ومش مستحب albumin روتيني.",
    "ممنوع empirical antifungal وvitamin C وIVIG وblood purification كعلاج للإنتان.",
    "ممنوع terlipressin في الصدمة الإنتانية.",
    "متأخرش المضاد الحيوي عشان الـ cultures.",
    "transfusion مفتوح ممنوع: restrictive عند Hb 70 g/L."
   ],
   "source": {
    "name": "EHC — Management of Sepsis and Septic Shock 2026",
    "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
   },
   "sources": [
    {
     "name": "EHC Sepsis & Septic Shock 2026 (مصري)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
    },
    {
     "name": "Surviving Sepsis Campaign 2021",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
    }
   ]
  },
  {
   "id": "vap_prevention",
   "title_ar": "الوقاية من الالتهاب الرئوي المرتبط بالمنفس (VAP)",
   "title_en": "VAP Prevention Bundle",
   "category": "respiratory",
   "purpose_ar": "حزمة يومية تقلل VAP وVAE ومدة التهوية.",
   "criteria_ar": [
    "كل مريض على mechanical ventilation من أول يوم تنبيب.",
    "الالتزام يتقاس كـ bundle compliance وبيتابع VAP/VAE rate."
   ],
   "steps_ar": [
    "ارفع رأس السرير 30–45° باستمرار.",
    "Oral care بالفرشاة كل يوم من غير chlorhexidine.",
    "قلل الـ sedation لأقل درجة ممكنة وببروتوكول مكتوب.",
    "Spontaneous awakening trial يوميًا + ventilator liberation protocol.",
    "قيّم جاهزية الاستخراج كل يوم.",
    "تغذية معوية بدري أفضل من parenteral.",
    "غيّر ventilator circuit بس لو متلوث أو بايظ.",
    "امنع unplanned extubation وre-intubation — أهم نقطة في الحزمة.",
    "لو متوقع تنبيب >48–72 ساعة: فكر في tube بـ subglottic secretion drainage.",
    "cuff pressure 20–30 cmH2O.",
    "NIPPV في حالات مختارة؛ closed suction لو متاح.",
    "ممنوع selective digestive decontamination في وحدة مقاومتها عالية."
   ],
   "drugs": [
    {
     "name": "Chlorhexidine oral care",
     "dose": "لا يُستخدم روتينيًا",
     "route": "-",
     "freq": "-"
    }
   ],
   "targets": [
    "HOB 30–45° طول الوقت",
    "SAT + SBT يوميًا للمؤهل",
    "cuff pressure 20–30 cmH2O",
    "circuit يتغير لسبب مش روتين",
    "تسجيل VAP/VAE rate شهريًا"
   ],
   "pitfalls": [
    "chlorhexidine للفم ممنوع روتينيًا.",
    "تغيير الدائرة اليومي بيزود الخطر.",
    "Deep sedation بلا داعي يطوّل التهوية.",
    "Re-intubation هو الخطر الأكبر."
   ],
   "source": {
    "name": "EHC — Prevention of Ventilator Associated Pneumonia",
    "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1427/mod_book/intro/Prevention%20of%20Ventilator%20associated%20Pneumonia.pdf"
   },
   "sources": [
    {
     "name": "EHC Prevention of VAP (مصري، مبني على SHEA/IDSA 2022)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1427/mod_book/intro/Prevention%20of%20Ventilator%20associated%20Pneumonia.pdf"
    },
    {
     "name": "SHEA/IDSA/APIC 2022 Update",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10903147/"
    },
    {
     "name": "NCS ENLS 6.0 Airway Protocol (cuff pressure)",
     "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf"
    }
   ]
  },
  {
   "id": "ards_ventilation",
   "title_ar": "تهوية ARDS — الحماية الرئوية",
   "title_en": "ARDS — Lung-Protective Ventilation",
   "category": "respiratory",
   "purpose_ar": "حجم صغير وضغط هضبي منخفض لتقليل VILI وتحسين البقاء.",
   "criteria_ar": [
    "بداية حادة + PaO2/FiO2 ≤300 + ارتشاح ثنائي الجانب + مفيش دليل left atrial hypertension (ARDSnet)."
   ],
   "steps_ar": [
    "احسب PBW: ذكر = 50 + 2.3 × (الطول بالبوصة − 60)، أنثى = 45.5 + 2.3 × (الطول بالبوصة − 60).",
    "ابدأ VT 8 mL/kg PBW وقلله 1 mL/kg كل ≤2 ساعة لحد 6 mL/kg PBW.",
    "اضبط RR لتوصل pH 7.30–7.45 (أقصى RR 35).",
    "راقب plateau pressure كل 4 ساعات وبعد أي تغيير: الهدف ≤30 cmH2O.",
    "لو Pplat >30: قلل VT 1 mL/kg (الحد الأدنى 4 mL/kg).",
    "الأكسجين: PaO2 55–80 mmHg أو SpO2 88–95%، وPEEP لا يقل عن 5 cmH2O.",
    "moderate-severe ARDS: prone >12 ساعة يوميًا.",
    "NMBA boluses متقطعة أفضل من infusion مستمر.",
    "hypoxemic failure قبل التنبيب: HFNC أولًا وبعدها NIPPV.",
    "severe ARDS وفشل التهوية التقليدية: VV-ECMO في مركز خبير."
   ],
   "drugs": [
    {
     "name": "Neuromuscular blocker (boluses)",
     "dose": "حسب SmPC — bolus مش infusion",
     "route": "IV",
     "freq": "حسب الحاجة"
    }
   ],
   "targets": [
    "VT 6 mL/kg PBW",
    "Plateau pressure ≤30 cmH2O",
    "pH 7.30–7.45",
    "SpO2 88–95% / PaO2 55–80 mmHg",
    "prone >12 ساعة/يوم في moderate-severe"
   ],
   "pitfalls": [
    "VT عالي أو Pplat غير مراقب = VILI.",
    "SpO2 فوق 95% مش هدف.",
    "incremental PEEP titration ممنوع في moderate-severe.",
    "سوائل زيادة تطوّل التهوية."
   ],
   "source": {
    "name": "NIH NHLBI ARDS Network — Mechanical Ventilation Protocol",
    "url": "https://www.ardsnet.org/files/ventilator_protocol_2008-07.pdf"
   },
   "sources": [
    {
     "name": "ARDSnet Ventilator Protocol",
     "url": "https://www.ardsnet.org/files/ventilator_protocol_2008-07.pdf"
    },
    {
     "name": "EHC Sepsis 2026 — Respiratory Support (مصري)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
    }
   ]
  },
  {
   "id": "rapid_sequence_intubation",
   "title_ar": "التنبيب السريع (RSI) في العناية",
   "title_en": "Rapid Sequence Intubation in the Critically Ill",
   "category": "airway",
   "purpose_ar": "تنبيب من أول محاولة بأقل hypoxia وهبوط ضغط، وبخطة بديلة جاهزة.",
   "criteria_ar": [
    "كل تنبيب في العناية يتعامل كـ difficult airway محتمل.",
    "جهّز FONA set والمساعدة قبل أول محاولة."
   ],
   "steps_ar": [
    "Checklist وتوزيع أدوار، واتفق على خطة A/B/C/D قبل ما تبدأ.",
    "Preoxygenation: ماسك محكم 100% O2 بمعدل 10–15 L/min لمدة 3 دقايق، وCPAP 5–10 cmH2O لو الأكسجين ضعيف.",
    "Nasal oxygen طول الوقت: 5 L/min والمريض صاحي، و15 L/min بعد فقدان الوعي.",
    "حسّن الهيموديناميكس قبل الإنдукtion: سوائل أو vasopressor جاهز، وارفع الرأس 30–45°.",
    "Premedication: fentanyl 2–3 µg/kg ببطء، وlidocaine 1.5 mg/kg قبل 60–90 ثانية لو فيه ارتفاع ضغط داخل القحف.",
    "Induction: ketamine 2 mg/kg أو etomidate 0.3 mg/kg (propofol 1.5 mg/kg لو hypertensive شديد).",
    "Paralytic بالتوازي: succinylcholine 0.5–1.1 mg/kg أو rocuronium 0.6–1.2 mg/kg.",
    "استنى استرخاء كامل: 45 ثانية للـ succinylcholine و60 ثانية للـ rocuronium.",
    "Videolaryngoscope (خصوصًا لو MACOCHA ≥3) — الهدف first-pass success.",
    "أقصى 3 محاولات، والرابعة لخبير، وبعدها أعلن failed intubation وانتقل لـ B/C.",
    "أكد التنبيب بـ waveform capnography واضبط cuff 20–30 cmH2O.",
    "ابدأ sedation مستمر بعد التنبيب فورًا."
   ],
   "drugs": [
    {
     "name": "Ketamine",
     "dose": "2 mg/kg",
     "route": "IV",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Etomidate",
     "dose": "0.3 mg/kg",
     "route": "IV",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Propofol (لو hypertensive شديد)",
     "dose": "1.5 mg/kg",
     "route": "IV",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Succinylcholine",
     "dose": "0.5–1.1 mg/kg",
     "route": "IV",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Rocuronium",
     "dose": "0.6–1.2 mg/kg",
     "route": "IV",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Fentanyl",
     "dose": "2–3 µg/kg على 30–60 ثانية",
     "route": "IV",
     "freq": "premedication"
    },
    {
     "name": "Lidocaine",
     "dose": "1.5 mg/kg قبل 60–90 ثانية",
     "route": "IV",
     "freq": "لو ارتفاع ضغط داخل القحف"
    }
   ],
   "targets": [
    "first-pass success",
    "SpO2 محافظ عليها",
    "ETCO2 waveform مؤكد",
    "cuff pressure 20–30 cmH2O"
   ],
   "pitfalls": [
    "التنبيب من غير capnography = خطر esophageal intubation.",
    "Succinylcholine ممنوع في hyperkalemia أو denervation injury أقدم من 24–72 ساعة.",
    "محاولات متعددة = hypoxia وhypotension وarrest.",
    "propofol لمريض hypovolemic بيعمل collapse.",
    "FONA set مش جاهز = مفيش خطة D."
   ],
   "source": {
    "name": "NCS ENLS 6.0 — Airway, Breathing and Mechanical Ventilation",
    "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf"
   },
   "sources": [
    {
     "name": "NCS ENLS 6.0 Airway Protocol (جرعات الأدوية)",
     "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf"
    },
    {
     "name": "BJA — tracheal intubation in critically ill adults",
     "url": "https://www.bjanaesthesia.org/article/S0007-0912(17)54060-X/fulltext"
    },
    {
     "name": "DAS 2015 — unanticipated difficult intubation",
     "url": "https://database.das.uk.com/files/das2015intubation_guidelines.pdf"
    }
   ]
  },
  {
   "id": "dka_adult",
   "title_ar": "الحماض الكيتوني السكري (DKA) — البالغين",
   "title_en": "Diabetic Ketoacidosis in Adults",
   "category": "endocrine",
   "purpose_ar": "إغلاق الـ DKA بأمان: سوائل + إنسولين ثابت المعدل + بوتاسيوم، مع منع hypoglycemia وhypokalemia.",
   "criteria_ar": [
    "glucose >11 mmol/L أو مريض معروف بالسكري مع ketones ≥3 mmol/L (أو urine ++).",
    "venous pH <7.3 و/أو bicarbonate <15 mmol/L.",
    "علامات شدة: ketones >6، bicarbonate <5، pH <7.0، SBP <90، أو نقص وعي."
   ],
   "steps_ar": [
    "سوائل: SBP <90 → 500 mL 0.9% NaCl على 10–15 دقيقة؛ SBP ≥90 → 1 L على 60 دقيقة.",
    "بعدها 1 L مع KCl على ساعتين، ثم 1 L على ساعتين، ثم على 4 ساعات، ثم على 6 ساعات.",
    "ابدأ FRIII 0.1 units/kg/h: 50 unit human soluble insulin (Actrapid/Humulin S) في 50 mL 0.9% NaCl.",
    "لو المريض بياخد basal insulin (glargine/detemir/degludec) كمّل جرعته في وقتها.",
    "البوتاسيوم: >5.5 → لا يضاف؛ 3.5–5.5 → 40 mmol/L؛ <3.5 → senior review وإضافة أقوى مع مراقبة القلب.",
    "المتابعة: venous gas للـ pH وbicarbonate وK عند 60 دقيقة وساعتين وبعدها كل ساعتين؛ glucose كل ساعة؛ ketones كل ساعة لو الجهاز متاح.",
    "لما glucose <14 mmol/L: 10% glucose 125 mL/h، وفكر تقلل الإنسولين لـ 0.05 units/kg/h.",
    "Bicarbonate مش روتيني؛ بيتناقش في pH <7.0 فقط وبتوجيه senior.",
    "الشفاء: ketones <0.6 mmol/L مع venous pH >7.3 (أو bicarbonate >18) — ساعتها وقّف FRIII وحوّل لـ SC insulin مع تداخل ساعة–ساعتين.",
    "دور على السبب المحفّز (infection، missed insulin، MI، أدوية)."
   ],
   "drugs": [
    {
     "name": "Sodium chloride 0.9%",
     "dose": "500 mL على 10–15 دقيقة (SBP <90) أو 1 L على 60 دقيقة (SBP ≥90)",
     "route": "IV",
     "freq": "ثم حسب جدول السوائل"
    },
    {
     "name": "Human soluble insulin (Actrapid/Humulin S)",
     "dose": "0.1 units/kg/h، وتنزل لـ 0.05 units/kg/h لو glucose <14 mmol/L",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Potassium chloride",
     "dose": "40 mmol/L لو K 3.5–5.5؛ لا يضاف لو K >5.5",
     "route": "IV مع السوائل",
     "freq": "مستمر"
    },
    {
     "name": "Glucose 10%",
     "dose": "125 mL/h",
     "route": "IV",
     "freq": "لما glucose <14 mmol/L"
    }
   ],
   "targets": [
    "ketone fall ≥0.5 mmol/L/h أو bicarbonate rise 3 mmol/L/h",
    "Potassium 4.0–5.5 mmol/L",
    "resolution: ketones <0.6 mmol/L و pH >7.3"
   ],
   "pitfalls": [
    "إيقاف الإنسولين لما السكر يتحسن — بيتوقف بس لما الـ ketones تقفل.",
    "إهمال البوتاسيوم = arrhythmia.",
    "سوائل سريعة في 18–25 سنة أو كبار السن أو heart/renal failure.",
    "bicarbonate روتيني بيضر.",
    "نسيان السبب المحفّز = انتكاسة."
   ],
   "source": {
    "name": "JBDS-IP 02 — The Management of Diabetic Ketoacidosis in Adults (March 2023)",
    "url": "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_02_DKA_Guideline_with_QR_code_March_2023.pdf"
   },
   "sources": [
    {
     "name": "JBDS 2023 — DKA in adults",
     "url": "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_02_DKA_Guideline_with_QR_code_March_2023.pdf"
    },
    {
     "name": "EHC — Diabetic Ketoacidosis CPG (مصري، نطاقه أطفال)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1261/mod_book/intro/Diabetic%20Ketoacidosis%20.pdf"
    }
   ]
  },
  {
   "id": "hyperkalemia",
   "title_ar": "فرط البوتاسيوم الحاد",
   "title_en": "Acute Hyperkalaemia",
   "category": "electrolytes",
   "purpose_ar": "حماية القلب فورًا، ثم تحويل البوتاسيوم داخل الخلايا، ثم خروجه من الجسم.",
   "criteria_ar": [
    "mild 5.5–5.9 · moderate 6.0–6.4 · severe ≥6.5 mmol/L.",
    "ECG فوري لكل K ≥6.0، ومراقبة مستمرة لو ≥6.5 أو فيه تغييرات أو ارتفاع سريع."
   ],
   "steps_ar": [
    "عينة على blood gas analyzer فورًا، ومتستناش المعمل لو فيه تغييرات ECG.",
    "Step 1 حماية القلب: 30 mL 10% calcium gluconate على 10 دقايق أو 10 mL 10% calcium chloride على 5 دقايق؛ في arrest/peri-arrest الـ chloride مفضل.",
    "Step 2 تحويل داخل الخلايا: 10 units soluble insulin في 25 g glucose كـ IV infusion.",
    "لو glucose قبل العلاج <7.0 mmol/L: 10% glucose 50 mL/h لمدة 5 ساعات.",
    "Salbutamol nebulised 10–20 mg مساعد — مش لوحده أبدًا.",
    "Step 3 خروج البوتاسيوم: sodium zirconium cyclosilicate 10 g × 3 يوميًا لحد 72 ساعة (severe، وينفع في moderate)؛ patiromer 8.4 g حسب التوفر.",
    "أوقف RAASi (ACE-I/ARB/MRA) لو K ≥6 mmol/L.",
    "مرضى hemodialysis مع K ≥6.5: dialysis عاجل.",
    "راقب K عند 1 و2 و4 و6 و24 ساعة، وglucose عند 0/30/60/90/120/180/240/300/360 دقيقة."
   ],
   "drugs": [
    {
     "name": "Calcium gluconate 10%",
     "dose": "30 mL على 10 دقايق",
     "route": "IV",
     "freq": "جرعة واحدة (لو ECG changes)"
    },
    {
     "name": "Calcium chloride 10%",
     "dose": "10 mL على 5 دقايق",
     "route": "IV",
     "freq": "جرعة واحدة (arrest/peri-arrest)"
    },
    {
     "name": "Soluble insulin + glucose",
     "dose": "10 units في 25 g glucose",
     "route": "IV infusion",
     "freq": "جرعة واحدة"
    },
    {
     "name": "Glucose 10%",
     "dose": "50 mL/h لمدة 5 ساعات",
     "route": "IV",
     "freq": "لو glucose قبل العلاج <7.0 mmol/L"
    },
    {
     "name": "Salbutamol nebulised",
     "dose": "10–20 mg",
     "route": "nebuliser",
     "freq": "علاج مساعد"
    },
    {
     "name": "Sodium zirconium cyclosilicate",
     "dose": "10 g",
     "route": "PO",
     "freq": "3 مرات يوميًا لحد 72 ساعة"
    }
   ],
   "targets": [
    "ECG طبيعي",
    "K نازل وآمن",
    "glucose >4 mmol/L بعد الإنسولين",
    "منع rebound hyperkalemia (متابعة 24 ساعة)"
   ],
   "pitfalls": [
    "calcium resonium مش روتيني في الحالة الحادة.",
    "salbutamol لوحده ممنوع في severe.",
    "مفيش ECG monitoring = خطر arrhythmia.",
    "hypoglycemia بعد insulin-glucose شائع لو مفيش متابعة."
   ],
   "source": {
    "name": "UK Kidney Association — Clinical Practice Guideline: Management of Hyperkalaemia in Adults (2023)",
    "url": "https://www.ukkidney.org/wp-content/uploads/drupal-archive/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf"
   },
   "sources": [
    {
     "name": "UKKA Hyperkalaemia 2023",
     "url": "https://www.ukkidney.org/wp-content/uploads/drupal-archive/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf"
    }
   ]
  },
  {
   "id": "severe_hyponatremia",
   "title_ar": "نقص الصوديوم الشديد — التصحيح الآمن",
   "title_en": "Severe Hyponatraemia — Safe Correction",
   "category": "electrolytes",
   "purpose_ar": "إنقاذ المريض بأعراض عصبية شديدة من غير ما نعمل osmotic demyelination.",
   "criteria_ar": [
    "hyponatraemia = Na <135 mmol/L؛ نقص حقيقي لازم يكون hypotonic (اتأكد من glucose والـ osmolality).",
    "أعراض شديدة (قيء، تشنجات، نعاس، غيبوبة) = حالة طارئة تحتاج hypertonic saline فورًا.",
    "acute = معروف <48 ساعة؛ chronic = ≥48 ساعة أو مش معروف (يتعامل كـ chronic)."
   ],
   "steps_ar": [
    "اتأكد من serum osmolality والـ glucose: صحّح الصوديوم لكل 5.5 mmol/L زيادة في glucose (100 mg/dL) بيزود الصوديوم 2.4 mmol/L.",
    "لو فيه أعراض عصبية شديدة: 150 mL 3% hypertonic saline على 20 دقيقة، وكرر لحد ما الصوديوم يزيد 5 mmol/L في أول ساعة.",
    "بعد زيادة 5 mmol/L: وقّف الـ hypertonic saline، وقيس الصوديوم كل ساعتين.",
    "لو الأعراض اتحسنت: كمّل بسوائل/علاج السبب مع حد أقصى +10 mmol/L في أول 24 ساعة و+8 mmol/L كل 24 ساعة بعدها.",
    "لو الأعراض لسه: كمّل 3% saline لحد تحسن الأعراض أو زيادة 5 mmol/L إضافية.",
    "لو التصحيح زاد عن الحد: أوقف التحفيز بـ desmopressin 2 µg IV مع 5% glucose لخفض الصوديوم.",
    "SIADH بدون أعراض: fluid restriction أول خط، والهدف +5 mmol/L/24 ساعة.",
    "عالج السبب (أدوية، hypothyroidism، adrenal insufficiency، فقد سوائل)."
   ],
   "drugs": [
    {
     "name": "Hypertonic saline 3%",
     "dose": "150 mL (أو 2 mL/kg لو تكوين الجسم غير معتاد) على 20 دقيقة، وتكرر لحد +5 mmol/L",
     "route": "IV",
     "freq": "حسب الحاجة"
    },
    {
     "name": "Desmopressin",
     "dose": "2 µg",
     "route": "IV",
     "freq": "جرعة واحدة لو overcorrection"
    }
   ],
   "targets": [
    "+5 mmol/L في أول ساعة (لو أعراض شديدة)",
    "أقصى +10 mmol/L في أول 24 ساعة",
    "أقصى +8 mmol/L كل 24 ساعة بعدها"
   ],
   "pitfalls": [
    "التصحيح السريع = osmotic demyelination.",
    "سوائل hypotonic بدون حساب = تدهور.",
    "إهمال تصحيح glucose بيخليك تشخص غلط.",
    "مفيش متابعة Na كل ساعتين = overcorrection صامت."
   ],
   "source": {
    "name": "European Renal Best Practice / ERC-ESICM — Clinical practice guideline on diagnosis and treatment of hyponatraemia (2014)",
    "url": "https://www.european-renal-best-practice.org/sites/default/files/u33/short%20version%20hyponatraemia%20English%20FINAL.pdf"
   },
   "sources": [
    {
     "name": "ERBP Hyponatraemia guideline (short version)",
     "url": "https://www.european-renal-best-practice.org/sites/default/files/u33/short%20version%20hyponatraemia%20English%20FINAL.pdf"
    }
   ]
  },
  {
   "id": "upper_gi_bleed",
   "title_ar": "نزيف الجهاز الهضمي العلوي",
   "title_en": "Acute Upper Gastrointestinal Bleeding",
   "category": "gi",
   "purpose_ar": "إنعاش، تحديد الخطر، منظار في الوقت الصح، ووقف النزيف ومنع النكس.",
   "criteria_ar": [
    "Glasgow-Blatchford score ≤1 = مرشح للخروج والمتابعة outpatient.",
    "Rockall الكامل بعد المنظار لتحديد خطر النكس.",
    "نزيف variceal مشتبه = مسار مختلف (terlipressin + مضاد حيوي + band ligation)."
   ],
   "steps_ar": [
    "إنعاش: خطين كبيرين، سوائل، ونقل دم restrictive.",
    "نقل الدم: هدف Hb <7 g/dL؛ وفي أمراض القلب <8 g/dL؛ المريض اللي ضغطه واطي ينقل عند >7.",
    "الصفائح: نقل لو نزيف نشط و platelets <50 ×10^9/L؛ ممنوع نقل صفائح لمريض مش بينزف ومستقر.",
    "منظار: فورًا بعد الإنعاش لو المريض غير مستقر، وخلال 24 ساعة لباقي المرضى.",
    "ممنوع PPI قبل المنظار في non-variceal مشتبه.",
    "بعد المنظار لو فيه stigmata: PPI بجرعة عالية (≥80 mg/day) لمدة ≥3 أيام، وبعدها BID لمدة أسبوعين.",
    "non-variceal: علاج مزدوج بالمنظار (injection + thermal أو mechanical)؛ ممنوع adrenaline لوحده.",
    "variceal: terlipressin من أول التقديم ويتوقف بعد السيطرة أو 5 أيام، مع مضاد حيوي prophylactic، وband ligation؛ وTIPS لو مش متحكم.",
    "erythromycin 250 mg قبل 20–90 دقيقة من المنظار لتحسين الرؤية (فايدة محدودة على النتائج).",
    "إعادة المنظار للنزيف المتكرر، وبعدها TAE أو جراحة."
   ],
   "drugs": [
    {
     "name": "PPI (esomeprazole/omeprazole/pantoprazole)",
     "dose": "≥80 mg/day (جرعة تحميل ثم infusion أو جرعات متقطعة)",
     "route": "IV",
     "freq": "لمدة ≥3 أيام ثم BID أسبوعين"
    },
    {
     "name": "Terlipressin",
     "dose": "الجرعة حسب SmPC — يُبدأ من أول الاشتباه ويتوقف بعد السيطرة أو 5 أيام",
     "route": "IV",
     "freq": "حسب البروتوكول"
    },
    {
     "name": "Erythromycin",
     "dose": "250 mg",
     "route": "IV infusion",
     "freq": "قبل المنظار 20–90 دقيقة"
    },
    {
     "name": "Prophylactic antibiotic (variceal)",
     "dose": "حسب سياسة الوحدة",
     "route": "IV",
     "freq": "من أول التقديم"
    }
   ],
   "targets": [
    "Hb ≥7 g/dL (≥8 في أمراض القلب)",
    "hemostasis بالمنظار",
    "منع النكس",
    "منظار خلال 24 ساعة"
   ],
   "pitfalls": [
    "نقل دم زيادة بيضر زي النقص.",
    "adrenaline لوحده في non-variceal ممنوع.",
    "تأخير المنظار في مريض غير مستقر.",
    "نسيان المضاد الحيوي في variceal.",
    "نقل صفائح لمريض مش بينزف."
   ],
   "source": {
    "name": "NICE CG141 — Acute upper gastrointestinal bleeding in over 16s",
    "url": "https://www.nice.org.uk/guidance/CG141/chapter/recommendations"
   },
   "sources": [
    {
     "name": "NICE CG141",
     "url": "https://www.nice.org.uk/guidance/CG141/chapter/recommendations"
    },
    {
     "name": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding 2021",
     "url": "https://med.emory.edu/departments/medicine/_documents/obineme-acg-clinical-guideline--ugib.pdf"
    }
   ]
  },
  {
   "id": "status_epilepticus",
   "title_ar": "الحالة الصرعية (Status Epilepticus)",
   "title_en": "Convulsive Status Epilepticus",
   "category": "neuro",
   "purpose_ar": "وقف التشنج بسرعة: بنزوديازيبين صح وبدري، ثم خط تاني فورًا، ثم coma therapy لو مقاوم.",
   "criteria_ar": [
    "تشنج مستمر ≥5 دقايق أو تشنجات متكررة بدون رجوع للوعي بينها = status epilepticus.",
    "اتأكد من glucose وhypoxia وhypotension، وفكر في eclampsia وalcohol withdrawal."
   ],
   "steps_ar": [
    "ABC، أكسجين، monitor، glucose فورًا، وخط وريد.",
    "الخط الأول: IV lorazepam 0.1 mg/kg (أقصى 4 mg) ويُكرر مرة بعد 5–10 دقايق؛ أو diazepam 0.15 mg/kg (أقصى 10 mg).",
    "لو مفيش IV: IM midazolam 10 mg للبالغ (>40 kg) أو buccal midazolam، مع تركيب IV في نفس الوقت.",
    "الخط التاني لو التشنج مستمر بعد جرعتين بنزوديازيبين: levetiracetam أو phenytoin أو valproate — ابدأ الخط التاني بدري ومتستناش.",
    "phenytoin 20 mg/kg بمعدل أقصى 50 mg/min مع مراقبة القلب، أو levetiracetam 1000–3000 mg، أو valproate 20–40 mg/kg.",
    "لو مستمر: refractory SE — midazolam infusion 0.2 mg/kg loading على 2 mg/min ثم 0.05–2 mg/kg/h، أو propofol 1–2 mg/kg ثم 30–200 µg/kg/min، مع EEG.",
    "الهدف في RSE: burst suppression على EEG، والبدء خلال ساعة.",
    "phenobarbital 20 mg/kg لو محتاج خط تالت، وgeneral anaesthesia تحت توجيه خبير.",
    "ادعم الضغط: لو SBP <90 أو MAP <70 ابدأ vasopressor.",
    "اعمل EEG لو المريض مش راجع للوعي — non-convulsive SE وارد."
   ],
   "drugs": [
    {
     "name": "Lorazepam",
     "dose": "0.1 mg/kg (أقصى 4 mg)، تُكرر مرة",
     "route": "IV",
     "freq": "بعد 5–10 دقايق"
    },
    {
     "name": "Diazepam",
     "dose": "0.15 mg/kg (أقصى 10 mg)",
     "route": "IV",
     "freq": "تُكرر مرة بعد 5 دقايق"
    },
    {
     "name": "Midazolam",
     "dose": "10 mg (أكثر من 40 kg)",
     "route": "IM",
     "freq": "جرعة واحدة لو مفيش IV"
    },
    {
     "name": "Levetiracetam",
     "dose": "1000–3000 mg (2–5 mg/kg/min)",
     "route": "IV",
     "freq": "جرعة تحميل"
    },
    {
     "name": "Phenytoin",
     "dose": "20 mg/kg بمعدل ≤50 mg/min",
     "route": "IV",
     "freq": "جرعة تحميل"
    },
    {
     "name": "Valproate sodium",
     "dose": "20–40 mg/kg (3–6 mg/kg/min)",
     "route": "IV",
     "freq": "جرعة تحميل"
    },
    {
     "name": "Midazolam infusion (RSE)",
     "dose": "0.2 mg/kg على 2 mg/min ثم 0.05–2 mg/kg/h",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Propofol (RSE)",
     "dose": "1–2 mg/kg ثم 30–200 µg/kg/min",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Phenobarbital",
     "dose": "20 mg/kg (50–100 mg/min)",
     "route": "IV",
     "freq": "جرعة تحميل"
    }
   ],
   "targets": [
    "وقف التشنج السريري",
    "burst suppression على EEG في RSE",
    "SBP ≥90 / MAP ≥70",
    "glucose طبيعي"
   ],
   "pitfalls": [
    "جرعة بنزوديازيبين ناقصة = فشل الخط الأول.",
    "تأخير الخط التاني لحد ما تشوف استجابة البنزو.",
    "نسيان glucose.",
    "propofol infusion syndrome مع الجرعات العالية الطويلة.",
    "مفيش EEG = non-convulsive SE متشخصش."
   ],
   "source": {
    "name": "EHC — The Management of Epilepsy in Egypt (Section III: Status Epilepticus)",
    "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=3945&id=631"
   },
   "sources": [
    {
     "name": "EHC Epilepsy in Egypt (مصري) — قسم SE",
     "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=3945&id=631"
    },
    {
     "name": "NICE NG217 — Treating status epilepticus",
     "url": "https://www.nice.org.uk/guidance/NG217/chapter/7-treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
    },
    {
     "name": "NCS — Guidelines for the Evaluation and Management of Status Epilepticus (جرعات)",
     "url": "https://www.neurocriticalcare.org/Portals/0/Docs/Resources/SE_Guidelines_NCS_0412.pdf"
    }
   ]
  },
  {
   "id": "sedation_analgesia",
   "title_ar": "التسكين والتهدئة في العناية",
   "title_en": "Analgesia & Sedation in the ICU",
   "category": "sedation",
   "purpose_ar": "مريض مرتاح ومتسكن بأقل تهدئة ممكنة، عشان يقوم بدري ويتنفس لوحده.",
   "criteria_ar": [
    "قيّم الألم أولًا (analgesia-first) بأداة معتمدة قبل ما تفكر في sedative.",
    "تهدئة خفيفة (light sedation) هي الافتراضي؛ العميق له دواعي محددة."
   ],
   "steps_ar": [
    "سكّن المريض الأول — الألم مشكلة منفصلة عن القلق.",
    "الهدف RASS 0 إلى −2 (light sedation) إلا لو فيه داعي للعمق: ICP مرتفع، ARDS شديد مع NMBA، أو status epilepticus.",
    "استخدم أدوية قصيرة المفعول وبجرعات تتيتر كل شوية، مش جرعات ثابتة.",
    "Spontaneous awakening trial يوميًا مع spontaneous breathing trial.",
    "فضّل propofol أو dexmedetomidine على البنزوديازيبين في المريض الميكانيكي.",
    "قيّم delirium كل يوم (CAM-ICU) وتعامل مع السبب (ألم، انسحاب، احتجاز، أدوية).",
    "متستخدمش antipsychotics أو statin للوقاية من delirium.",
    "dexmedetomidine مفيد لو الهياج بيمنع الفصل عن المنفس.",
    "راجع الجرعات كل شيفت وقلل الأدوية اللي مش محتاجة."
   ],
   "drugs": [
    {
     "name": "Propofol",
     "dose": "infusion — الجرعة حسب SmPC/بروتوكول الوحدة",
     "route": "IV infusion",
     "freq": "مستمر مع titration"
    },
    {
     "name": "Dexmedetomidine",
     "dose": "infusion — الجرعة حسب SmPC/بروتوكول الوحدة",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Fentanyl",
     "dose": "bolus 2–3 µg/kg للتسكين الحاد (نفس جرعة ما قبل التنبيب)",
     "route": "IV",
     "freq": "حسب الحاجة"
    },
    {
     "name": "Midazolam",
     "dose": "حسب SmPC — يُفضل تجنبه كـ infusion طويل",
     "route": "IV",
     "freq": "حسب الحاجة"
    }
   ],
   "targets": [
    "RASS 0 إلى −2 (إلا لو فيه داعي للعمق)",
    "ألم متحكم فيه",
    "SAT/SBT يوميًا",
    "delirium مقيّم كل يوم بـ CAM-ICU"
   ],
   "pitfalls": [
    "Deep sedation روتيني بيطوّل التهوية والـ ICU stay.",
    "بنزوديازيبين كـ infusion طويل بيزود delirium.",
    "تسكين ناقص = هياج وخلع أنابيب.",
    "مفيش تقييم delirium = تشخيص متأخر."
   ],
   "source": {
    "name": "PADIS 2018 — SCCM Guidelines for the Prevention and Management of Pain, Agitation/Sedation, Delirium, Immobility, and Sleep Disruption",
    "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-for-the-prevention-and-management-of-pa"
   },
   "sources": [
    {
     "name": "PADIS 2018 (SCCM)",
     "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-for-the-prevention-and-management-of-pa"
    },
    {
     "name": "NCS ENLS 6.0 — RASS 0 to −2",
     "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf"
    }
   ],
   "needs_confirmation_ar": "جرعات infusions للـ propofol وdexmedetomidine وmidazolam محتاجة تأكيد من الـ SmPC/الفورمولاري المصري قبل النشر كأرقام."
  },
  {
   "id": "weaning_extubation",
   "title_ar": "الفصل عن المنفس والاستخراج",
   "title_en": "Weaning & Extubation",
   "category": "weaning",
   "purpose_ar": "نشيل الأنبوبة في أول وقت آمن من غير reintubation.",
   "criteria_ar": [
    "تحسن/زوال سبب التهوية، احتياج أكسجين وPEEP منخفض، ضغط مستقر بدون جرعات فازوبريسر عالية، كحة فعالة وإفرازات متحكم فيها، مريض صاحي ومتعاون.",
    "مريض على المنفس >24 ساعة = يقيّم ببروتوكول liberation."
   ],
   "steps_ar": [
    "قيّم الجاهزية كل يوم (daily readiness screen).",
    "Spontaneous breathing trial (SBT) بضغط داعم 5–8 cmH2O — أفضل من T-piece أو CPAP.",
    "لو نجح الـ SBT: قيّم المجرى الهوائي، واعمل cuff leak test لو المريض عالي الخطورة لـ post-extubation stridor.",
    "لو فشل cuff leak test: كورتيكوستيرويد جهازي على الأقل 4 ساعات قبل الاستخراج (مش محتاج تعيد الاختبار).",
    "المريض عالي خطورة للفشل (hypercapnia، COPD، heart failure): استخرج على preventive NIV فورًا بعد الاستخراج.",
    "فكر في HFNC بعد الاستخراج لتقليل reintubation.",
    "راقب أول 48 ساعة: stridor، distress، إفرازات — reintubation متأخر أخطر من بدري.",
    "أعِد تقييم سبب الفشل لو احتاج reintubation."
   ],
   "drugs": [
    {
     "name": "Systemic corticosteroid (لو فشل cuff leak test)",
     "dose": "حسب SmPC — على الأقل 4 ساعات قبل الاستخراج",
     "route": "IV",
     "freq": "جرعة/جرعات قبل الاستخراج"
    }
   ],
   "targets": [
    "SBT بضغط 5–8 cmH2O ناجح",
    "استخراج بدون reintubation",
    "NIV وقائية جاهزة للمريض عالي الخطورة"
   ],
   "pitfalls": [
    "SBT بـ T-piece روتينيًا رغم أن الضغط الداعم أفضل.",
    "استخراج مريض عالي الخطورة بدون NIV وقائية.",
    "تجاهل cuff leak في مريض عالي الخطورة.",
    "reintubation متأخر بعد distress."
   ],
   "source": {
    "name": "ATS/ACCP 2017 — Liberation From Mechanical Ventilation in Critically Ill Adults",
    "url": "https://journal.chestnet.org/article/S0012-3692(16)62325-5/fulltext"
   },
   "sources": [
    {
     "name": "ATS/ACCP Liberation guideline (CHEST 2017)",
     "url": "https://journal.chestnet.org/article/S0012-3692(16)62325-5/fulltext"
    }
   ]
  },
  {
   "id": "vte_prophylaxis",
   "title_ar": "الوقاية من الجلطات الوريدية (VTE)",
   "title_en": "VTE Prophylaxis in the ICU",
   "category": "prophylaxis",
   "purpose_ar": "منع DVT/PE في المريض الحرج من غير زيادة النزيف.",
   "criteria_ar": [
    "قيّم خطر النزيف وخطر VTE لكل مريض عند الدخول وكل يوم.",
    "خطر نزيف غير مقبول = مسار ميكانيكي مش دوائي."
   ],
   "steps_ar": [
    "خطر نزيف مقبول: ابدأ pharmacological prophylaxis — LMWH أفضل من UFH في المريض الحرج.",
    "ممنوع DOAC في المستشفى للوقاية.",
    "خطر نزيف غير مقبول: mechanical prophylaxis — intermittent pneumatic compression أو graduated compression stockings.",
    "متعملش الدوائي + الميكانيكي مع بعض روتينيًا.",
    "متعملش وقاية ممتدة بعد الخروج من المستشفى.",
    "أعد التقييم يوميًا (نزيف جديد، جراحة، وظائف كلى).",
    "عدّل الجرعة/الأدوية حسب وظائف الكلى والوزن."
   ],
   "drugs": [
    {
     "name": "LMWH (enoxaparin)",
     "dose": "جرعة prophylaxis حسب SmPC — محتاجة تأكيد محلي",
     "route": "SC",
     "freq": "مرة يوميًا"
    },
    {
     "name": "Unfractionated heparin",
     "dose": "حسب بروتوكول الوحدة — محتاجة تأكيد محلي",
     "route": "SC",
     "freq": "2–3 مرات يوميًا"
    },
    {
     "name": "Intermittent pneumatic compression",
     "dose": "جهاز ضغط متقطع",
     "route": "-",
     "freq": "مستمر/حسب التحمل"
    }
   ],
   "targets": [
    "تسجيل تقييم خطر VTE والنزيف خلال 24 ساعة",
    "التزام ≥90% بالوقاية المناسبة",
    "مفيش VTE مكتسب في المستشفى"
   ],
   "pitfalls": [
    "نسيان إعادة التقييم بعد تحسن/تدهور النزيف.",
    "DOAC للوقاية في المستشفى ممنوع.",
    "استخدام الميكانيكي مع الدوائي روتينيًا.",
    "وقاية ممتدة بعد الخروج بدون داعي."
   ],
   "source": {
    "name": "ASH 2018 Guidelines — Prophylaxis for Hospitalized and Nonhospitalized Medical Patients",
    "url": "https://ashpublications.org/bloodadvances/article/2/22/3198/16115/American-Society-of-Hematology-2018-guidelines-for"
   },
   "sources": [
    {
     "name": "ASH 2018 VTE prophylaxis guideline",
     "url": "https://ashpublications.org/bloodadvances/article/2/22/3198/16115/American-Society-of-Hematology-2018-guidelines-for"
    }
   ],
   "needs_confirmation_ar": "جرعات LMWH/UFH الوقائية محتاجة تأكيد من الفورمولاري المصري/SmPC قبل النشر كأرقام."
  },
  {
   "id": "glycemic_control",
   "title_ar": "الضبط السكري في العناية",
   "title_en": "Glycaemic Control in the ICU",
   "category": "endocrine",
   "purpose_ar": "منع hyperglycemia وhypoglycemia — الاتنين بيزودوا الوفيات.",
   "criteria_ar": [
    "أي مريض حرج، خصوصًا الإنتاني والميكانيكي والـ post-op.",
    "القياس بجهاز معاير، والدم الوريدي/الشعيري حسب البروتوكول."
   ],
   "steps_ar": [
    "ابدأ insulin infusion لما glucose ≥180 mg/dL (10 mmol/L).",
    "الهدف 144–180 mg/dL (8–10 mmol/L).",
    "قياس glucose كل ساعة لحد ما يستقر، وبعدها كل 1–2 ساعة.",
    "اتعامل مع hypoglycemia (<70 mg/dL) فورًا: أوقف الإنسولين وأعطي glucose حسب البروتوكول.",
    "راجع معدل الإنسولين مع التغذية (enteral/parenteral) وأي تغيير فيها.",
    "متعملش tight control (هدف <110) — بيزود hypoglycemia بدون فايدة."
   ],
   "drugs": [
    {
     "name": "Insulin (soluble) infusion",
     "dose": "titrate، هدف 144–180 mg/dL",
     "route": "IV infusion",
     "freq": "مستمر"
    },
    {
     "name": "Glucose 10% / 50%",
     "dose": "حسب بروتوكول hypoglycemia",
     "route": "IV",
     "freq": "عند الحاجة"
    }
   ],
   "targets": [
    "glucose 144–180 mg/dL",
    "مفيش hypoglycemia <70 mg/dL",
    "قياس منتظم موثّق"
   ],
   "pitfalls": [
    "tight control <110 بيضر.",
    "إيقاف التغذية بدون تعديل الإنسولين = hypoglycemia.",
    "قياس غير منتظم = تقلبات غير مكتشفة."
   ],
   "source": {
    "name": "Surviving Sepsis Campaign 2021 — Glucose Control (SCCM summary)",
    "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021"
   },
   "sources": [
    {
     "name": "SSC 2021 — glucose ≥180 initiate insulin، target 144–180",
     "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021"
    }
   ]
  },
  {
   "id": "transfusion",
   "title_ar": "نقل الدم ومكوناته",
   "title_en": "Blood Component Transfusion",
   "category": "hematology",
   "purpose_ar": "ننقل لما فيه فايدة، وبنسبة restrictive — النقل الزيادة بيضر زي النقص.",
   "criteria_ar": [
    "restrictive strategy هي الافتراضي في المريض الحرج والإنتاني.",
    "قرار النقل سريري مش رقم Hb لوحده."
   ],
   "steps_ar": [
    "RBC: trigger عند Hb 70 g/L (7 g/dL) في الإنتان والنزيف الهضمي.",
    "في أمراض القلب الإقفارية: trigger عند <8 g/dL.",
    "لو المريض hypotensive مع نزيف: انقل عند >7 g/dL حسب الحالة السريرية.",
    "انقل وحدة واحدة ثم أعد التقييم (single-unit policy) بدل وحدتين ورا بعض.",
    "الصفائح: نقل لو نزيف نشط و<50 ×10^9/L؛ وممنوع نقل صفائح لمريض مش بينزف ومستقر.",
    "اتبع بروتوكول massive transfusion في النزيف الجماعي مع توازن المكونات.",
    "راقب التفاعلات: TACO، TRALI، تفاعل تحللي، وحمّى."
   ],
   "drugs": [
    {
     "name": "Packed RBCs",
     "dose": "وحدة واحدة ثم إعادة تقييم",
     "route": "IV",
     "freq": "حسب Hb والحالة"
    }
   ],
   "targets": [
    "Hb ≥70 g/L (≥80 مع أمراض القلب)",
    "نقل وحدة بوحدة",
    "تسجيل سبب النقل قبل كل وحدة"
   ],
   "pitfalls": [
    "نقل دم مفتوح بدون هدف.",
    "نقل صفائح لمريض مستقر مش بينزف.",
    "إغفال TACO في مريض سوائل زيادة.",
    "مفيش إعادة تقييم بعد الوحدة الأولى."
   ],
   "source": {
    "name": "Surviving Sepsis Campaign 2021 — restrictive transfusion (Hb 70 g/L)",
    "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021"
   },
   "sources": [
    {
     "name": "SSC 2021 — Transfusion (restrictive, 70 g/L)",
     "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-guidelines-2021"
    },
    {
     "name": "NICE CG141 — platelet transfusion threshold <50 ×10^9/L",
     "url": "https://www.nice.org.uk/guidance/CG141/chapter/recommendations"
    },
    {
     "name": "ACG 2021 — transfusion threshold <7 g/dL، <8 مع CVD",
     "url": "https://med.emory.edu/departments/medicine/_documents/obineme-acg-clinical-guideline--ugib.pdf"
    }
   ]
  },
  {
   "id": "aki_crrt",
   "title_ar": "إصابة الكلى الحادة والـ CRRT",
   "title_en": "AKI & Continuous Renal Replacement Therapy",
   "category": "renal",
   "purpose_ar": "تحديد AKI بدري، منع التدهور، وبدء RRT في الوقت الصح.",
   "criteria_ar": [
    "AKI = زيادة SCr ≥0.3 mg/dL (≥26.5 µmol/L) خلال 48 ساعة، أو SCr ≥1.5 ضعف الأساس خلال 7 أيام، أو urine output <0.5 mL/kg/h لمدة 6 ساعات.",
    "Stage 1: 1.5–1.9 ضعف أو +0.3 mg/dL، أو UO <0.5 لمدة 6–12 ساعة.",
    "Stage 2: 2.0–2.9 ضعف، أو UO <0.5 لمدة ≥12 ساعة.",
    "Stage 3: 3.0 ضعف أو SCr ≥4.0 mg/dL أو بدء RRT، أو UO <0.3 لمدة ≥24 ساعة أو anuria ≥12 ساعة."
   ],
   "steps_ar": [
    "أوقف كل nephrotoxin ممكن (NSAIDs، aminoglycosides، contrast لو ممكن).",
    "حسّن الهيموديناميكس والـ volume status قبل أي مدر.",
    "راقب K وacidosis وvolume overload كل يوم.",
    "RRT فورًا لو فيه تغيرات مهددة للحياة في السوائل أو الأملاح أو acid-base (فرط بوتاسيوم مقاوم، acidosis شديد، pulmonary edema مقاوم، تسمم دوائي قابل للغسيل).",
    "CRRT: effluent volume 20–25 mL/kg/h.",
    "التغذية: بروتين 1.0–1.5 g/kg/day على RRT، وحتى 1.7 g/kg/day على CRRT.",
    "Stage 3: تجنب subclavian catheter لو ممكن.",
    "عدّل جرعات الأدوية حسب الكلى (خصوصًا المضادات الحيوية)."
   ],
   "drugs": [
    {
     "name": "CRRT effluent dose",
     "dose": "20–25 mL/kg/h",
     "route": "CRRT",
     "freq": "مستمر"
    }
   ],
   "targets": [
    "منع تدهور SCr",
    "K وpH وvolume متحكم فيهم",
    "urea/fluid balance مناسب",
    "جرعات أدوية معدلة للكلى"
   ],
   "pitfalls": [
    "تأخير RRT في حالة مهددة للحياة.",
    "nephrotoxins مستمرة بدون داعي.",
    "جرعات مضادات حيوية غير معدلة للكلى.",
    "subclavian catheter في stage 3."
   ],
   "source": {
    "name": "KDIGO 2012 — Clinical Practice Guideline for Acute Kidney Injury",
    "url": "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf"
   },
   "sources": [
    {
     "name": "KDIGO AKI 2012",
     "url": "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf"
    }
   ]
  },
  {
   "id": "post_arrest",
   "title_ar": "الرعاية بعد الإنعاش القلبي",
   "title_en": "Post-Cardiac-Arrest Care",
   "category": "post-arrest",
   "purpose_ar": "حماية المخ والقلب بعد ROSC: أكسجين وCO2 وضغط وتemperature في النطاق الصح.",
   "criteria_ar": [
    "كل مريض بعد ROSC ومش فايق بيحتاج تنبيب ورعاية عناية مركزة.",
    "المريض اللي رجع وعيه بالكامل ومتنفس طبيعي مش محتاج تنبيب."
   ],
   "steps_ar": [
    "أكسجين: تيتر FiO2 لـ SpO2 94–98% أو PaO2 75–100 mmHg — متسيبش hyperoxia.",
    "تهوية: PaCO2 35–45 mmHg (4.5–6.0 kPa) — راقب CO2 كتير تحت TTM لأن hypocapnia بتحصل.",
    "ضغط: تجنب hypotension <65 mmHg؛ الهدف MAP كافي لعمل بول >0.5 mL/kg/h وlactate نازل.",
    "Targeted temperature management: حرارة ثابتة بين 32 و36 °C لمدة ≥24 ساعة للمريض اللي مش فايق.",
    "امنع الحمى >37.7 °C لمدة ≥72 ساعة بعد ROSC.",
    "سكر: اضبط ببروتوكول الضبط السكري.",
    "تشنجات: عالجها واعمل EEG لو مش راجع للوعي.",
    "Prognostication: متعملهاش قبل 72 ساعة من ROSC، وبأكتر من مؤشر (فحص سريري، SSEP N20، EEG، NSE)."
   ],
   "drugs": [
    {
     "name": "Sedation + analgesia (أثناء TTM)",
     "dose": "حسب بروتوكول التهدئة",
     "route": "IV infusion",
     "freq": "مستمر"
    }
   ],
   "targets": [
    "SpO2 94–98% / PaO2 75–100 mmHg",
    "PaCO2 35–45 mmHg",
    "MAP ≥65 mmHg مع UO >0.5 mL/kg/h",
    "حرارة 32–36 °C لمدة ≥24 ساعة",
    "مفيش حمى >37.7 °C لمدة 72 ساعة"
   ],
   "pitfalls": [
    "hyperoxia بعد ROSC.",
    "hypocapnia عرضية على المنفس.",
    "hypotension أول ساعات بعد ROSC.",
    "توقع نتيجة سيئة قبل 72 ساعة."
   ],
   "source": {
    "name": "ERC-ESICM 2021 — Post-resuscitation care guidelines",
    "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7993077/"
   },
   "sources": [
    {
     "name": "ERC/ESICM 2021 post-resuscitation care",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7993077/"
    }
   ]
  }
 ],
 "guidelines": [
  {
   "id": "ehc_sepsis_2026",
   "title_ar": "إدارة الإنتان والصدمة الإنتانية",
   "title_en": "Management of Sepsis and Septic Shock",
   "org": "Egyptian Health Council — Egyptian Board of Anesthetics, Surgical Intensive Care and Pain Management",
   "country": "EG",
   "year": 2026,
   "tier": "egyptian",
   "covers_ar": "حزمة الساعة الأولى، السوائل، الفازوبريسر، الستيرويد، التحكم في المصدر، التهوية، ECMO",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
  },
  {
   "id": "ehc_vap",
   "title_ar": "الوقاية من الالتهاب الرئوي المرتبط بالمنفس",
   "title_en": "Prevention of Ventilator Associated Pneumonia",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2025,
   "tier": "egyptian",
   "covers_ar": "حزمة VAP للبالغين والأطفال (مبنية على SHEA/IDSA 2022)",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1427/mod_book/intro/Prevention%20of%20Ventilator%20associated%20Pneumonia.pdf"
  },
  {
   "id": "ehc_epilepsy",
   "title_ar": "إدارة الصرع في مصر — قسم الحالة الصرعية",
   "title_en": "The Management of Epilepsy in Egypt (Section III: Status Epilepticus)",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "تعريف SE، البنزوديازيبين، الخط التاني، refractory وsuper-refractory SE بالجرعات",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=3945&id=631"
  },
  {
   "id": "ehc_icu_admission",
   "title_ar": "دخول وخروج وفرز العناية المركزة",
   "title_en": "ICU Admission, Discharge and Triage",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "معايير الدخول والخروج والفرز",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1345/mod_book/intro/intensive%20care%20unit%20admission%2C%20discharge%2C%20and%20triage..pdf"
  },
  {
   "id": "ehc_dka",
   "title_ar": "الحماض الكيتوني السكري (نطاق أطفال)",
   "title_en": "Evidence-Based CPG for Diabetic Ketoacidosis",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "DKA عند الأطفال: سوائل، إنسولين، بوتاسيوم، bicarbonate — للمقارنة مع JBDS للبالغين",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1261/mod_book/intro/Diabetic%20Ketoacidosis%20.pdf"
  },
  {
   "id": "ehc_massive_bleeding",
   "title_ar": "التعامل مع النزيف الجماعي في المصابين المتعددين",
   "title_en": "The Management of Massive Bleeding in Polytrauma Patients",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "بروتوكول النزيف الجماعي ونقل المكونات",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=4986&id=724"
  },
  {
   "id": "ehc_icu_infection",
   "title_ar": "الوقاية من العدوى في العناية المركزة",
   "title_en": "Prevention of Infection in Intensive Care Unit",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "حزمة منع العدوى المرتبطة بالعناية (CLABSI/CAUTI/VAP)",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?id=750"
  },
  {
   "id": "eda_antimicrobial_formulary",
   "title_ar": "الفورمولاري المصري للمضادات الميكروبية 2023",
   "title_en": "Egyptian National Antimicrobial Formulary 2023",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "جرعات وتعديل الكلى للمضادات المتاحة في مصر + تصنيف AWaRe",
   "url": "https://edaegypt.gov.eg/media/qzvhzsrl/egyptian-national-antimicrobial-formulary-2023-v1.pdf"
  },
  {
   "id": "eda_mdro",
   "title_ar": "الدليل القومي لاستخدام المضادات في عدوى MDR",
   "title_en": "National Guidance for Antimicrobial Use in Infections — MDRO",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "سياسة المضادات في العدوى المقاومة",
   "url": "https://www.edaegypt.gov.eg/media/me5bwkal/guide-line-national-guidance-for-antimicrobial-use-in-infections-mdros.pdf"
  },
  {
   "id": "eda_antibiogram",
   "title_ar": "دليل الأنتيبيوجرام المصري",
   "title_en": "Guidance — Antibiogram",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "أنماط الحساسية المحلية",
   "url": "https://edaegypt.gov.eg/media/joqnsv4i/guidance-final-antibiogram_-27-july.pdf"
  },
  {
   "id": "eda_amr_monitoring",
   "title_ar": "الدليل القومي لمراقبة استخدام المضادات",
   "title_en": "National Guidance of Antimicrobial Monitoring",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "مراقبة الاستهلاك والاستخدام الرشيد",
   "url": "https://edaegypt.gov.eg/media/2sbj3bqj/6-national-guidance-of-antimicrobial-monitoring_3.pdf"
  },
  {
   "id": "eda_drug_formulary",
   "title_ar": "الفورمولاري المصري للأدوية (فصول: القلب، الغدد، العصبي، الجهاز الهضمي)",
   "title_en": "Egyptian National Drug Formulary (chapters)",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2025,
   "tier": "egyptian",
   "covers_ar": "جرعات الأدوية المتاحة في مصر — المرجع لجرعات التسكين والفازوبريسر",
   "url": "https://dev.edaegypt.gov.eg/en/the-regulatory-reference-of-the-egyptian-drug-authority-eda/the-egyptian-drug-formulary/"
  },
  {
   "id": "ssc_2021",
   "title_ar": "حملة النجاة من الإنتان 2021",
   "title_en": "Surviving Sepsis Campaign 2021",
   "org": "SCCM/ESICM",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "مرجع الإنتان الأساسي: السوائل، الفازوبريسر، الستيرويد، النقل، السكر",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
  },
  {
   "id": "ardsnet",
   "title_ar": "بروتوكول ARDSnet للتهوية",
   "title_en": "ARDS Network Mechanical Ventilation Protocol",
   "org": "NIH NHLBI ARDS Network",
   "country": "INT",
   "year": 2008,
   "tier": "international",
   "covers_ar": "VT، Pplat، pH، جدول PEEP/FiO2",
   "url": "https://www.ardsnet.org/files/ventilator_protocol_2008-07.pdf"
  },
  {
   "id": "kdigo_aki",
   "title_ar": "دليل KDIGO لإصابة الكلى الحادة",
   "title_en": "KDIGO AKI Guideline",
   "org": "KDIGO",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "تعريف ومراحل AKI، بدء RRT، جرعة CRRT",
   "url": "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf"
  },
  {
   "id": "ukka_hyperk",
   "title_ar": "دليل فرط البوتاسيوم",
   "title_en": "UKKA Hyperkalaemia Guideline 2023",
   "org": "UK Kidney Association",
   "country": "INT",
   "year": 2023,
   "tier": "international",
   "covers_ar": "كالسيوم، إنسولين-جلوكوز، سالبوتامول، binders، غسيل",
   "url": "https://www.ukkidney.org/wp-content/uploads/drupal-archive/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf"
  },
  {
   "id": "jbds_dka",
   "title_ar": "دليل DKA للبالغين",
   "title_en": "JBDS-IP DKA in Adults 2023",
   "org": "Joint British Diabetes Societies",
   "country": "INT",
   "year": 2023,
   "tier": "international",
   "covers_ar": "سوائل، FRIII، بوتاسيوم، معايير الشفاء",
   "url": "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_02_DKA_Guideline_with_QR_code_March_2023.pdf"
  },
  {
   "id": "erbp_hyponatremia",
   "title_ar": "دليل نقص الصوديوم",
   "title_en": "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia",
   "org": "ERBP / ERC-ESICM",
   "country": "INT",
   "year": 2014,
   "tier": "international",
   "covers_ar": "3% saline، حدود التصحيح، desmopressin",
   "url": "https://www.european-renal-best-practice.org/sites/default/files/u33/short%20version%20hyponatraemia%20English%20FINAL.pdf"
  },
  {
   "id": "nice_cg141",
   "title_ar": "نزيف الجهاز الهضمي العلوي",
   "title_en": "NICE CG141 — Acute Upper GI Bleeding",
   "org": "NICE",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "المنظار، PPI، terlipressin، الصفائح",
   "url": "https://www.nice.org.uk/guidance/CG141/chapter/recommendations"
  },
  {
   "id": "acg_ugib",
   "title_ar": "دليل ACG للنزيف الهضمي العلوي",
   "title_en": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding 2021",
   "org": "American College of Gastroenterology",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "نقل الدم، جرعة PPI، erythromycin",
   "url": "https://med.emory.edu/departments/medicine/_documents/obineme-acg-clinical-guideline--ugib.pdf"
  },
  {
   "id": "nice_ng217",
   "title_ar": "دليل الصرع والحالة الصرعية",
   "title_en": "NICE NG217 — Epilepsies in children, young people and adults",
   "org": "NICE",
   "country": "INT",
   "year": 2022,
   "tier": "international",
   "covers_ar": "تعريف 5 دقايق، بنزوديازيبين، خط تاني، خط تالت",
   "url": "https://www.nice.org.uk/guidance/NG217/chapter/7-treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
  },
  {
   "id": "ncs_se",
   "title_ar": "دليل الحالة الصرعية",
   "title_en": "NCS Guidelines for Evaluation and Management of Status Epilepticus",
   "org": "Neurocritical Care Society",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "جدول جرعات كل مضادات الحالة الصرعية",
   "url": "https://www.neurocriticalcare.org/Portals/0/Docs/Resources/SE_Guidelines_NCS_0412.pdf"
  },
  {
   "id": "padis_2018",
   "title_ar": "دليل التسكين والتهدئة والهذيان",
   "title_en": "PADIS 2018",
   "org": "Society of Critical Care Medicine",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "light sedation، اختيار الأدوية، delirium",
   "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-for-the-prevention-and-management-of-pa"
  },
  {
   "id": "ats_accp_liberation",
   "title_ar": "الفصل عن المنفس",
   "title_en": "ATS/ACCP Liberation From Mechanical Ventilation 2017",
   "org": "ATS/ACCP",
   "country": "INT",
   "year": 2017,
   "tier": "international",
   "covers_ar": "SBT بالضغط الداعم، cuff leak، NIV وقائية",
   "url": "https://journal.chestnet.org/article/S0012-3692(16)62325-5/fulltext"
  },
  {
   "id": "ash_vte",
   "title_ar": "الوقاية من الجلطات الوريدية",
   "title_en": "ASH 2018 VTE Prophylaxis",
   "org": "American Society of Hematology",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "LMWH مقابل UFH، الميكانيكي، ممنوع DOAC",
   "url": "https://ashpublications.org/bloodadvances/article/2/22/3198/16115/American-Society-of-Hematology-2018-guidelines-for"
  },
  {
   "id": "shea_vap",
   "title_ar": "الوقاية من VAP وVAE",
   "title_en": "SHEA/IDSA/APIC 2022 Update",
   "org": "SHEA/IDSA/APIC",
   "country": "INT",
   "year": 2022,
   "tier": "international",
   "covers_ar": "حزمة VAP الأساسية والإضافية",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10903147/"
  },
  {
   "id": "erc_post_arrest",
   "title_ar": "الرعاية بعد الإنعاش",
   "title_en": "ERC-ESICM 2021 Post-resuscitation Care",
   "org": "ERC/ESICM",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "أكسجين، CO2، ضغط، TTM، prognostication",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7993077/"
  },
  {
   "id": "das_2015",
   "title_ar": "المجرى الهوائي الصعب",
   "title_en": "DAS 2015 Guidelines",
   "org": "Difficult Airway Society",
   "country": "INT",
   "year": 2015,
   "tier": "international",
   "covers_ar": "خطة A/B/C/D",
   "url": "https://database.das.uk.com/files/das2015intubation_guidelines.pdf"
  },
  {
   "id": "bja_icu_intubation",
   "title_ar": "التنبيب في المريض الحرج",
   "title_en": "Guidelines for the management of tracheal intubation in critically ill adults",
   "org": "DAS/ICS/FICM/RCoA (BJA)",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "preoxygenation، فيديو لارينجوسكوب، عدد المحاولات",
   "url": "https://www.bjanaesthesia.org/article/S0007-0912(17)54060-X/fulltext"
  },
  {
   "id": "enls_airway",
   "title_ar": "بروتوكول المجرى الهوائي والتهوية (ENLS)",
   "title_en": "NCS ENLS 6.0 — Airway, Breathing and Mechanical Ventilation",
   "org": "Neurocritical Care Society",
   "country": "INT",
   "year": 2024,
   "tier": "international",
   "covers_ar": "جرعات RSI، RASS، PaCO2، cuff pressure",
   "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf"
  }
 ],
 "needs_confirmation": [
  {
   "protocol_id": "sedation_analgesia",
   "item_ar": "جرعات infusions للـ propofol وdexmedetomidine وmidazolam",
   "reason_ar": "PADIS بتحدد الاختيار والهدف (RASS 0 إلى −2) مش الجرعات؛ الجرعات الرقمية لازم تتأكد من الـ SmPC أو فصل الجهاز العصبي في الفورمولاري المصري قبل ما تتحول لأرقام في التطبيق."
  },
  {
   "protocol_id": "vte_prophylaxis",
   "item_ar": "جرعة enoxaparin الوقائية وUFH",
   "reason_ar": "ASH 2018 بتحدد الاختيار (LMWH أفضل من UFH) مش الجرعة الرقمية؛ محتاجة تأكيد من الفورمولاري المصري."
  },
  {
   "protocol_id": "upper_gi_bleed",
   "item_ar": "جرعة terlipressin",
   "reason_ar": "NICE CG141 بتوصي بالبدء والتوقف بعد 5 أيام لكن مش بتحدد الجرعة؛ محتاجة SmPC/بروتوكول الوحدة."
  },
  {
   "protocol_id": "sepsis_septic_shock",
   "item_ar": "جرعة بدء norepinephrine",
   "reason_ar": "المراجع بتحدد الهدف (MAP ≥65) ونقطة إضافة vasopressin (0.25–0.5 µg/kg/min) لكن مش جرعة بدء رقمية موحدة؛ تُترك لبروتوكول الوحدة."
  },
  {
   "protocol_id": "ards_ventilation",
   "item_ar": "جرعة الـ neuromuscular blocker",
   "reason_ar": "التوصية (boluses متقطعة أفضل من infusion) متوفرة، لكن الجرعة الرقمية مش في الوثيقة المستخدمة."
  },
  {
   "protocol_id": "dka_adult",
   "item_ar": "نسخة الأطفال من DKA",
   "reason_ar": "دليل EHC المصري للـ DKA نطاقه أطفال؛ بروتوكول البالغين هنا مبني على JBDS. لو التطبيق هيستخدم في عناية أطفال محتاج نسخة منفصلة من دليل EHC."
  }
 ],
 "left_out": [
  {
   "item_ar": "أنظمة المضادات الحيوية التفصيلية لكل عدوى",
   "reason_ar": "بتتبني في تاب المضادات الحيوية (مهمة تانية) ومصدرها فورمولاري EDA — مكررهاش هنا عشان مفيش تعارض."
  },
  {
   "item_ar": "anticoagulation للـ CRRT",
   "reason_ar": "مفيش وثيقة مصدر اتفحصت بتحدد البروتوكول الرقمي؛ محتاج مرجع مخصص قبل النشر."
  },
  {
   "item_ar": "بروتوكول النزيف الجماعي بالأرقام (نقل مكونات 1:1:1 إلخ)",
   "reason_ar": "دليل EHC للنزيف الجماعي موجود ومتاح، لكن أرقامه محتاجة استخراج ومراجعة منفصلة."
  }
 ]
};
