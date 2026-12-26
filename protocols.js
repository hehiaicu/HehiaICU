/* Protocols & guidelines data - English clinical content. Do not invent content here. */
window.PROTOCOLS = {
 "meta": {
  "app": "تطبيق تسليم العناية — Protocols & Guidelines",
  "version": "1.0",
  "generated": "2026-12-17",
  "language": "English clinical content",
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
  "sources_unique_count": 31,
  "rule_en": "No number without a source document. Every protocol carries its sources by name and link."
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
     "freq": "in the first 3 hours"
    },
    {
     "name": "Norepinephrine",
     "dose": "titrate to MAP ≥65 mmHg",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Vasopressin",
     "dose": "add-on when norepinephrine is 0.25-0.5 ug/kg/min",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Hydrocortisone",
     "dose": "200 mg/day = 50 mg",
     "route": "IV",
     "freq": "every 6 hours"
    },
    {
     "name": "Insulin (if glucose >=180 mg/dL)",
     "dose": "infusion, target 144-180 mg/dL",
     "route": "IV",
     "freq": "continuous"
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
     "name": "EHC Sepsis & Septic Shock 2026 (Egyptian)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
    },
    {
     "name": "Surviving Sepsis Campaign 2021",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/"
    }
   ],
   "purpose_en": "Rapid recognition, resuscitation and treatment in the first hour to cut mortality and save organs.",
   "criteria_en": [
    "Sepsis = infection + organ dysfunction (SOFA >=2); a clinical diagnosis, not a single lab test.",
    "Septic shock = need for a vasopressor to keep MAP >=65 mmHg with lactate >2 mmol/L after adequate fluid resuscitation."
   ],
   "steps_en": [
    "Read blood lactate immediately and repeat it (serial lactate).",
    "Draw blood cultures before antibiotics, without delaying treatment.",
    "Antibiotics immediately and within 1 hour in shock or probable/confirmed sepsis; in possible sepsis without shock: rapid assessment and a decision within 3 hours.",
    "Fluids: balanced crystalloid 30 mL/kg in the first 3 hours.",
    "If the pressure is still low: start norepinephrine, which can be given through a peripheral line without waiting for central access.",
    "Target MAP >=65 mmHg; if age >=65 years: 60-65 mmHg.",
    "If escalating doses are needed: add vasopressin rather than raising norepinephrine alone.",
    "Hydrocortisone 200 mg/day (50 mg IV every 6 hours) when norepinephrine >=0.25 ug/kg/min for >=4 hours.",
    "Source control within 6 hours of diagnosis if drainage/debridement/device removal is needed.",
    "Beta-lactam by prolonged infusion after the loading dose, and de-escalation as soon as sensitivities are back."
   ],
   "pitfalls_en": [
    "Starches and gelatin are contraindicated; routine albumin is not recommended.",
    "Empirical antifungal, vitamin C, IVIG and blood purification are not treatments for sepsis.",
    "Terlipressin is contraindicated in septic shock.",
    "Never delay antibiotics to obtain cultures.",
    "Open transfusion is contraindicated: restrictive at Hb 70 g/L."
   ],
   "targets_en": [
    "MAP >=65 mmHg (60-65 if age >=65)",
    "Lactate falling with resuscitation",
    "Urine output >0.5 mL/kg/h",
    "Normal capillary refill"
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
     "dose": "not used routinely",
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
     "name": "EHC Prevention of VAP (Egyptian, built on SHEA/IDSA 2022)",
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
   ],
   "purpose_en": "A daily bundle that reduces VAP, VAE and ventilation duration.",
   "criteria_en": [
    "Every mechanically ventilated patient from the first day of intubation.",
    "Adherence is measured as bundle compliance and VAP/VAE rate is tracked."
   ],
   "steps_en": [
    "Keep the head of the bed at 30-45 degrees continuously.",
    "Daily tooth brushing without chlorhexidine.",
    "Keep sedation at the lowest possible level under a written protocol.",
    "Daily spontaneous awakening trial + ventilator liberation protocol.",
    "Assess readiness for extubation every day.",
    "Early enteral feeding is better than parenteral.",
    "Change the ventilator circuit only if soiled or faulty.",
    "Prevent unplanned extubation and re-intubation - the most important point in the bundle.",
    "If intubation beyond 48-72 hours is expected: consider a tube with subglottic secretion drainage.",
    "Cuff pressure 20-30 cmH2O.",
    "NIPPV in selected cases; closed suction if available.",
    "Selective digestive decontamination is not used in a unit with high resistance."
   ],
   "pitfalls_en": [
    "Routine oral chlorhexidine is contraindicated.",
    "Daily circuit changes increase the risk.",
    "Unnecessary deep sedation prolongs ventilation.",
    "Re-intubation is the biggest risk."
   ],
   "targets_en": [
    "HOB 30-45 degrees at all times",
    "Daily SAT + SBT for eligible patients",
    "Cuff pressure 20-30 cmH2O",
    "Circuit changed for a reason, not routinely",
    "Monthly VAP/VAE rate recorded"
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
     "dose": "per SmPC — bolus not an infusion",
     "route": "IV",
     "freq": "as needed"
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
     "name": "EHC Sepsis 2026 — Respiratory Support (Egyptian)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf"
    }
   ],
   "purpose_en": "Small volume and low plateau pressure to reduce VILI and improve survival.",
   "criteria_en": [
    "Acute onset + PaO2/FiO2 <=300 + bilateral infiltrates + no evidence of left atrial hypertension (ARDSnet)."
   ],
   "steps_en": [
    "Calculate PBW: male = 50 + 2.3 x (height in inches - 60), female = 45.5 + 2.3 x (height in inches - 60).",
    "Start VT 8 mL/kg PBW and reduce by 1 mL/kg every <=2 hours down to 6 mL/kg PBW.",
    "Set RR to reach pH 7.30-7.45 (maximum RR 35).",
    "Check plateau pressure every 4 hours and after any change: target <=30 cmH2O.",
    "If Pplat >30: reduce VT by 1 mL/kg (minimum 4 mL/kg).",
    "Oxygen: PaO2 55-80 mmHg or SpO2 88-95%, and PEEP not below 5 cmH2O.",
    "Moderate-severe ARDS: prone for >12 hours a day.",
    "Intermittent NMBA boluses are better than a continuous infusion.",
    "Hypoxemic failure before intubation: HFNC first, then NIPPV.",
    "Severe ARDS with failure of conventional ventilation: VV-ECMO in an experienced centre."
   ],
   "pitfalls_en": [
    "High VT or an unmonitored Pplat = VILI.",
    "SpO2 above 95% is not the goal.",
    "Incremental PEEP titration is contraindicated in moderate-severe ARDS.",
    "Fluid overload prolongs ventilation."
   ],
   "targets_en": [
    "VT 6 mL/kg PBW",
    "Plateau pressure <=30 cmH2O",
    "pH 7.30-7.45",
    "SpO2 88-95% / PaO2 55-80 mmHg",
    "Prone >12 hours/day in moderate-severe"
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
     "freq": "single dose"
    },
    {
     "name": "Etomidate",
     "dose": "0.3 mg/kg",
     "route": "IV",
     "freq": "single dose"
    },
    {
     "name": "Propofol (if severely hypertensive)",
     "dose": "1.5 mg/kg",
     "route": "IV",
     "freq": "single dose"
    },
    {
     "name": "Succinylcholine",
     "dose": "0.5–1.1 mg/kg",
     "route": "IV",
     "freq": "single dose"
    },
    {
     "name": "Rocuronium",
     "dose": "0.6–1.2 mg/kg",
     "route": "IV",
     "freq": "single dose"
    },
    {
     "name": "Fentanyl",
     "dose": "2–3 µg/kg over 30-60 seconds",
     "route": "IV",
     "freq": "premedication"
    },
    {
     "name": "Lidocaine",
     "dose": "1.5 mg/kg 60-90 seconds before",
     "route": "IV",
     "freq": "if intracranial pressure is raised"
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
     "name": "NCS ENLS 6.0 Airway Protocol (drug doses)",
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
   ],
   "purpose_en": "Intubation on the first attempt with the least hypoxia and hypotension, and a ready backup plan.",
   "criteria_en": [
    "Every ICU intubation is treated as a potentially difficult airway.",
    "Have the FONA set and assistance ready before the first attempt."
   ],
   "steps_en": [
    "Checklist and role allocation, and agree a plan A/B/C/D before you start.",
    "Preoxygenation: tight mask 100% O2 at 10-15 L/min for 3 minutes, and CPAP 5-10 cmH2O if oxygenation is poor.",
    "Nasal oxygen throughout: 5 L/min while awake, 15 L/min after loss of consciousness.",
    "Optimise haemodynamics before induction: fluids or a ready vasopressor, and raise the head 30-45 degrees.",
    "Premedication: fentanyl 2-3 ug/kg slowly, and lidocaine 1.5 mg/kg 60-90 seconds before if intracranial pressure is raised.",
    "Induction: ketamine 2 mg/kg or etomidate 0.3 mg/kg (propofol 1.5 mg/kg if severely hypertensive).",
    "Paralytic in parallel: succinylcholine 0.5-1.1 mg/kg or rocuronium 0.6-1.2 mg/kg.",
    "Wait for full relaxation: 45 seconds for succinylcholine and 60 seconds for rocuronium.",
    "Videolaryngoscope (especially if MACOCHA >=3) - the aim is first-pass success.",
    "Maximum 3 attempts, the fourth by an expert, then declare failed intubation and move to B/C.",
    "Confirm intubation with waveform capnography and set the cuff to 20-30 cmH2O.",
    "Start continuous sedation immediately after intubation."
   ],
   "pitfalls_en": [
    "Intubation without capnography = risk of oesophageal intubation.",
    "Succinylcholine is contraindicated in hyperkalaemia or denervation injury older than 24-72 hours.",
    "Multiple attempts = hypoxia, hypotension and arrest.",
    "Propofol in a hypovolaemic patient causes collapse.",
    "A FONA set that is not ready = no plan D."
   ],
   "targets_en": [
    "First-pass success",
    "SpO2 maintained",
    "ETCO2 waveform confirmed",
    "Cuff pressure 20-30 cmH2O"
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
     "dose": "500 mL over 10-15 minutes (SBP <90) or 1 L over 60 minutes (SBP >=90)",
     "route": "IV",
     "freq": "then per the fluid schedule"
    },
    {
     "name": "Human soluble insulin (Actrapid/Humulin S)",
     "dose": "0.1 units/kg/h, reduced to 0.05 units/kg/h if glucose <14 mmol/L",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Potassium chloride",
     "dose": "40 mmol/L if K 3.5-5.5; not added if K >5.5",
     "route": "IV with the fluids",
     "freq": "continuous"
    },
    {
     "name": "Glucose 10%",
     "dose": "125 mL/h",
     "route": "IV",
     "freq": "when glucose <14 mmol/L"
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
     "name": "EHC — Diabetic Ketoacidosis CPG (Egyptian, paediatric scope)",
     "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1261/mod_book/intro/Diabetic%20Ketoacidosis%20.pdf"
    }
   ],
   "purpose_en": "Close the DKA safely: fluids + fixed-rate insulin + potassium, while preventing hypoglycaemia and hypokalaemia.",
   "criteria_en": [
    "Glucose >11 mmol/L, or a known diabetic with ketones >=3 mmol/L (or urine ++).",
    "Venous pH <7.3 and/or bicarbonate <15 mmol/L.",
    "Severity markers: ketones >6, bicarbonate <5, pH <7.0, SBP <90, or reduced consciousness."
   ],
   "steps_en": [
    "Fluids: SBP <90 -> 500 mL 0.9% NaCl over 10-15 minutes; SBP >=90 -> 1 L over 60 minutes.",
    "Then 1 L with KCl over 2 hours, then 1 L over 2 hours, then over 4 hours, then over 6 hours.",
    "Start FRIII 0.1 units/kg/h: 50 units human soluble insulin (Actrapid/Humulin S) in 50 mL 0.9% NaCl.",
    "If the patient takes basal insulin (glargine/detemir/degludec), continue it at its usual time.",
    "Potassium: >5.5 -> do not add; 3.5-5.5 -> 40 mmol/L; <3.5 -> senior review and stronger replacement with cardiac monitoring.",
    "Monitoring: venous gas for pH, bicarbonate and K at 60 minutes and 2 hours, then every 2 hours; glucose every hour; ketones every hour if the meter is available.",
    "When glucose <14 mmol/L: 10% glucose 125 mL/h, and consider reducing insulin to 0.05 units/kg/h.",
    "Bicarbonate is not routine; it is discussed only at pH <7.0 and with senior guidance.",
    "Resolution: ketones <0.6 mmol/L with venous pH >7.3 (or bicarbonate >18) - then stop FRIII and switch to SC insulin with a 1-2 hour overlap.",
    "Look for the precipitant (infection, missed insulin, MI, drugs)."
   ],
   "pitfalls_en": [
    "Stopping insulin when the sugar improves - it is stopped only when the ketones close.",
    "Neglecting potassium = arrhythmia.",
    "Rapid fluids in 18-25 year olds, the elderly, or heart/renal failure.",
    "Routine bicarbonate is harmful.",
    "Forgetting the precipitant = relapse."
   ],
   "targets_en": [
    "Ketone fall >=0.5 mmol/L/h or bicarbonate rise 3 mmol/L/h",
    "Potassium 4.0-5.5 mmol/L",
    "Resolution: ketones <0.6 mmol/L and pH >7.3"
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
     "dose": "30 mL over 10 minutes",
     "route": "IV",
     "freq": "single dose (if ECG changes)"
    },
    {
     "name": "Calcium chloride 10%",
     "dose": "10 mL over 5 minutes",
     "route": "IV",
     "freq": "single dose (arrest/peri-arrest)"
    },
    {
     "name": "Soluble insulin + glucose",
     "dose": "10 units in 25 g glucose",
     "route": "IV infusion",
     "freq": "single dose"
    },
    {
     "name": "Glucose 10%",
     "dose": "50 mL/h for 5 hours",
     "route": "IV",
     "freq": "if glucose before treatment <7.0 mmol/L"
    },
    {
     "name": "Salbutamol nebulised",
     "dose": "10–20 mg",
     "route": "nebuliser",
     "freq": "adjunct"
    },
    {
     "name": "Sodium zirconium cyclosilicate",
     "dose": "10 g",
     "route": "PO",
     "freq": "3 times daily for up to 72 hours"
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
   ],
   "purpose_en": "Protect the heart immediately, then shift potassium into the cells, then remove it from the body.",
   "criteria_en": [
    "Mild 5.5-5.9, moderate 6.0-6.4, severe >=6.5 mmol/L.",
    "Immediate ECG for every K >=6.0, and continuous monitoring if >=6.5 or if there are changes or a rapid rise."
   ],
   "steps_en": [
    "Sample on a blood gas analyzer immediately, and do not wait for the lab if there are ECG changes.",
    "Step 1 cardiac protection: 30 mL 10% calcium gluconate over 10 minutes or 10 mL 10% calcium chloride over 5 minutes; in arrest/peri-arrest the chloride is preferred.",
    "Step 2 intracellular shift: 10 units soluble insulin in 25 g glucose as an IV infusion.",
    "If glucose before treatment is <7.0 mmol/L: 10% glucose 50 mL/h for 5 hours.",
    "Nebulised salbutamol 10-20 mg as an adjunct - never alone.",
    "Step 3 potassium removal: sodium zirconium cyclosilicate 10 g x 3 daily for up to 72 hours (severe, and usable in moderate); patiromer 8.4 g depending on availability.",
    "Stop RAASi (ACE-I/ARB/MRA) if K >=6 mmol/L.",
    "Haemodialysis patients with K >=6.5: urgent dialysis.",
    "Check K at 1, 2, 4, 6 and 24 hours, and glucose at 0/30/60/90/120/180/240/300/360 minutes."
   ],
   "pitfalls_en": [
    "Calcium resonium is not routine in the acute setting.",
    "Salbutamol alone is contraindicated in severe hyperkalaemia.",
    "No ECG monitoring = arrhythmia risk.",
    "Hypoglycaemia after insulin-glucose is common without follow-up."
   ],
   "targets_en": [
    "Normal ECG",
    "K falling and safe",
    "Glucose >4 mmol/L after insulin",
    "Prevent rebound hyperkalaemia (24-hour follow-up)"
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
     "dose": "150 mL (or 2 mL/kg if body composition is unusual) over 20 minutes, repeated until +5 mmol/L",
     "route": "IV",
     "freq": "as needed"
    },
    {
     "name": "Desmopressin",
     "dose": "2 µg",
     "route": "IV",
     "freq": "single dose if overcorrected"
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
   ],
   "purpose_en": "Rescue the patient with severe neurological symptoms without causing osmotic demyelination.",
   "criteria_en": [
    "Hyponatraemia = Na <135 mmol/L; a true deficit must be hypotonic (confirm glucose and osmolality).",
    "Severe symptoms (vomiting, seizures, drowsiness, coma) = an emergency needing hypertonic saline immediately.",
    "Acute = known <48 hours; chronic = >=48 hours or unknown (treated as chronic)."
   ],
   "steps_en": [
    "Confirm serum osmolality and glucose: correct sodium by 2.4 mmol/L for every 5.5 mmol/L rise in glucose (100 mg/dL).",
    "If there are severe neurological symptoms: 150 mL 3% hypertonic saline over 20 minutes, repeated until sodium rises 5 mmol/L in the first hour.",
    "After a 5 mmol/L rise: stop the hypertonic saline, and measure sodium every 2 hours.",
    "If symptoms improve: continue fluids/treat the cause with a maximum +10 mmol/L in the first 24 hours and +8 mmol/L every 24 hours after that.",
    "If symptoms persist: continue 3% saline until symptoms improve or a further 5 mmol/L rise.",
    "If correction exceeds the limit: stop the stimulus with desmopressin 2 ug IV plus 5% glucose to lower sodium.",
    "SIADH without symptoms: fluid restriction is first line, with a target of +5 mmol/L/24 hours.",
    "Treat the cause (drugs, hypothyroidism, adrenal insufficiency, fluid loss)."
   ],
   "pitfalls_en": [
    "Rapid correction = osmotic demyelination.",
    "Hypotonic fluids without calculation = deterioration.",
    "Neglecting the glucose correction makes you diagnose wrongly.",
    "No sodium check every 2 hours = silent overcorrection."
   ],
   "targets_en": [
    "+5 mmol/L in the first hour (if severe symptoms)",
    "Maximum +10 mmol/L in the first 24 hours",
    "Maximum +8 mmol/L every 24 hours after that"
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
     "dose": ">=80 mg/day (loading dose then infusion or intermittent doses)",
     "route": "IV",
     "freq": "for >=3 days then BID for two weeks"
    },
    {
     "name": "Terlipressin",
     "dose": "dose per SmPC - started at first suspicion, stopped after control or at 5 days",
     "route": "IV",
     "freq": "per protocol"
    },
    {
     "name": "Erythromycin",
     "dose": "250 mg",
     "route": "IV infusion",
     "freq": "20-90 minutes before endoscopy"
    },
    {
     "name": "Prophylactic antibiotic (variceal)",
     "dose": "per unit policy",
     "route": "IV",
     "freq": "from first presentation"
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
   ],
   "purpose_en": "Resuscitate, stratify risk, scope at the right time, and stop the bleeding and prevent rebleeding.",
   "criteria_en": [
    "Glasgow-Blatchford score <=1 = a candidate for discharge and outpatient follow-up.",
    "Full Rockall after endoscopy to define rebleeding risk.",
    "Suspected variceal bleeding = a different pathway (terlipressin + antibiotic + band ligation)."
   ],
   "steps_en": [
    "Resuscitation: two large lines, fluids, and restrictive transfusion.",
    "Transfusion: target Hb <7 g/dL; in cardiac disease <8 g/dL; a hypotensive patient is transfused above 7.",
    "Platelets: transfuse if active bleeding and platelets <50 x10^9/L; do not transfuse platelets in a stable non-bleeding patient.",
    "Endoscopy: immediately after resuscitation if the patient is unstable, and within 24 hours for the rest.",
    "No PPI before endoscopy in suspected non-variceal bleeding.",
    "After endoscopy, if there are stigmata: high-dose PPI (>=80 mg/day) for >=3 days, then BID for two weeks.",
    "Non-variceal: dual endoscopic therapy (injection + thermal or mechanical); adrenaline alone is contraindicated.",
    "Variceal: terlipressin from first presentation, stopped after control or at 5 days, with prophylactic antibiotic and band ligation; and TIPS if uncontrolled.",
    "Erythromycin 250 mg 20-90 minutes before endoscopy to improve views (limited benefit on outcomes).",
    "Repeat endoscopy for rebleeding, then TAE or surgery."
   ],
   "pitfalls_en": [
    "Over-transfusion harms as much as under-transfusion.",
    "Adrenaline alone in non-variceal bleeding is contraindicated.",
    "Delaying endoscopy in an unstable patient.",
    "Forgetting the antibiotic in variceal bleeding.",
    "Transfusing platelets in a non-bleeding patient."
   ],
   "targets_en": [
    "Hb >=7 g/dL (>=8 in cardiac disease)",
    "Endoscopic haemostasis",
    "Prevent rebleeding",
    "Endoscopy within 24 hours"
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
     "dose": "0.1 mg/kg (maximum 4 mg), repeated once",
     "route": "IV",
     "freq": "after 5-10 minutes"
    },
    {
     "name": "Diazepam",
     "dose": "0.15 mg/kg (maximum 10 mg)",
     "route": "IV",
     "freq": "repeated once after 5 minutes"
    },
    {
     "name": "Midazolam",
     "dose": "10 mg (over 40 kg)",
     "route": "IM",
     "freq": "single dose if no IV access"
    },
    {
     "name": "Levetiracetam",
     "dose": "1000–3000 mg (2–5 mg/kg/min)",
     "route": "IV",
     "freq": "loading dose"
    },
    {
     "name": "Phenytoin",
     "dose": "20 mg/kg at <=50 mg/min",
     "route": "IV",
     "freq": "loading dose"
    },
    {
     "name": "Valproate sodium",
     "dose": "20–40 mg/kg (3–6 mg/kg/min)",
     "route": "IV",
     "freq": "loading dose"
    },
    {
     "name": "Midazolam infusion (RSE)",
     "dose": "0.2 mg/kg at 2 mg/min then 0.05-2 mg/kg/h",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Propofol (RSE)",
     "dose": "1-2 mg/kg then 30-200 ug/kg/min",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Phenobarbital",
     "dose": "20 mg/kg (50–100 mg/min)",
     "route": "IV",
     "freq": "loading dose"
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
     "name": "EHC Epilepsy in Egypt (Egyptian) — SE section",
     "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=3945&id=631"
    },
    {
     "name": "NICE NG217 — Treating status epilepticus",
     "url": "https://www.nice.org.uk/guidance/NG217/chapter/7-treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures"
    },
    {
     "name": "NCS — Guidelines for the Evaluation and Management of Status Epilepticus (doses)",
     "url": "https://www.neurocriticalcare.org/Portals/0/Docs/Resources/SE_Guidelines_NCS_0412.pdf"
    }
   ],
   "purpose_en": "Stop the seizure fast: the right benzodiazepine early, then the second line immediately, then coma therapy if refractory.",
   "criteria_en": [
    "A seizure lasting >=5 minutes, or repeated seizures without regaining consciousness between them = status epilepticus.",
    "Confirm glucose, hypoxia and hypotension, and consider eclampsia and alcohol withdrawal."
   ],
   "steps_en": [
    "ABC, oxygen, monitor, glucose immediately, and IV access.",
    "First line: IV lorazepam 0.1 mg/kg (maximum 4 mg) repeated once after 5-10 minutes; or diazepam 0.15 mg/kg (maximum 10 mg).",
    "No IV access: IM midazolam 10 mg for adults (>40 kg) or buccal midazolam, with IV access sited at the same time.",
    "Second line if the seizure continues after two benzodiazepine doses: levetiracetam, phenytoin or valproate - start the second line early and do not wait.",
    "Phenytoin 20 mg/kg at a maximum rate of 50 mg/min with cardiac monitoring, or levetiracetam 1000-3000 mg, or valproate 20-40 mg/kg.",
    "If it continues: refractory SE - midazolam infusion 0.2 mg/kg loading at 2 mg/min then 0.05-2 mg/kg/h, or propofol 1-2 mg/kg then 30-200 ug/kg/min, with EEG.",
    "Target in RSE: burst suppression on EEG, started within the hour.",
    "Phenobarbital 20 mg/kg if a third line is needed, and general anaesthesia under expert guidance.",
    "Support the pressure: if SBP <90 or MAP <70 start a vasopressor.",
    "Do an EEG if the patient does not regain consciousness - non-convulsive SE is possible."
   ],
   "pitfalls_en": [
    "An inadequate benzodiazepine dose = first-line failure.",
    "Delaying the second line until you see the benzo response.",
    "Forgetting glucose.",
    "Propofol infusion syndrome with high prolonged doses.",
    "No EEG = undiagnosed non-convulsive SE."
   ],
   "targets_en": [
    "Clinical seizure stopped",
    "Burst suppression on EEG in RSE",
    "SBP >=90 / MAP >=70",
    "Normal glucose"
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
     "dose": "infusion — dose per SmPC/unit protocol",
     "route": "IV infusion",
     "freq": "continuous with titration"
    },
    {
     "name": "Dexmedetomidine",
     "dose": "infusion — dose per SmPC/unit protocol",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Fentanyl",
     "dose": "bolus 2-3 ug/kg for acute analgesia (same dose as pre-intubation)",
     "route": "IV",
     "freq": "as needed"
    },
    {
     "name": "Midazolam",
     "dose": "per SmPC — best avoided as a long infusion",
     "route": "IV",
     "freq": "as needed"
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
   "needs_confirmation_ar": "جرعات infusions للـ propofol وdexmedetomidine وmidazolam محتاجة تأكيد من الـ SmPC/الفورمولاري المصري قبل النشر كأرقام.",
   "purpose_en": "A comfortable, settled patient on the least sedation possible, so they wake early and breathe alone.",
   "criteria_en": [
    "Assess pain first (analgesia-first) with a validated tool before considering a sedative.",
    "Light sedation is the default; deep sedation has specific indications."
   ],
   "steps_en": [
    "Relieve pain first - pain is a separate problem from anxiety.",
    "Target RASS 0 to -2 (light sedation) unless there is a reason for depth: raised ICP, severe ARDS with NMBA, or status epilepticus.",
    "Use short-acting drugs titrated frequently, not fixed doses.",
    "Daily spontaneous awakening trial together with a spontaneous breathing trial.",
    "Prefer propofol or dexmedetomidine over benzodiazepines in the ventilated patient.",
    "Assess delirium every day (CAM-ICU) and address the cause (pain, withdrawal, restraint, drugs).",
    "Do not use antipsychotics or statins to prevent delirium.",
    "Dexmedetomidine helps when agitation prevents separation from the ventilator.",
    "Review the doses every shift and stop drugs that are not needed."
   ],
   "pitfalls_en": [
    "Routine deep sedation prolongs ventilation and ICU stay.",
    "Benzodiazepine as a long infusion increases delirium.",
    "Inadequate analgesia = agitation and tube dislodgement.",
    "No delirium assessment = delayed diagnosis."
   ],
   "targets_en": [
    "RASS 0 to -2 (unless depth is indicated)",
    "Pain controlled",
    "Daily SAT/SBT",
    "Delirium assessed daily with CAM-ICU"
   ]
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
     "name": "Systemic corticosteroid (if the cuff leak test fails)",
     "dose": "per SmPC - at least 4 hours before extubation",
     "route": "IV",
     "freq": "dose(s) before extubation"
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
   ],
   "purpose_en": "Remove the tube at the first safe moment without re-intubation.",
   "criteria_en": [
    "Improvement or resolution of the cause of ventilation, low oxygen and PEEP requirement, stable pressure without high vasopressor doses, effective cough with controlled secretions, an awake and cooperative patient.",
    "A patient ventilated >24 hours is assessed with a liberation protocol."
   ],
   "steps_en": [
    "Assess readiness every day (daily readiness screen).",
    "Spontaneous breathing trial (SBT) with pressure support 5-8 cmH2O - better than T-piece or CPAP.",
    "If the SBT succeeds: assess the airway, and do a cuff leak test if the patient is at high risk of post-extubation stridor.",
    "If the cuff leak test fails: systemic corticosteroid at least 4 hours before extubation (no need to repeat the test).",
    "A patient at high risk of failure (hypercapnia, COPD, heart failure): extubate onto preventive NIV immediately after extubation.",
    "Consider HFNC after extubation to reduce re-intubation.",
    "Monitor the first 48 hours: stridor, distress, secretions - late re-intubation is more dangerous than early.",
    "Reassess the cause of failure if re-intubation is needed."
   ],
   "pitfalls_en": [
    "Routine T-piece SBT although pressure support is better.",
    "Extubating a high-risk patient without preventive NIV.",
    "Ignoring the cuff leak in a high-risk patient.",
    "Late re-intubation after distress."
   ],
   "targets_en": [
    "SBT at 5-8 cmH2O succeeded",
    "Extubation without re-intubation",
    "Preventive NIV ready for the high-risk patient"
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
     "dose": "prophylaxis dose per SmPC - needs local confirmation",
     "route": "SC",
     "freq": "once daily"
    },
    {
     "name": "Unfractionated heparin",
     "dose": "per unit protocol — needs local confirmation",
     "route": "SC",
     "freq": "2–3 times daily"
    },
    {
     "name": "Intermittent pneumatic compression",
     "dose": "intermittent compression device",
     "route": "-",
     "freq": "continuous / as tolerated"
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
   "needs_confirmation_ar": "جرعات LMWH/UFH الوقائية محتاجة تأكيد من الفورمولاري المصري/SmPC قبل النشر كأرقام.",
   "purpose_en": "Prevent DVT/PE in the critically ill without increasing bleeding.",
   "criteria_en": [
    "Assess bleeding risk and VTE risk for every patient on admission and daily.",
    "Unacceptable bleeding risk = a mechanical pathway, not a pharmacological one."
   ],
   "steps_en": [
    "Acceptable bleeding risk: start pharmacological prophylaxis - LMWH is better than UFH in the critically ill.",
    "DOACs are not used in hospital for prophylaxis.",
    "Unacceptable bleeding risk: mechanical prophylaxis - intermittent pneumatic compression or graduated compression stockings.",
    "Do not combine pharmacological and mechanical routinely.",
    "Do not give extended prophylaxis after discharge.",
    "Reassess daily (new bleeding, surgery, renal function).",
    "Adjust the dose/drug to renal function and weight."
   ],
   "pitfalls_en": [
    "Forgetting to reassess after bleeding improves or worsens.",
    "DOAC for in-hospital prophylaxis is contraindicated.",
    "Using mechanical together with pharmacological routinely.",
    "Extended prophylaxis after discharge without an indication."
   ],
   "targets_en": [
    "VTE and bleeding risk assessment recorded within 24 hours",
    ">=90% adherence to the appropriate prophylaxis",
    "No hospital-acquired VTE"
   ]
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
     "dose": "titrate, target 144-180 mg/dL",
     "route": "IV infusion",
     "freq": "continuous"
    },
    {
     "name": "Glucose 10% / 50%",
     "dose": "per the hypoglycaemia protocol",
     "route": "IV",
     "freq": "when needed"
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
   ],
   "purpose_en": "Prevent hyperglycaemia and hypoglycaemia - both increase mortality.",
   "criteria_en": [
    "Any critically ill patient, especially septic, ventilated and post-operative.",
    "Measure with a calibrated device, and use venous/capillary blood as per protocol."
   ],
   "steps_en": [
    "Start an insulin infusion when glucose >=180 mg/dL (10 mmol/L).",
    "Target 144-180 mg/dL (8-10 mmol/L).",
    "Measure glucose every hour until stable, then every 1-2 hours.",
    "Treat hypoglycaemia (<70 mg/dL) immediately: stop the insulin and give glucose as per protocol.",
    "Review the insulin rate with feeding (enteral/parenteral) and any change in it.",
    "Do not use tight control (target <110) - it increases hypoglycaemia with no benefit."
   ],
   "pitfalls_en": [
    "Tight control <110 is harmful.",
    "Stopping feeding without adjusting insulin = hypoglycaemia.",
    "Irregular measurement = undetected swings."
   ],
   "targets_en": [
    "Glucose 144-180 mg/dL",
    "No hypoglycaemia <70 mg/dL",
    "Regular documented measurement"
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
     "dose": "one unit then reassess",
     "route": "IV",
     "freq": "per Hb and clinical state"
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
   ],
   "purpose_en": "Transfuse when there is benefit, and restrictively - over-transfusion harms as much as under-transfusion.",
   "criteria_en": [
    "A restrictive strategy is the default in the critically ill and septic patient.",
    "The decision to transfuse is clinical, not the Hb number alone."
   ],
   "steps_en": [
    "RBC: trigger at Hb 70 g/L (7 g/dL) in sepsis and gastrointestinal bleeding.",
    "In ischaemic heart disease: trigger at <8 g/dL.",
    "If the patient is hypotensive with bleeding: transfuse above 7 g/dL according to the clinical picture.",
    "Transfuse one unit then reassess (single-unit policy) instead of two units back to back.",
    "Platelets: transfuse if active bleeding and <50 x10^9/L; do not transfuse platelets in a stable non-bleeding patient.",
    "Follow the massive transfusion protocol in major haemorrhage with balanced components.",
    "Watch for reactions: TACO, TRALI, haemolytic reaction, and fever."
   ],
   "pitfalls_en": [
    "Open transfusion without a target.",
    "Transfusing platelets in a stable non-bleeding patient.",
    "Overlooking TACO in a fluid-overloaded patient.",
    "No reassessment after the first unit."
   ],
   "targets_en": [
    "Hb >=70 g/L (>=80 with cardiac disease)",
    "Transfuse unit by unit",
    "Record the reason for transfusion before each unit"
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
     "freq": "continuous"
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
   ],
   "purpose_en": "Identify AKI early, prevent deterioration, and start RRT at the right time.",
   "criteria_en": [
    "AKI = SCr rise >=0.3 mg/dL (>=26.5 umol/L) within 48 hours, or SCr >=1.5 times baseline within 7 days, or urine output <0.5 mL/kg/h for 6 hours.",
    "Stage 1: 1.5-1.9 times or +0.3 mg/dL, or UO <0.5 for 6-12 hours.",
    "Stage 2: 2.0-2.9 times, or UO <0.5 for >=12 hours.",
    "Stage 3: 3.0 times or SCr >=4.0 mg/dL or start of RRT, or UO <0.3 for >=24 hours or anuria >=12 hours."
   ],
   "steps_en": [
    "Stop every avoidable nephrotoxin (NSAIDs, aminoglycosides, contrast if possible).",
    "Optimise haemodynamics and volume status before any diuretic.",
    "Monitor K, acidosis and volume overload every day.",
    "RRT immediately for life-threatening fluid, electrolyte or acid-base changes (refractory hyperkalaemia, severe acidosis, refractory pulmonary oedema, dialysable drug poisoning).",
    "CRRT: effluent volume 20-25 mL/kg/h.",
    "Nutrition: protein 1.0-1.5 g/kg/day on RRT, and up to 1.7 g/kg/day on CRRT.",
    "Stage 3: avoid a subclavian catheter if possible.",
    "Adjust drug doses for renal function (especially antibiotics)."
   ],
   "pitfalls_en": [
    "Delaying RRT in a life-threatening state.",
    "Continuing nephrotoxins without an indication.",
    "Antibiotic doses not adjusted for renal function.",
    "Subclavian catheter in stage 3."
   ],
   "targets_en": [
    "Prevent SCr deterioration",
    "K, pH and volume controlled",
    "Adequate urea/fluid balance",
    "Drug doses adjusted for renal function"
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
     "name": "Sedation + analgesia (during TTM)",
     "dose": "per the sedation protocol",
     "route": "IV infusion",
     "freq": "continuous"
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
   ],
   "purpose_en": "Protect the brain and heart after ROSC: oxygen, CO2, pressure and temperature within the right range.",
   "criteria_en": [
    "Every patient after ROSC who is not awake needs intubation and intensive care.",
    "A patient who is fully awake and breathing spontaneously does not need intubation."
   ],
   "steps_en": [
    "Oxygen: titrate FiO2 to SpO2 94-98% or PaO2 75-100 mmHg - do not leave hyperoxia.",
    "Ventilation: PaCO2 35-45 mmHg (4.5-6.0 kPa) - check CO2 often under TTM because hypocapnia occurs.",
    "Pressure: avoid hypotension <65 mmHg; target a MAP adequate for urine output >0.5 mL/kg/h and falling lactate.",
    "Targeted temperature management: a steady temperature between 32 and 36 C for >=24 hours in the patient who is not awake.",
    "Prevent fever >37.7 C for >=72 hours after ROSC.",
    "Sugar: control it with the glycaemic control protocol.",
    "Seizures: treat them and do an EEG if the patient does not regain consciousness.",
    "Prognostication: not before 72 hours from ROSC, and with more than one modality (clinical exam, SSEP N20, EEG, NSE)."
   ],
   "pitfalls_en": [
    "Hyperoxia after ROSC.",
    "Incidental hypocapnia on the ventilator.",
    "Hypotension in the first hours after ROSC.",
    "Predicting a poor outcome before 72 hours."
   ],
   "targets_en": [
    "SpO2 94-98% / PaO2 75-100 mmHg",
    "PaCO2 35-45 mmHg",
    "MAP >=65 mmHg with UO >0.5 mL/kg/h",
    "Temperature 32-36 C for >=24 hours",
    "No fever >37.7 C for 72 hours"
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
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1462/mod_book/intro/Management%20of%20Sepsis%20and%20Septic%20Shock%202026.pdf",
   "covers_en": "Hour-1 bundle, fluids, vasopressor, steroid, source control, ventilation, ECMO"
  ,sum_en:'Hour-1 bundle through to source control: fluids, vasopressors, steroids, ventilation, ECMO.',org_short:'EHC'},
  {
   "id": "ehc_vap",
   "title_ar": "الوقاية من الالتهاب الرئوي المرتبط بالمنفس",
   "title_en": "Prevention of Ventilator Associated Pneumonia",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2025,
   "tier": "egyptian",
   "covers_ar": "حزمة VAP للبالغين والأطفال (مبنية على SHEA/IDSA 2022)",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1427/mod_book/intro/Prevention%20of%20Ventilator%20associated%20Pneumonia.pdf",
   "covers_en": "Adult and paediatric VAP bundle (built on SHEA/IDSA 2022)"
  ,sum_en:'VAP prevention bundle for adults and children, built on SHEA/IDSA 2022.',org_short:'EHC'},
  {
   "id": "ehc_epilepsy",
   "title_ar": "إدارة الصرع في مصر — قسم الحالة الصرعية",
   "title_en": "The Management of Epilepsy in Egypt (Section III: Status Epilepticus)",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "تعريف SE، البنزوديازيبين، الخط التاني، refractory وsuper-refractory SE بالجرعات",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=3945&id=631",
   "covers_en": "Definition of SE, benzodiazepines, second line, refractory and super-refractory SE with doses"
  ,sum_en:'Status epilepticus: benzodiazepines, then second line, then refractory SE, with doses.',org_short:'EHC'},
  {
   "id": "ehc_icu_admission",
   "title_ar": "دخول وخروج وفرز العناية المركزة",
   "title_en": "ICU Admission, Discharge and Triage",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "معايير الدخول والخروج والفرز",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1345/mod_book/intro/intensive%20care%20unit%20admission%2C%20discharge%2C%20and%20triage..pdf",
   "covers_en": "Admission, discharge and triage criteria"
  ,sum_en:'Who gets an ICU bed, who can move out, and how to triage when beds are short.',org_short:'EHC'},
  {
   "id": "ehc_dka",
   "title_ar": "الحماض الكيتوني السكري (نطاق أطفال)",
   "title_en": "Evidence-Based CPG for Diabetic Ketoacidosis",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "DKA عند الأطفال: سوائل، إنسولين، بوتاسيوم، bicarbonate — للمقارنة مع JBDS للبالغين",
   "url": "https://lms.ehc.gov.eg/lms/pluginfile.php/1261/mod_book/intro/Diabetic%20Ketoacidosis%20.pdf",
   "covers_en": "Paediatric DKA: fluids, insulin, potassium, bicarbonate - for comparison with JBDS for adults"
  ,sum_en:'Paediatric DKA: fluids, insulin, potassium, bicarbonate, to compare with JBDS for adults.',org_short:'EHC'},
  {
   "id": "ehc_massive_bleeding",
   "title_ar": "التعامل مع النزيف الجماعي في المصابين المتعددين",
   "title_en": "The Management of Massive Bleeding in Polytrauma Patients",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "بروتوكول النزيف الجماعي ونقل المكونات",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?chapterid=4986&id=724",
   "covers_en": "Massive bleeding protocol and component transfusion"
  ,sum_en:'Massive bleeding protocol and component transfusion in the polytrauma patient.',org_short:'EHC'},
  {
   "id": "ehc_icu_infection",
   "title_ar": "الوقاية من العدوى في العناية المركزة",
   "title_en": "Prevention of Infection in Intensive Care Unit",
   "org": "Egyptian Health Council",
   "country": "EG",
   "year": 2024,
   "tier": "egyptian",
   "covers_ar": "حزمة منع العدوى المرتبطة بالعناية (CLABSI/CAUTI/VAP)",
   "url": "https://lms.ehc.gov.eg/lms/mod/book/view.php?id=750",
   "covers_en": "Bundle for preventing intensive-care-associated infection (CLABSI/CAUTI/VAP)"
  ,sum_en:'One bundle for the three main ICU infections: CLABSI, CAUTI and VAP.',org_short:'EHC'},
  {
   "id": "eda_antimicrobial_formulary",
   "title_ar": "الفورمولاري المصري للمضادات الميكروبية 2023",
   "title_en": "Egyptian National Antimicrobial Formulary 2023",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "جرعات وتعديل الكلى للمضادات المتاحة في مصر + تصنيف AWaRe",
   "url": "https://edaegypt.gov.eg/media/qzvhzsrl/egyptian-national-antimicrobial-formulary-2023-v1.pdf",
   "covers_en": "Doses and renal adjustment of antimicrobials available in Egypt + AWaRe classification"
  ,sum_en:'Doses and renal adjustment of antimicrobials available in Egypt, with AWaRe groups.',org_short:'EDA'},
  {
   "id": "eda_mdro",
   "title_ar": "الدليل القومي لاستخدام المضادات في عدوى MDR",
   "title_en": "National Guidance for Antimicrobial Use in Infections — MDRO",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "سياسة المضادات في العدوى المقاومة",
   "url": "https://www.edaegypt.gov.eg/media/me5bwkal/guide-line-national-guidance-for-antimicrobial-use-in-infections-mdros.pdf",
   "covers_en": "Antimicrobial policy in resistant infections"
  ,sum_en:'Antimicrobial policy in infections caused by resistant organisms.',org_short:'EDA'},
  {
   "id": "eda_antibiogram",
   "title_ar": "دليل الأنتيبيوجرام المصري",
   "title_en": "Guidance — Antibiogram",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "أنماط الحساسية المحلية",
   "url": "https://edaegypt.gov.eg/media/joqnsv4i/guidance-final-antibiogram_-27-july.pdf",
   "covers_en": "Local susceptibility patterns"
  ,sum_en:'How to use local susceptibility patterns when choosing an empiric antibiotic.',org_short:'EDA'},
  {
   "id": "eda_amr_monitoring",
   "title_ar": "الدليل القومي لمراقبة استخدام المضادات",
   "title_en": "National Guidance of Antimicrobial Monitoring",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2023,
   "tier": "egyptian",
   "covers_ar": "مراقبة الاستهلاك والاستخدام الرشيد",
   "url": "https://edaegypt.gov.eg/media/2sbj3bqj/6-national-guidance-of-antimicrobial-monitoring_3.pdf",
   "covers_en": "Consumption monitoring and rational use"
  ,sum_en:'Tracking antimicrobial consumption and keeping use rational.',org_short:'EDA'},
  {
   "id": "eda_drug_formulary",
   "title_ar": "الفورمولاري المصري للأدوية (فصول: القلب، الغدد، العصبي، الجهاز الهضمي)",
   "title_en": "Egyptian National Drug Formulary (chapters)",
   "org": "Egyptian Drug Authority (EDA)",
   "country": "EG",
   "year": 2025,
   "tier": "egyptian",
   "covers_ar": "جرعات الأدوية المتاحة في مصر — المرجع لجرعات التسكين والفازوبريسر",
   "url": "https://dev.edaegypt.gov.eg/en/the-regulatory-reference-of-the-egyptian-drug-authority-eda/the-egyptian-drug-formulary/",
   "covers_en": "Doses of drugs available in Egypt - the reference for analgesia and vasopressor doses"
  ,sum_en:'Doses of drugs available in Egypt; the source of the analgesia and vasopressor doses here.',org_short:'EDA'},
  {
   "id": "ssc_2021",
   "title_ar": "حملة النجاة من الإنتان 2021",
   "title_en": "Surviving Sepsis Campaign 2021",
   "org": "SCCM/ESICM",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "مرجع الإنتان الأساسي: السوائل، الفازوبريسر، الستيرويد، النقل، السكر",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/",
   "covers_en": "The primary sepsis reference: fluids, vasopressor, steroid, transfusion, glucose"
  ,sum_en:'The main sepsis reference: fluids, vasopressors, steroids, transfusion, glucose.',org_short:'SCCM/ESICM'},
  {
   "id": "ardsnet",
   "title_ar": "بروتوكول ARDSnet للتهوية",
   "title_en": "ARDS Network Mechanical Ventilation Protocol",
   "org": "NIH NHLBI ARDS Network",
   "country": "INT",
   "year": 2008,
   "tier": "international",
   "covers_ar": "VT، Pplat، pH، جدول PEEP/FiO2",
   "url": "https://www.ardsnet.org/files/ventilator_protocol_2008-07.pdf",
   "covers_en": "VT, Pplat, pH, PEEP/FiO2 table"
  ,sum_en:'Lung-protective ventilation: tidal volume, plateau pressure, pH and the PEEP/FiO2 table.',org_short:'ARDSNet'},
  {
   "id": "kdigo_aki",
   "title_ar": "دليل KDIGO لإصابة الكلى الحادة",
   "title_en": "KDIGO AKI Guideline",
   "org": "KDIGO",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "تعريف ومراحل AKI، بدء RRT، جرعة CRRT",
   "url": "https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf",
   "covers_en": "AKI definition and stages, starting RRT, CRRT dose"
  ,sum_en:'AKI definition and stages, when to start RRT and the CRRT dose.',org_short:'KDIGO'},
  {
   "id": "ukka_hyperk",
   "title_ar": "دليل فرط البوتاسيوم",
   "title_en": "UKKA Hyperkalaemia Guideline 2023",
   "org": "UK Kidney Association",
   "country": "INT",
   "year": 2023,
   "tier": "international",
   "covers_ar": "كالسيوم، إنسولين-جلوكوز، سالبوتامول، binders، غسيل",
   "url": "https://www.ukkidney.org/wp-content/uploads/drupal-archive/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20191223_0.pdf",
   "covers_en": "Calcium, insulin-glucose, salbutamol, binders, dialysis"
  ,sum_en:'High potassium step by step: calcium, insulin-glucose, salbutamol, binders, dialysis.',org_short:'UKKA'},
  {
   "id": "jbds_dka",
   "title_ar": "دليل DKA للبالغين",
   "title_en": "JBDS-IP DKA in Adults 2023",
   "org": "Joint British Diabetes Societies",
   "country": "INT",
   "year": 2023,
   "tier": "international",
   "covers_ar": "سوائل، FRIII، بوتاسيوم، معايير الشفاء",
   "url": "https://abcd.care/sites/default/files/site_uploads/JBDS_Guidelines_Current/JBDS_02_DKA_Guideline_with_QR_code_March_2023.pdf",
   "covers_en": "Fluids, FRIII, potassium, resolution criteria"
  ,sum_en:'Adult DKA: fluids, fixed-rate insulin, potassium and the criteria for resolution.',org_short:'JBDS'},
  {
   "id": "erbp_hyponatremia",
   "title_ar": "دليل نقص الصوديوم",
   "title_en": "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia",
   "org": "ERBP / ERC-ESICM",
   "country": "INT",
   "year": 2014,
   "tier": "international",
   "covers_ar": "3% saline، حدود التصحيح، desmopressin",
   "url": "https://www.european-renal-best-practice.org/sites/default/files/u33/short%20version%20hyponatraemia%20English%20FINAL.pdf",
   "covers_en": "3% saline, correction limits, desmopressin"
  ,sum_en:'Low sodium: 3% saline, the correction limits, and when desmopressin is used.',org_short:'ERBP/ERC-ESICM'},
  {
   "id": "nice_cg141",
   "title_ar": "نزيف الجهاز الهضمي العلوي",
   "title_en": "NICE CG141 — Acute Upper GI Bleeding",
   "org": "NICE",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "المنظار، PPI، terlipressin، الصفائح",
   "url": "https://www.nice.org.uk/guidance/CG141/chapter/recommendations",
   "covers_en": "Endoscopy, PPI, terlipressin, platelets"
  ,sum_en:'Upper GI bleeding: endoscopy timing, PPI, terlipressin and platelets.',org_short:'NICE'},
  {
   "id": "acg_ugib",
   "title_ar": "دليل ACG للنزيف الهضمي العلوي",
   "title_en": "ACG Clinical Guideline: Upper GI and Ulcer Bleeding 2021",
   "org": "American College of Gastroenterology",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "نقل الدم، جرعة PPI، erythromycin",
   "url": "https://med.emory.edu/departments/medicine/_documents/obineme-acg-clinical-guideline--ugib.pdf",
   "covers_en": "Transfusion, PPI dose, erythromycin"
  ,sum_en:'Upper GI and ulcer bleeding: transfusion threshold, PPI dose, erythromycin.',org_short:'ACG'},
  {
   "id": "nice_ng217",
   "title_ar": "دليل الصرع والحالة الصرعية",
   "title_en": "NICE NG217 — Epilepsies in children, young people and adults",
   "org": "NICE",
   "country": "INT",
   "year": 2022,
   "tier": "international",
   "covers_ar": "تعريف 5 دقايق، بنزوديازيبين، خط تاني، خط تالت",
   "url": "https://www.nice.org.uk/guidance/NG217/chapter/7-treating-status-epilepticus-repeated-or-cluster-seizures-and-prolonged-seizures",
   "covers_en": "5-minute definition, benzodiazepines, second line, third line"
  ,sum_en:'Epilepsy: the 5-minute definition, benzodiazepines, then second and third line.',org_short:'NICE'},
  {
   "id": "ncs_se",
   "title_ar": "دليل الحالة الصرعية",
   "title_en": "NCS Guidelines for Evaluation and Management of Status Epilepticus",
   "org": "Neurocritical Care Society",
   "country": "INT",
   "year": 2012,
   "tier": "international",
   "covers_ar": "جدول جرعات كل مضادات الحالة الصرعية",
   "url": "https://www.neurocriticalcare.org/Portals/0/Docs/Resources/SE_Guidelines_NCS_0412.pdf",
   "covers_en": "Dose table for all status epilepticus drugs"
  ,sum_en:'A dose table for every drug used in status epilepticus.',org_short:'NCS'},
  {
   "id": "padis_2018",
   "title_ar": "دليل التسكين والتهدئة والهذيان",
   "title_en": "PADIS 2018",
   "org": "Society of Critical Care Medicine",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "light sedation، اختيار الأدوية، delirium",
   "url": "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-for-the-prevention-and-management-of-pa",
   "covers_en": "Light sedation, drug choice, delirium"
  ,sum_en:'Light sedation, which drug to pick, and how to handle delirium.',org_short:'SCCM'},
  {
   "id": "ats_accp_liberation",
   "title_ar": "الفصل عن المنفس",
   "title_en": "ATS/ACCP Liberation From Mechanical Ventilation 2017",
   "org": "ATS/ACCP",
   "country": "INT",
   "year": 2017,
   "tier": "international",
   "covers_ar": "SBT بالضغط الداعم، cuff leak، NIV وقائية",
   "url": "https://journal.chestnet.org/article/S0012-3692(16)62325-5/fulltext",
   "covers_en": "Pressure-support SBT, cuff leak, preventive NIV"
  ,sum_en:'Weaning: pressure-support SBT, cuff leak test and preventive NIV.',org_short:'ATS/ACCP'},
  {
   "id": "ash_vte",
   "title_ar": "الوقاية من الجلطات الوريدية",
   "title_en": "ASH 2018 VTE Prophylaxis",
   "org": "American Society of Hematology",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "LMWH مقابل UFH، الميكانيكي، ممنوع DOAC",
   "url": "https://ashpublications.org/bloodadvances/article/2/22/3198/16115/American-Society-of-Hematology-2018-guidelines-for",
   "covers_en": "LMWH versus UFH, mechanical, DOAC contraindicated"
  ,sum_en:'VTE prophylaxis: LMWH versus UFH, mechanical, and why DOACs are not used.',org_short:'ASH'},
  {
   "id": "shea_vap",
   "title_ar": "الوقاية من VAP وVAE",
   "title_en": "SHEA/IDSA/APIC 2022 Update",
   "org": "SHEA/IDSA/APIC",
   "country": "INT",
   "year": 2022,
   "tier": "international",
   "covers_ar": "حزمة VAP الأساسية والإضافية",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10903147/",
   "covers_en": "Core and supplemental VAP bundle"
  ,sum_en:'The core VAP bundle and the supplemental measures added to it.',org_short:'SHEA/IDSA/APIC'},
  {
   "id": "erc_post_arrest",
   "title_ar": "الرعاية بعد الإنعاش",
   "title_en": "ERC-ESICM 2021 Post-resuscitation Care",
   "org": "ERC/ESICM",
   "country": "INT",
   "year": 2021,
   "tier": "international",
   "covers_ar": "أكسجين، CO2، ضغط، TTM، prognostication",
   "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7993077/",
   "covers_en": "Oxygen, CO2, pressure, TTM, prognostication"
  ,sum_en:'After ROSC: oxygen and CO2 targets, blood pressure, TTM and prognostication.',org_short:'ERC/ESICM'},
  {
   "id": "das_2015",
   "title_ar": "المجرى الهوائي الصعب",
   "title_en": "DAS 2015 Guidelines",
   "org": "Difficult Airway Society",
   "country": "INT",
   "year": 2015,
   "tier": "international",
   "covers_ar": "خطة A/B/C/D",
   "url": "https://database.das.uk.com/files/das2015intubation_guidelines.pdf",
   "covers_en": "Plan A/B/C/D"
  ,sum_en:'The airway plan A to D for a predicted difficult airway.',org_short:'DAS'},
  {
   "id": "bja_icu_intubation",
   "title_ar": "التنبيب في المريض الحرج",
   "title_en": "Guidelines for the management of tracheal intubation in critically ill adults",
   "org": "DAS/ICS/FICM/RCoA (BJA)",
   "country": "INT",
   "year": 2018,
   "tier": "international",
   "covers_ar": "preoxygenation، فيديو لارينجوسكوب، عدد المحاولات",
   "url": "https://www.bjanaesthesia.org/article/S0007-0912(17)54060-X/fulltext",
   "covers_en": "Preoxygenation, videolaryngoscope, number of attempts"
  ,sum_en:'Intubating the critically ill: preoxygenation, videolaryngoscope, how many attempts.',org_short:'DAS/ICS'},
  {
   "id": "enls_airway",
   "title_ar": "بروتوكول المجرى الهوائي والتهوية (ENLS)",
   "title_en": "NCS ENLS 6.0 — Airway, Breathing and Mechanical Ventilation",
   "org": "Neurocritical Care Society",
   "country": "INT",
   "year": 2024,
   "tier": "international",
   "covers_ar": "جرعات RSI، RASS، PaCO2، cuff pressure",
   "url": "https://www.neurocriticalcare.org/Portals/0/ENLS%205.0/ENLS%206.0/Protocol%20V6_0_Airway%20Breathing%20and%20Mechanical%20Ventilation.pdf",
   "covers_en": "RSI doses, RASS, PaCO2, cuff pressure"
  ,sum_en:'Neuro airway and breathing: RSI doses, RASS, PaCO2 targets and cuff pressure.',org_short:'NCS'}
 ],
 "needs_confirmation": [
  {
   "protocol_id": "sedation_analgesia",
   "item_ar": "جرعات infusions للـ propofol وdexmedetomidine وmidazolam",
   "reason_ar": "PADIS بتحدد الاختيار والهدف (RASS 0 إلى −2) مش الجرعات؛ الجرعات الرقمية لازم تتأكد من الـ SmPC أو فصل الجهاز العصبي في الفورمولاري المصري قبل ما تتحول لأرقام في التطبيق.",
   "item_en": "Infusion doses of propofol, dexmedetomidine and midazolam",
   "reason_en": "PADIS defines the choice and target (RASS 0 to -2), not the doses; the numerical doses must be confirmed from the SmPC or the nervous-system chapter of the Egyptian formulary before they become numbers in the app."
  },
  {
   "protocol_id": "vte_prophylaxis",
   "item_ar": "جرعة enoxaparin الوقائية وUFH",
   "reason_ar": "ASH 2018 بتحدد الاختيار (LMWH أفضل من UFH) مش الجرعة الرقمية؛ محتاجة تأكيد من الفورمولاري المصري.",
   "item_en": "Prophylactic enoxaparin and UFH dose",
   "reason_en": "ASH 2018 defines the choice (LMWH better than UFH), not the numerical dose; it needs confirmation from the Egyptian formulary."
  },
  {
   "protocol_id": "upper_gi_bleed",
   "item_ar": "جرعة terlipressin",
   "reason_ar": "NICE CG141 بتوصي بالبدء والتوقف بعد 5 أيام لكن مش بتحدد الجرعة؛ محتاجة SmPC/بروتوكول الوحدة.",
   "item_en": "Terlipressin dose",
   "reason_en": "NICE CG141 recommends starting it and stopping after 5 days but does not specify the dose; it needs the SmPC or the unit protocol."
  },
  {
   "protocol_id": "sepsis_septic_shock",
   "item_ar": "جرعة بدء norepinephrine",
   "reason_ar": "المراجع بتحدد الهدف (MAP ≥65) ونقطة إضافة vasopressin (0.25–0.5 µg/kg/min) لكن مش جرعة بدء رقمية موحدة؛ تُترك لبروتوكول الوحدة.",
   "item_en": "Norepinephrine starting dose",
   "reason_en": "The references define the target (MAP >=65) and the point for adding vasopressin (0.25-0.5 ug/kg/min) but not a single numerical starting dose; this is left to the unit protocol."
  },
  {
   "protocol_id": "ards_ventilation",
   "item_ar": "جرعة الـ neuromuscular blocker",
   "reason_ar": "التوصية (boluses متقطعة أفضل من infusion) متوفرة، لكن الجرعة الرقمية مش في الوثيقة المستخدمة.",
   "item_en": "Neuromuscular blocker dose",
   "reason_en": "The recommendation (intermittent boluses better than an infusion) is available, but the numerical dose is not in the document used."
  },
  {
   "protocol_id": "dka_adult",
   "item_ar": "نسخة الأطفال من DKA",
   "reason_ar": "دليل EHC المصري للـ DKA نطاقه أطفال؛ بروتوكول البالغين هنا مبني على JBDS. لو التطبيق هيستخدم في عناية أطفال محتاج نسخة منفصلة من دليل EHC.",
   "item_en": "Paediatric version of DKA",
   "reason_en": "The Egyptian EHC DKA guideline is paediatric in scope; the adult protocol here is built on JBDS. If the app is used in paediatric intensive care it needs a separate version of the EHC guideline."
  }
 ],
 "left_out": [
  {
   "item_ar": "أنظمة المضادات الحيوية التفصيلية لكل عدوى",
   "reason_ar": "بتتبني في تاب المضادات الحيوية (مهمة تانية) ومصدرها فورمولاري EDA — مكررهاش هنا عشان مفيش تعارض.",
   "item_en": "Detailed antibiotic regimens for each infection",
   "reason_en": "They are built in the Antibiotics tab (a separate task) sourced from the EDA formulary - not repeated here so there is no conflict."
  },
  {
   "item_ar": "anticoagulation للـ CRRT",
   "reason_ar": "مفيش وثيقة مصدر اتفحصت بتحدد البروتوكول الرقمي؛ محتاج مرجع مخصص قبل النشر.",
   "item_en": "Anticoagulation for CRRT",
   "reason_en": "No source document was reviewed that defines the numerical protocol; it needs a dedicated reference before publication."
  },
  {
   "item_ar": "بروتوكول النزيف الجماعي بالأرقام (نقل مكونات 1:1:1 إلخ)",
   "reason_ar": "دليل EHC للنزيف الجماعي موجود ومتاح، لكن أرقامه محتاجة استخراج ومراجعة منفصلة.",
   "item_en": "Massive bleeding protocol with numbers (1:1:1 component transfusion etc.)",
   "reason_en": "The EHC massive bleeding guideline exists and is available, but its numbers need separate extraction and review."
  }
 ],
 "topics": [
 {
  "id": "aki",
  "org": "KDIGO",
  "org_full": "Kidney Disease: Improving Global Outcomes",
  "topic_en": "AKI — definition, staging, first response",
  "topic_ar": "القصور الكلوي الحاد",
  "src_title": "KDIGO Clinical Practice Guideline for Acute Kidney Injury",
  "src_ver": "2012",
  "src_date": "2012",
  "url": "https://kdigo.org/guidelines/acute-kidney-injury/",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "The definition rests on two things: a rising creatinine or a falling urine output. Not a single lab value, not an absolute number.",
   "Stage is set by the worse of the two criteria (creatinine or urine), and the worse one drives the decision.",
   "First move is always the same: stop the likely cause (drugs, contrast, obstruction, hypotension) and fix volume and pressure.",
   "Kidney replacement is decided on refractory complications (potassium, fluid overload, acidosis, uraemia), not on a creatinine number alone.",
   "After recovery, keep following kidney function: AKI leaves a higher risk of CKD behind."
  ],
  "numbers": [
   {
    "k": "Stage 1",
    "v": "creatinine +0.3 mg/dL in 48 h, or ×1.5–1.9 within 7 days"
   },
   {
    "k": "Stage 2",
    "v": "×2.0–2.9 from baseline"
   },
   {
    "k": "Stage 3",
    "v": "×3.0, or 4.0 mg/dL, or starting kidney replacement"
   },
   {
    "k": "Urine",
    "v": "under 0.5 mL/kg/h for 6 hours"
   }
  ],
  "judge": "Where we start kidney replacement in our unit (for example potassium above 6.5 with ECG changes, or fluid overload that cannot be carried) is a local clinical decision and needs the consultant — it is not in the guideline.",
  "links": [
   "aki_crrt"
  ]
 },
 {
  "id": "crrt",
  "org": "KDIGO",
  "org_full": "Kidney Disease: Improving Global Outcomes",
  "topic_en": "CRRT — modality, dose, anticoagulation",
  "topic_ar": "الاستبدال الكلوي المستمر",
  "src_title": "KDIGO Clinical Practice Guideline for Acute Kidney Injury — Renal Replacement Therapy",
  "src_ver": "2012 (RRT chapter)",
  "src_date": "2012",
  "url": "https://kdigo.org/guidelines/acute-kidney-injury/",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Modality follows haemodynamics: a stable patient can take intermittent therapy, an unstable one needs continuous therapy.",
   "Dose is set on the volume actually delivered, not the prescribed one, because of downtime.",
   "Anticoagulation: citrate is first line when there is no liver contraindication, with ionised calcium monitoring.",
   "Stop when kidney function returns or urine output is enough, and review the drugs that dialysis removes."
  ],
  "numbers": [
   {
    "k": "Delivered dose",
    "v": "20–25 mL/kg/h"
   },
   {
    "k": "Starting RRT",
    "v": "on complications, not on a creatinine number"
   }
  ],
  "judge": "The citrate protocol and its ionised calcium target, the calcium limits and the daily stop decision in our unit are local, and belong in the patient plan rather than here.",
  "links": [
   "aki_crrt"
  ]
 },
 {
  "id": "dka",
  "org": "ADA",
  "org_full": "American Diabetes Association",
  "topic_en": "DKA / HHS",
  "topic_ar": "الحُماض الكيتوني وفرط الأسمولية",
  "src_title": "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (Diabetes Care 47(8):1257)",
  "src_ver": "2024",
  "src_date": "2024",
  "url": "https://diabetesjournals.org/care/article/47/8/1257/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "DKA is a triad: high glucose, ketones, and acidosis with a raised anion gap. It can also present at near-normal glucose on an SGLT2 inhibitor.",
   "HHS: very high glucose and high osmolality with minimal ketosis and an altered conscious level.",
   "Fluids come before insulin. Potassium is corrected before starting insulin if it is low.",
   "Continuous IV insulin; add dextrose as glucose falls; keep insulin running until the ketones close, not until the glucose looks acceptable.",
   "Bicarbonate is not routine, and the precipitant (infection, non-adherence, drugs) has to be found."
  ],
  "numbers": [
   {
    "k": "DKA",
    "v": "glucose ≥200 mg/dL (or known diabetes) · ketones ≥3.0 mmol/L or urine 2+ · pH <7.3 and/or HCO3 <18"
   },
   {
    "k": "HHS",
    "v": "glucose ≥600 mg/dL · effective osmolality >300 mOsm/kg (or total >320)"
   },
   {
    "k": "Insulin",
    "v": "0.1 units/kg/h IV"
   },
   {
    "k": "Potassium",
    "v": "<3.5 → hold insulin until corrected · <5.0 → replace, target 4–5 mmol/L"
   }
  ],
  "judge": "Cerebral oedema monitoring in younger patients, and our dextrose starting dose, are local protocol.",
  "links": [
   "dka_adult"
  ]
 },
 {
  "id": "acs",
  "org": "ACC/AHA",
  "org_full": "American College of Cardiology / American Heart Association",
  "topic_en": "ACS — STEMI and NSTE-ACS",
  "topic_ar": "المتلازمة التاجية الحادة",
  "src_title": "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes",
  "src_ver": "2025",
  "src_date": "2025-02-27",
  "url": "https://www.acc.org/guidelines/guidelines/2025/02/27/17/21/acute-coronary-syndromes-2025",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Every ACS: aspirin loading plus a P2Y12 inhibitor plus a parenteral anticoagulant, without delay.",
   "STEMI: immediate reperfusion. Primary PCI is best; fibrinolysis is the alternative when PCI is not available in time.",
   "NSTE-ACS: risk score first (GRACE), and an early invasive strategy for the high-risk group.",
   "After stenting: dual antiplatelet therapy for a defined period, anticoagulation as indicated, and high-intensity statin.",
   "NSAIDs are not indicated, and oxygen is for low saturation only."
  ],
  "numbers": [
   {
    "k": "Aspirin",
    "v": "162–325 mg chewed loading, then 75–100 mg daily"
   },
   {
    "k": "First medical contact to device",
    "v": "≤90 minutes (≤120 for transfer patients)"
   },
   {
    "k": "Fibrinolysis",
    "v": "only when primary PCI is not possible within 120 minutes of first medical contact — then transfer to a PCI centre"
   }
  ],
  "judge": "Catheter-lab timing and availability in our hospital decide the reperfusion strategy, not the guideline alone.",
  "links": []
 },
 {
  "id": "af",
  "org": "ACC/AHA",
  "org_full": "American College of Cardiology / American Heart Association",
  "topic_en": "AF — rate, rhythm, anticoagulation",
  "topic_ar": "الرجفان الأذيني",
  "src_title": "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation",
  "src_ver": "2023",
  "src_date": "2023-11-30",
  "url": "https://www.acc.org/guidelines/guidelines/2023/11/30/12/05/atrial-fibrillation-2023-guideline",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Rate control first in most patients; rhythm control in selected ones (symptoms, younger age, heart failure).",
   "Anticoagulation follows the risk score (CHA2DS2-VASc), not the pattern of AF or the presence of symptoms.",
   "A DOAC is preferred over warfarin, except with a mechanical valve or moderate-to-severe mitral stenosis.",
   "AF with haemodynamic instability means immediate cardioversion.",
   "Look for and treat the precipitant: infection, electrolytes, thyroid, alcohol."
  ],
  "numbers": [
   {
    "k": "CHA2DS2-VASc",
    "v": "≥2 men / ≥3 women (≥2%/year) → anticoagulate · 1 men / 2 women → reasonable, discuss"
   },
   {
    "k": "Rate target",
    "v": "resting <100 to 110/min"
   },
   {
    "k": "Cardioversion",
    "v": "immediate when unstable"
   }
  ],
  "judge": "The bleeding-risk tool we use, and the rhythm decision itself, are local and sit with the cardiology consultant.",
  "links": []
 },
 {
  "id": "sepsis",
  "org": "SSC",
  "org_full": "Surviving Sepsis Campaign (SCCM/ESICM)",
  "topic_en": "Sepsis and septic shock — first hours",
  "topic_ar": "الإنتان والصدمة الإنتانية",
  "src_title": "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026 (Intensive Care Med 52:863–936)",
  "src_ver": "2026",
  "src_date": "2026-03-23",
  "url": "https://survivingsepsis.org/survivingsepsiscampaign/guidelines-and-resources/surviving-sepsis-campaign-adult-guidelines",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Sepsis is infection with organ dysfunction; septic shock is the subset with circulatory dysfunction and a higher risk of death. The panel asks for a plain label on the chart: definite, probable, possible or unlikely sepsis.",
   "Treatment is an emergency and starts before the diagnosis is certain. Antimicrobials go immediately, ideally within the first hour, in septic shock and in probable or definite sepsis; possible sepsis without shock gets a time-limited rapid work-up, and antimicrobials within 3 hours of first suspicion if concern for infection persists.",
   "Blood cultures before antibiotics when that does not delay them. Lactate is measured as a marker of hypoperfusion, and capillary refill can be used alongside it.",
   "Fluids: at least 30 mL/kg of crystalloid in the first 3 hours for hypoperfusion or shock, a balanced solution rather than saline, then reassess instead of pouring more.",
   "Noradrenaline first, and it can be started peripherally while central access is being arranged. MAP target 65 mmHg, and 60–65 in patients 65 or older. Hydrocortisone when shock persists on vasopressors."
  ],
  "numbers": [
   {
    "k": "MAP target",
    "v": "65 mmHg (60–65 if 65 years or older)"
   },
   {
    "k": "Fluids",
    "v": "at least 30 mL/kg crystalloid in the first 3 hours"
   },
   {
    "k": "Antibiotics",
    "v": "immediately, ideally within 1 hour of recognition"
   },
   {
    "k": "Possible sepsis, no shock",
    "v": "rapid work-up, then antimicrobials within 3 hours of first suspicion if concern persists"
   },
   {
    "k": "Lactate",
    "v": ">2 mmol/L with a vasopressor requirement defines septic shock (Sepsis-3)"
   },
   {
    "k": "Hydrocortisone",
    "v": "200 mg/day IV when shock persists on vasopressors"
   }
  ],
  "judge": "The empirical antibiotic choice is entirely local and antibiogram-driven — see the Antibiotics tab and the Egyptian policy. How much fluid a heart-failure or dialysis patient takes, and when to stop, is a bedside decision.",
  "links": [
   "sepsis_septic_shock"
  ]
 },
 {
  "id": "hapvap",
  "org": "IDSA/ATS",
  "org_full": "Infectious Diseases Society of America / American Thoracic Society",
  "topic_en": "HAP / VAP",
  "topic_ar": "الالتهاب الرئوي المكتسب من المستشفى والمنفسة",
  "src_title": "Management of Adults With Hospital-acquired and Ventilator-associated Pneumonia: 2016 Clinical Practice Guidelines",
  "src_ver": "2016",
  "src_date": "2016",
  "url": "https://www.idsociety.org/practice-guideline/hap_vap/",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Diagnosis is clinical plus imaging, with a respiratory culture before antibiotics without delaying them.",
   "Empirical cover follows the resistance risk (prior IV antibiotics, long stay, shock).",
   "Cover MRSA when risk factors are present, and double the anti-pseudomonal cover in high-risk patients.",
   "Seven days is enough for most patients who respond, then shorten on the clinical course.",
   "Prevention matters more: head up, less sedation, weaning protocols."
  ],
  "numbers": [
   {
    "k": "Duration",
    "v": "7 days"
   },
   {
    "k": "Resistance risk",
    "v": "IV antibiotics in the last 90 days · stay ≥5 days · shock · ARDS"
   }
  ],
  "judge": "Our empirical drug list comes from the local antibiogram, not from the guideline.",
  "links": [
   "vap_prevention"
  ]
 },
 {
  "id": "vte",
  "org": "ASH",
  "org_full": "American Society of Hematology",
  "topic_en": "VTE — DVT and PE treatment",
  "topic_ar": "علاج الجلطات الوريدية",
  "src_title": "American Society of Hematology 2020 Guidelines for Management of Venous Thromboembolism: Treatment of DVT and PE",
  "src_ver": "2020",
  "src_date": "2020",
  "url": "https://www.hematology.org/resources/clinical-practice-guidelines/venous-thromboembolism-guidelines/treatment",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Treat with a DOAC first (apixaban or rivaroxaban) or LMWH; warfarin is an alternative.",
   "At least 3 months, then extend according to the cause: transient, persistent, or unprovoked.",
   "PE with haemodynamic instability means thrombolysis, and the speed of the decision matters more than the detail.",
   "Cancer-associated thrombosis: DOAC or LMWH depending on bleeding risk and interactions.",
   "Severe renal impairment needs dose adjustment — see the drug data and calculators."
  ],
  "numbers": [
   {
    "k": "Minimum",
    "v": "3 months"
   },
   {
    "k": "Extended, lower dose",
    "v": "rivaroxaban 10 mg daily, or apixaban 2.5 mg twice daily"
   },
   {
    "k": "Secondary prevention",
    "v": "indefinite for unprovoked or cancer-associated VTE, with regular review"
   }
  ],
  "judge": "Dose adjustment in renal impairment and the re-assessment timing in our unit are local.",
  "links": [
   "vte_prophylaxis"
  ]
 },
 {
  "id": "ugib",
  "org": "ACG",
  "org_full": "American College of Gastroenterology",
  "topic_en": "Upper GI and ulcer bleeding",
  "topic_ar": "نزيف الجهاز الهضمي العلوي",
  "src_title": "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding (Am J Gastroenterol 116(5):899)",
  "src_ver": "2021",
  "src_date": "2021-05",
  "url": "https://journals.lww.com/ajg/fulltext/10.14309/ajg.0000000000001245~acg-clinical-guideline-upper-gastrointestinal-and-ulcer",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Resuscitate first, and transfuse restrictively — not for a low haemoglobin alone.",
   "IV proton-pump inhibitor before endoscopy, and endoscopy within 24 hours of arrival.",
   "Endoscopic therapy for the bleeding source, then IV PPI in the high-risk group.",
   "Antithrombotics: pause and restart according to thrombotic and bleeding risk.",
   "Platelets are not given routinely in non-refractory bleeding."
  ],
  "numbers": [
   {
    "k": "Transfusion",
    "v": "target Hb 7 g/dL (8 in existing cardiovascular disease)"
   },
   {
    "k": "Endoscopy",
    "v": "within 24 hours"
   },
   {
    "k": "PPI",
    "v": "bolus then continuous infusion for 72 hours in high-risk bleeding"
   }
  ],
  "judge": "Overnight endoscopy availability and our transfusion policy are local.",
  "links": [
   "upper_gi_bleed"
  ]
 },
 {
  "id": "he",
  "org": "ACG",
  "org_full": "American College of Gastroenterology",
  "topic_en": "Hepatic encephalopathy",
  "topic_ar": "الاعتلال الدماغي الكبدي",
  "src_title": "ACG Clinical Guideline: Hepatic Encephalopathy (Am J Gastroenterol 121(3):588)",
  "src_ver": "2026",
  "src_date": "2026-03",
  "url": "https://journals.lww.com/ajg/fulltext/10.14309/ajg.0000000000003899~acg-clinical-guideline-hepatic-encephalopathy",
  "verified": "2026-12-26",
  "numflag": false,
  "points": [
   "Find and treat the precipitant: infection, bleeding, electrolytes, sedatives, constipation.",
   "Lactulose is first line, with the dose titrated to stool frequency.",
   "Rifaximin is added for secondary prophylaxis, not as a replacement for lactulose.",
   "Benzodiazepines are avoided, and protein restriction is not required — the patient needs feeding.",
   "Ammonia is not needed to grade severity or to follow the response."
  ],
  "numbers": [
   {
    "k": "Lactulose",
    "v": "start, then titrate to 2–3 bowel motions a day"
   },
   {
    "k": "Rifaximin",
    "v": "550 mg twice daily (secondary prophylaxis)"
   }
  ],
  "judge": "Our practice on ammonia testing and the feeding policy in this unit are local.",
  "links": []
 }
]
};
