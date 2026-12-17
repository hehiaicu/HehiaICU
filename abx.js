/* ===== ICU Handover, Antibiotics reference (drop-in module) =====
   Exposes window.ABXTab = { mount(rootEl, {initial:'empiric'|'targeted'|'renal'}) }
   Injects its own scoped CSS (.abx-*) using the app tokens. No dependencies. */
(function(){
const SRC={
 ss21:'Surviving Sepsis Campaign 2021',
 hv16:'IDSA/ATS HAP & VAP 2016',
 cap19:'ATS/IDSA CAP 2019',
 uti10:'IDSA cUTI/APN 2010',
 iai17:'IDSA/SIS Intra-abdominal 2017',
 men04:'IDSA Bacterial meningitis 2004 (+2017 update)',
 ssti14:'IDSA Skin & soft tissue 2014',
 cdi17:'IDSA/SHEA C. difficile 2017 (+2021 update)',
 crbsi09:'IDSA Catheter-related BSI 2009',
 fn10:'IDSA Febrile neutropenia 2010',
 amr23:'IDSA AMR guidance 2023 (ESBL, CRE, CRAB, CRPA)'
};

const EMPIRIC=[
{id:'sepsis',t:'Sepsis / septic shock, source unknown',chips:['MRSA if risk','Pseudomonas if risk'],
 first:[{d:'Piperacillin–tazobactam',s:'4.5 g IV q6h, extended 4-h infusion'},
        {d:'Vancomycin',s:'15–20 mg/kg IV q8–12h, AUC 400–600 (25–30 mg/kg load if shock)'}],
 alt:[{d:'Meropenem',s:'1–2 g IV q8h, extended infusion, + vancomycin'},
      {d:'Cefepime',s:'2 g IV q8h + metronidazole 500 mg IV q8h + vancomycin'}],
 dur:'7 days for most sources; de-escalate at 48–72 h on culture. Source control matters more than the drug.',
 src:'ss21',
 notes:['Antibiotics within 1 h of recognition; do not delay for cultures in shock.',
        'Add MRSA cover if: invasive device, prior MRSA, recent admission, dialysis, IV drug use.',
        'Add double anti-pseudomonal cover only if MDR risk + shock, stop the second agent once susceptibilities are back.']},

{id:'vap',t:'VAP / HAP',chips:['MRSA if risk','Pseudomonas if risk'],
 first:[{d:'Low MDR risk (<5 d, no prior IV antibiotics)',s:'Ceftriaxone 2 g IV q24h, or ampicillin–sulbactam 3 g q6h, or levofloxacin 750 mg q24h'},
        {d:'High MDR risk (≥5 d, prior IV antibiotics, shock, ARDS, RRT)',s:'Piperacillin–tazobactam 4.5 g q6h OR cefepime 2 g q8h OR meropenem 1 g q8h OR ceftazidime 2 g q8h'}],
 alt:[{d:'Add for MRSA',s:'Vancomycin 15–20 mg/kg q8–12h, or linezolid 600 mg IV q12h'},
      {d:'Add if high resistance',s:'Amikacin 15–20 mg/kg q24h or colistimethate 9 MU load then 4.5 MU q12h'}],
 dur:'7 days. De-escalate to a single agent once the culture is back.',
 src:'hv16',
 notes:['Never daptomycin, it is inactivated by lung surfactant.',
        'Never aminoglycoside monotherapy for pneumonia.',
        'Coverage should follow the ICU antibiogram, not this list.']},

{id:'cap',t:'Severe community-acquired pneumonia (ICU)',chips:['MRSA if risk','Pseudomonas if risk'],
 first:[{d:'Ceftriaxone',s:'2 g IV q24h + azithromycin 500 mg IV/PO q24h'},
        {d:'or Levofloxacin',s:'750 mg IV q24h (monotherapy)'}],
 alt:[{d:'Pseudomonas risk',s:'Piperacillin–tazobactam 4.5 g q6h OR cefepime 2 g q8h OR meropenem 1 g q8h + azithromycin or levofloxacin'},
      {d:'MRSA risk (post-influenza, cavitation, shock)',s:'Add vancomycin or linezolid 600 mg q12h'}],
 dur:'5–7 days once clinically stable; 7 days for MRSA or Pseudomonas.',
 src:'cap19',
 notes:['MRSA risk = prior MRSA, recent influenza, cavitary disease, end-stage renal disease.',
        'Do not add anaerobic cover routinely, only for abscess or empyema.']},

{id:'aspiration',t:'Aspiration pneumonia',chips:[],
 first:[{d:'Ceftriaxone',s:'2 g IV q24h'},{d:'or Ampicillin–sulbactam',s:'3 g IV q6h'}],
 alt:[{d:'Penicillin allergy',s:'Levofloxacin 750 mg q24h or clindamycin 600 mg q8h'}],
 dur:'5–7 days.',
 src:'cap19',
 notes:['Routine anaerobic coverage is not needed for aspiration pneumonitis or simple aspiration pneumonia.',
        'Add metronidazole 500 mg q8h only for lung abscess, empyema or necrotizing pneumonia.']},

{id:'uti',t:'UTI / urosepsis (incl. catheter-associated)',chips:['ESBL risk'],
 first:[{d:'Ceftriaxone',s:'1–2 g IV q24h, only if local E. coli resistance is under ~20 %'},
        {d:'Piperacillin–tazobactam',s:'4.5 g IV q6h when ESBL risk or the patient is septic'}],
 alt:[{d:'ESBL risk / septic shock',s:'Meropenem 1 g q8h (or ertapenem 1 g q24h if no Pseudomonas concern)'},
      {d:'Beta-lactam allergy',s:'Amikacin 15–20 mg/kg q24h (not monotherapy in shock)'}],
 dur:'7 days for complicated UTI; 5 days if there is a prompt response.',
 src:'uti10',
 notes:['ESBL risk = prior ESBL isolate, recent cephalosporin, catheter, recurrent UTI, recent admission.',
        'Change or remove the catheter, and drain any obstruction, antibiotics alone will fail.',
        'Do not treat asymptomatic bacteriuria except in pregnancy or before a urological procedure.']},

{id:'iai',t:'Intra-abdominal infection',chips:['MRSA if risk','Fungal if risk'],
 first:[{d:'Community-acquired',s:'Ceftriaxone 2 g q24h + metronidazole 500 mg q8h, or ertapenem 1 g q24h, or piperacillin–tazobactam 4.5 g q6h'}],
 alt:[{d:'Healthcare-associated / high risk',s:'Piperacillin–tazobactam 4.5 g q6h OR meropenem 1 g q8h; add vancomycin if MRSA risk'},
      {d:'Add antifungal if',s:'Upper GI perforation, recurrent leak, candida on Gram stain, echinocandin first line'}],
 dur:'4 days after adequate source control (longer only if control is incomplete).',
 src:'iai17',
 notes:['Source control is the treatment; antibiotics do not fix an undrained collection.',
        'Do not use aminoglycosides for intra-abdominal infection.']},

{id:'meningitis',t:'Bacterial meningitis, adult, community-acquired',chips:['Listeria if >50 y'],
 first:[{d:'Ceftriaxone',s:'2 g IV q12h (or cefotaxime 2 g q6h)'},
        {d:'+ Vancomycin',s:'15–20 mg/kg q8–12h, target trough 15–20'},
        {d:'+ Dexamethasone',s:'0.15 mg/kg q6h, before or with the first antibiotic dose'}],
 alt:[{d:'Add ampicillin',s:'2 g IV q4h if age >50, immunocompromised or alcohol use (Listeria)'},
      {d:'Post-neurosurgical / shunt',s:'Vancomycin + cefepime 2 g q8h (or meropenem 2 g q8h)'}],
 dur:'Pneumococcus 7 d · meningococcus 7–10 d · Listeria 21 d · Gram-negative 14–21 d.',
 src:'men04',
 notes:['Do not delay antibiotics for a CT or an LP when there are focal signs or reduced consciousness, take blood cultures and start.',
        'Dexamethasone only before or with the first dose, and continue if pneumococcus.']},

{id:'ssti',t:'Skin & soft tissue, cellulitis / necrotizing',chips:['MRSA if risk'],
 first:[{d:'Non-purulent cellulitis',s:'Cefazolin 2 g IV q8h (or ceftriaxone 2 g q24h); add vancomycin if MRSA risk'}],
 alt:[{d:'Purulent / abscess + systemic signs',s:'Vancomycin 15–20 mg/kg q8–12h, or linezolid 600 mg q12h, or daptomycin 6–8 mg/kg q24h, plus drainage'},
      {d:'Necrotizing fasciitis',s:'Piperacillin–tazobactam 4.5 g q6h + vancomycin + clindamycin 900 mg q8h, straight to theatre'}],
 dur:'5–7 days after drainage; longer for necrotizing infection.',
 src:'ssti14',
 notes:['Clindamycin is added for the anti-toxin effect in necrotizing infection and streptococcal toxic shock.',
        'Mark the edge of erythema and re-check at 24 h, rapid spread means necrotizing infection until proven otherwise.']},

{id:'cdiff',t:'Clostridioides difficile colitis',chips:[],
 first:[{d:'Initial episode',s:'Fidaxomicin 200 mg PO q12h × 10 d, or vancomycin 125 mg PO q6h × 10 d'}],
 alt:[{d:'Fulminant (shock, ileus, megacolon)',s:'Vancomycin 500 mg PO/NG q6h + metronidazole 500 mg IV q8h; consider rectal vancomycin'},
      {d:'Metronidazole',s:'500 mg PO q8h × 10 d, only if neither of the above is available'}],
 dur:'10 days; first recurrence: repeat the same or taper/pulse vancomycin.',
 src:'cdi17',
 notes:['Stop unnecessary antibiotics, isolate, and never give anti-peristaltic drugs.',
        'Do not test or treat formed stool.']},

{id:'crbsi',t:'Catheter-related bloodstream infection',chips:['MRSA if risk'],
 first:[{d:'Empiric',s:'Vancomycin 15–20 mg/kg q8–12h + cefepime 2 g q8h (or piperacillin–tazobactam 4.5 g q6h)'}],
 alt:[{d:'If the line cannot come out',s:'Add gentamicin 5 mg/kg q24h or amikacin 15 mg/kg q24h to vancomycin (Gram-negative tunnel infection)'}],
 dur:'7–14 days; 5–7 days for uncomplicated Gram-negative infection with the line removed.',
 src:'crbsi09',
 notes:['Remove the catheter for S. aureus, Pseudomonas, Candida, or if the patient is unstable.',
        'Keep the line only for coagulase-negative staphylococci or enterococci when removal is impossible.']},

{id:'empyema',t:'Pleural infection / empyema',chips:['MRSA if hospital-acquired'],
 first:[{d:'Community-acquired',s:'Ceftriaxone 2 g q24h + metronidazole 500 mg q8h, or piperacillin–tazobactam 4.5 g q6h'}],
 alt:[{d:'Hospital-acquired / post-operative',s:'Piperacillin–tazobactam 4.5 g q6h or meropenem 1 g q8h; add vancomycin if MRSA risk'}],
 dur:'Often 2–4 weeks, until clinical and radiological resolution, longer than pneumonia.',
 src:'hv16',
 notes:['A chest drain is the treatment; antibiotics alone fail on a loculated collection.',
        'Consider intrapleural tPA + DNase when drainage is inadequate (MIST2).']},

{id:'fn',t:'Febrile neutropenia',chips:['MRSA only if indicated'],
 first:[{d:'Monotherapy',s:'Piperacillin–tazobactam 4.5 g q6h, or cefepime 2 g q8h, or meropenem 1 g q8h'}],
 alt:[{d:'Add vancomycin only for',s:'Line infection, skin infection, pneumonia, shock, or known MRSA'},
      {d:'If unstable',s:'Add amikacin 15–20 mg/kg q24h to the beta-lactam'}],
 dur:'Until neutrophil recovery and 48 h afebrile; extend for a documented source.',
 src:'fn10',
 notes:['Start within 60 min. Do not wait for the blood culture in a neutropenic patient who is unwell.']}
];

const TARGETED=[
{id:'mssa',g:'Gram-positive',t:'Staphylococcus aureus, MSSA',
 first:[{d:'Cloxacillin / flucloxacillin',s:'2 g IV q4h'},{d:'or Cefazolin',s:'2 g IV q8h (3 g q8h if >120 kg)'}],
 alt:[{d:'Penicillin allergy (non-severe)',s:'Cefepime 2 g q8h'},
      {d:'Severe allergy',s:'Vancomycin 15–20 mg/kg q8–12h or linezolid 600 mg q12h'}],
 notes:['Never use vancomycin for MSSA, outcomes are worse than an anti-staphylococcal beta-lactam.',
        'Bacteremia: 14 days from the first negative culture; longer if endocarditis or a deep focus.',
        'Find and drain the source, S. aureus bacteremia needs a repeat blood culture and an echo.'],src:'ssti14'},

{id:'mrsa',g:'Gram-positive',t:'MRSA',
 first:[{d:'Vancomycin',s:'15–20 mg/kg IV q8–12h; load 25–30 mg/kg in severe infection; target AUC24 400–600'}],
 alt:[{d:'Linezolid',s:'600 mg IV/PO q12h, preferred for MRSA pneumonia and when vancomycin is failing'},
      {d:'Teicoplanin',s:'6 mg/kg q12h × 3 doses, then 6 mg/kg q24h'},
      {d:'Daptomycin',s:'6–8 mg/kg q24h, not for pneumonia'}],
 notes:['AUC-guided dosing beats trough-only monitoring; nephrotoxicity rises above 600.',
        'Not responding at 72 h on vancomycin: switch to linezolid rather than raising the dose.',
        'Watch platelets on linezolid beyond 10–14 days.'],src:'ssti14'},

{id:'pneu',g:'Gram-positive',t:'Streptococcus pneumoniae',
 first:[{d:'Ceftriaxone',s:'2 g IV q24h (2 g q12h for meningitis)'}],
 alt:[{d:'Penicillin-susceptible',s:'Benzylpenicillin 4 MU IV q4h'},
      {d:'Severe beta-lactam allergy',s:'Levofloxacin 750 mg q24h + vancomycin if meningitis'}],
 notes:['Meningitis dose is double the pneumonia dose, do not under-dose.',
        'Add vancomycin for meningitis until the ceftriaxone MIC is known.'],src:'men04'},

{id:'gas',g:'Gram-positive',t:'Streptococcus pyogenes (group A strep)',
 first:[{d:'Benzylpenicillin',s:'4 MU IV q4h'},{d:'+ Clindamycin',s:'900 mg IV q8h in necrotizing infection or toxic shock'}],
 alt:[{d:'Penicillin allergy',s:'Clindamycin 900 mg q8h alone, or vancomycin'}],
 notes:['Clindamycin is added to switch off toxin production, not for better killing.',
        'Necrotizing fasciitis is a surgical diagnosis, antibiotics do not replace debridement.'],src:'ssti14'},

{id:'efaecalis',g:'Gram-positive',t:'Enterococcus faecalis',
 first:[{d:'Ampicillin',s:'2 g IV q4h (or amoxicillin 500 mg PO q8h for UTI)'}],
 alt:[{d:'Ampicillin-resistant / severe allergy',s:'Vancomycin 15–20 mg/kg q12h, or linezolid 600 mg q12h'}],
 notes:['Ampicillin + ceftriaxone is synergistic for E. faecalis endocarditis.',
        'Enterococcal UTI is often a colonizer, treat only with symptoms.'],src:'amr23'},

{id:'efaecium',g:'Gram-positive',t:'Enterococcus faecium / VRE',
 first:[{d:'Linezolid',s:'600 mg IV/PO q12h'}],
 alt:[{d:'Daptomycin',s:'8–10 mg/kg q24h (10–12 for endocarditis)'},
      {d:'Tigecycline',s:'100 mg load then 50 mg q12h, salvage only'}],
 notes:['Ampicillin does not cover E. faecium, this is a common and dangerous assumption.',
        'Do not use daptomycin for pneumonia.'],src:'amr23'},

{id:'enterobacterales',g:'Gram-negative',t:'E. coli / Klebsiella, non-ESBL',
 first:[{d:'Ceftriaxone',s:'1–2 g IV q24h if susceptible'}],
 alt:[{d:'Severe / shock',s:'Cefepime 2 g q8h, or piperacillin–tazobactam 4.5 g q6h, or meropenem 1 g q8h'},
      {d:'Oral step-down',s:'Ciprofloxacin 500 mg q12h or TMP-SMX if susceptible'}],
 notes:['De-escalate to the narrowest susceptible agent once the culture is back, this is the main stewardship win.',
        'Do not use ceftriaxone empirically if local E. coli resistance is above ~20 %.'],src:'amr23'},

{id:'esbl',g:'Gram-negative',t:'ESBL-producing Enterobacterales',
 first:[{d:'Meropenem',s:'1 g IV q8h, extended infusion (2 g q8h in shock or CNS infection)'}],
 alt:[{d:'Ertapenem',s:'1 g q24h if stable and no Pseudomonas concern'},
      {d:'Non-severe UTI only',s:'Fosfomycin, nitrofurantoin (cystitis only) or TMP-SMX by susceptibility'}],
 notes:['Piperacillin–tazobactam is inferior for ESBL bacteremia even when the lab calls it susceptible (MERINO trial).',
        'Carbapenem-sparing options (ertapenem) only in a stable patient with a clear source.'],src:'amr23'},

{id:'cre',g:'Gram-negative',t:'CRE, carbapenem-resistant Enterobacterales',
 first:[{d:'KPC',s:'Ceftazidime–avibactam 2.5 g IV q8h, 2-h infusion'}],
 alt:[{d:'NDM / OXA-48 (common in Egypt)',s:'Ceftazidime–avibactam + aztreonam 2 g q8h (avibactam protects the aztreonam)'},
      {d:'No novel agent available',s:'Colistimethate 9 MU load then 4.5 MU q12h + meropenem 2 g q8h (high dose, prolonged) ± amikacin'}],
 notes:['Ceftazidime–avibactam does NOT cover NDM, adding aztreonam is what covers it. Check the local enzyme type before choosing.',
        'Colistin is a last resort: nephrotoxicity is common and it is inferior to the novel beta-lactam combinations.',
        'Tigecycline is not for bacteremia or UTI (low serum and urine levels).'],src:'amr23'},

{id:'pseudo',g:'Gram-negative',t:'Pseudomonas aeruginosa',
 first:[{d:'Piperacillin–tazobactam',s:'4.5 g IV q6h, extended 4-h infusion'}],
 alt:[{d:'or Cefepime',s:'2 g IV q8h'},{d:'or Meropenem',s:'1–2 g q8h, prolonged infusion'},
      {d:'MDR, add a second agent',s:'Amikacin 15–20 mg/kg q24h until susceptibilities are back'}],
 notes:['Never treat Pseudomonas with ertapenem, ceftriaxone or tigecycline.',
        'Combination therapy is for empiric MDR cover only; de-escalate to one agent on susceptibilities.',
        'CRPA: ceftazidime–avibactam (KPC-type), ceftolozane–tazobactam, or colistin-based, availability varies.'],src:'amr23'},

{id:'abau',g:'Gram-negative',t:'Acinetobacter baumannii (incl. CRAB)',
 first:[{d:'Carbapenem-susceptible',s:'Meropenem 2 g IV q8h, 3-h infusion'}],
 alt:[{d:'CRAB',s:'Colistimethate 9 MU load then 4.5 MU q12h + high-dose ampicillin–sulbactam 9 g/day (3 g q8h) ± meropenem 2 g q8h'},
      {d:'Salvage',s:'Tigecycline 100 mg load then 50 mg q12h (high dose 100 mg q12h in VAP)'}],
 notes:['CRAB is common in Egyptian ICUs, do not rely on a carbapenem alone if the unit has CRAB.',
        'Combination therapy is usual for CRAB because monotherapy resistance emerges on treatment.'],src:'amr23'},

{id:'steno',g:'Gram-negative',t:'Stenotrophomonas maltophilia',
 first:[{d:'TMP-SMX',s:'15 mg/kg/day (TMP component) IV/PO divided q6–8h'}],
 alt:[{d:'Intolerant / resistant',s:'Levofloxacin 750 mg q24h, or ceftazidime 2 g q8h if susceptible'},
      {d:'Severe',s:'TMP-SMX + levofloxacin or ceftazidime'}],
 notes:['Resistant to every carbapenem, using meropenem selects for it.',
        'Often a colonizer in ventilated patients; treat when it is the only isolate with a compatible picture.'],src:'hv16'},

{id:'anaerobes',g:'Anaerobes',t:'Bacteroides / intra-abdominal anaerobes',
 first:[{d:'Metronidazole',s:'500 mg IV q8h'}],
 alt:[{d:'Monotherapy options',s:'Piperacillin–tazobactam 4.5 g q6h, meropenem 1 g q8h, or ertapenem 1 g q24h already cover anaerobes'},
      {d:'Above the diaphragm',s:'Clindamycin 600–900 mg q8h or ampicillin–sulbactam'}],
 notes:['Do not add metronidazole on top of piperacillin–tazobactam or a carbapenem, it adds nothing and risks C. difficile.',
        'Metronidazole resistance is rising in Bacteroides; use a beta-lactam/beta-lactamase inhibitor for severe intra-abdominal sepsis.'],src:'iai17'},

{id:'atypical',g:'Atypicals',t:'Legionella / Mycoplasma / Chlamydia psittaci',
 first:[{d:'Levofloxacin',s:'750 mg IV q24h'}],
 alt:[{d:'Azithromycin',s:'500 mg IV/PO q24h'}],
 notes:['Beta-lactams do nothing against atypicals, cover them in every severe community-acquired pneumonia.',
        'Legionella: think of it with hyponatremia, diarrhea, confusion and a negative Gram stain.'],src:'cap19'},

{id:'listeria',g:'Gram-positive',t:'Listeria monocytogenes',
 first:[{d:'Ampicillin',s:'2 g IV q4h + gentamicin 5 mg/kg q24h'}],
 alt:[{d:'Penicillin allergy',s:'TMP-SMX 15–20 mg/kg/day TMP divided q6–8h'}],
 notes:['Cephalosporins never cover Listeria, add ampicillin for meningitis in patients over 50, pregnant, or immunocompromised.',
        'Gentamicin is continued only for the first 5–7 days in most protocols.'],src:'men04'}
];

const RENAL=[
{d:'Vancomycin',n:'15–20 mg/kg IV q8–12h; load 25–30 mg/kg',
 r:['30–59: 15 mg/kg q24h','15–29: 15 mg/kg q24–48h','<15: 15 mg/kg, redose on level','HD: 15 mg/kg after each session'],
 note:'Dose by level, not by the table alone. Loading dose is never reduced.'},
{d:'Teicoplanin',n:'6 mg/kg q12h × 3 doses, then 6 mg/kg q24h',
 r:['30–59: normal loading, then q48h','15–29: normal loading, then q72h','<15: normal loading, then 1 dose weekly','HD: 3 doses per week after dialysis'],
 note:'Loading doses are given in full regardless of renal function.'},
{d:'Gentamicin',n:'5–7 mg/kg q24h (extended interval)',
 r:['40–59: q36h','20–39: q48h','<20: dose by level, avoid if possible','HD: 1–1.5 mg/kg after dialysis'],
 note:'Once-daily dosing only; monitor trough before the next dose.'},
{d:'Amikacin',n:'15–20 mg/kg q24h',
 r:['30–59: q24–48h','15–29: q48–72h','<15: dose by level','HD: 5–7.5 mg/kg after dialysis'],
 note:'Target peak 8–10 × MIC; keep trough <5.'},
{d:'Piperacillin–tazobactam',n:'4.5 g q6h, extended 4-h infusion',
 r:['20–40: 3.375 g q6h','<20: 2.25 g q6h','HD: 2.25 g q8h + 0.75 g after dialysis'],
 note:'Extend the infusion in every band, time above MIC is what matters.'},
{d:'Cefepime',n:'2 g q8h',
 r:['30–60: 2 g q12h','11–29: 2 g q24h','<11: 1 g q24h','HD: 1 g q24h + 1 g after dialysis'],
 note:'Cefepime accumulates and causes encephalopathy, the commonest dosing error in ICU.'},
{d:'Ceftriaxone',n:'2 g q24h (2 g q12h for meningitis)',
 r:['No renal adjustment','HD: no adjustment'],
 note:'Reduce to 2 g/day max only if there is combined hepatic and renal failure.'},
{d:'Ceftazidime',n:'2 g q8h',
 r:['31–50: 1 g q12h','16–30: 1 g q24h','<15: 500 mg q24–48h','HD: 1 g after each session'],
 note:''},
{d:'Meropenem',n:'1 g q8h (2 g q8h for CNS / shock)',
 r:['26–50: 1 g q12h','10–25: 500 mg q12h','<10: 500 mg q24h','HD: redose after dialysis'],
 note:'Give a full loading dose, then adjust. Prolonged infusion 3–4 h.'},
{d:'Imipenem',n:'500 mg q6h (1 g q8h severe)',
 r:['30–59: 250–500 mg q6–8h','15–29: 250 mg q12h','<15: avoid','HD: 250 mg q12h after dialysis'],
 note:'Highest seizure risk of the carbapenems; prefer meropenem in CNS or seizure history.'},
{d:'Ertapenem',n:'1 g q24h',
 r:['<30: 500 mg q24h','HD: 500 mg q24h + 150 mg after dialysis'],
 note:'No Pseudomonas or Acinetobacter cover.'},
{d:'Colistimethate (colistin)',n:'Load 9 MU, then 4.5 MU q12h',
 r:['50–79: 2.5–3.8 MU/day','30–49: 2.5 MU/day','10–29: 1.5 MU/day','<10: 1.5 MU q36h','HD: 1 MU q48h'],
 note:'Loading dose in full even in renal failure. Doses are of colistimethate, not colistin base.'},
{d:'Ceftazidime–avibactam',n:'2.5 g q8h, 2-h infusion',
 r:['31–50: 1.25 g q8h','16–30: 0.94 g q12h','6–15: 0.94 g q24h','≤5: 0.94 g q48h','HD: 0.94 g after dialysis'],
 note:'No activity against NDM, add aztreonam for NDM producers.'},
{d:'Aztreonam',n:'2 g q8h',
 r:['10–30: 1 g q8h','<10: 500 mg q8h','HD: 500 mg after dialysis'],
 note:'Safe in severe penicillin allergy; the backbone against NDM when paired with avibactam.'},
{d:'Ampicillin–sulbactam',n:'3 g q6h',
 r:['15–29: 3 g q12h','<15: 3 g q24h','HD: 3 g after dialysis'],
 note:'High-dose 9 g/day is used for Acinetobacter.'},
{d:'Levofloxacin',n:'750 mg q24h',
 r:['20–49: 750 mg q48h','<20: 500 mg q48h','HD: 500 mg q48h'],
 note:'No loading adjustment; watch QT and tendons.'},
{d:'Ciprofloxacin',n:'400 mg IV q8–12h',
 r:['30–59: 400 mg q12h','<30: 400 mg q24h','HD: give after dialysis'],
 note:''},
{d:'Metronidazole',n:'500 mg q8h',
 r:['No renal adjustment','HD: no adjustment'],
 note:'Dose is capped at 4 g/day; no change in renal failure.'},
{d:'Linezolid',n:'600 mg q12h',
 r:['No renal adjustment','HD: no adjustment'],
 note:'No dose change, but check platelets twice weekly beyond 10 days.'},
{d:'Daptomycin',n:'6–8 mg/kg q24h (8–10 for bacteremia)',
 r:['<30: q48h','HD: q48h, after dialysis'],
 note:'Not for pneumonia.'},
{d:'Tigecycline',n:'100 mg load, then 50 mg q12h',
 r:['No renal adjustment','HD: no adjustment'],
 note:'Not for bacteremia or UTI.'},
{d:'TMP-SMX',n:'15 mg/kg/day (TMP) divided q6–8h',
 r:['15–30: reduce by half','<15: avoid, or quarter dose with levels'],
 note:'Watch potassium and creatinine, it blocks tubular secretion.'},
{d:'Clindamycin',n:'600–900 mg q8h',
 r:['No renal adjustment','HD: no adjustment'],
 note:'Does not cover Enterococcus or Gram-negatives.'}
];

const CSS=`
.abx-wrap{font-family:Inter,"Segoe UI",system-ui,sans-serif;color:#eaf2f8}
.abx-banner{display:flex;gap:9px;align-items:flex-start;background:#3a2415;border:1px solid #b3541e;border-radius:14px;padding:11px 13px;margin:0 0 12px;font-size:12.5px;line-height:1.5;color:#f6d9c6}
.abx-banner b{color:#f0b429;display:block;margin-bottom:2px;font-size:12.5px}
.abx-seg{display:flex;gap:6px;background:#0b1725;border:1px solid #22405a;border-radius:14px;padding:5px;margin-bottom:12px}
.abx-seg button{flex:1;border:0;background:transparent;color:#9fb3c8;font:inherit;font-size:13px;font-weight:600;padding:9px 4px;border-radius:10px;cursor:pointer}
.abx-seg button.on{background:#12a07f;color:#fff}
.abx-search{width:100%;background:#132a3f;border:1px solid #22405a;border-radius:12px;color:#eaf2f8;font:inherit;font-size:13.5px;padding:11px 13px;margin-bottom:12px}
.abx-search::placeholder{color:#7e93a8}
.abx-card{background:#132a3f;border:1px solid #22405a;border-radius:16px;margin-bottom:10px;overflow:hidden}
.abx-hd{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:transparent;border:0;color:#eaf2f8;font:inherit;padding:13px 14px;cursor:pointer}
.abx-hd .t{flex:1;font-size:14.5px;font-weight:700;line-height:1.35}
.abx-hd .chev{color:#7e93a8;font-size:12px;flex:none}
.abx-card.open .chev{color:#12a07f}
.abx-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 12px}
.abx-chip{font-size:10.5px;font-weight:700;letter-spacing:.3px;text-transform:uppercase;padding:4px 8px;border-radius:7px;background:#172f46;color:#9fb3c8;border:1px solid #22405a}
.abx-chip.warn{background:#3a2415;color:#f0b429;border-color:#b3541e}
.abx-chip.dose{text-transform:none;letter-spacing:0;font-size:11.5px;font-weight:600;color:#c7d8e6}
.abx-chip.grp{background:#0f3a32;color:#5fe0bd;border-color:#12a07f}
.abx-body{display:none;padding:0 14px 14px;border-top:1px solid #1c354d}
.abx-card.open .abx-body{display:block}
.abx-sec{font-size:10.5px;font-weight:800;letter-spacing:.8px;text-transform:uppercase;color:#7e93a8;margin:13px 0 7px}
.abx-row{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #1c354d}
.abx-row:last-child{border-bottom:0}
.abx-row .k{flex:none;width:44%;font-size:13px;font-weight:700;color:#eaf2f8;line-height:1.4}
.abx-row .v{flex:1;font-size:12.5px;color:#c7d8e6;line-height:1.5}
.abx-dur{background:#0f3a32;border:1px solid #12a07f;border-radius:11px;padding:10px 12px;font-size:12.5px;color:#d8f5ec;margin-top:11px;line-height:1.5}
.abx-ul{margin:9px 0 0;padding-left:16px}
.abx-ul li{font-size:12.5px;color:#c7d8e6;line-height:1.55;margin-bottom:6px}
.abx-src{margin-top:11px;font-size:11px;color:#7e93a8;letter-spacing:.2px}
.abx-foot{font-size:11px;color:#7e93a8;line-height:1.6;padding:14px 2px 4px;border-top:1px solid #22405a;margin-top:14px}
.abx-empty{color:#7e93a8;font-size:13px;padding:18px 4px}
.abx-pt{margin:8px 0 10px;padding:9px 11px;border:1px solid #24425c;border-radius:10px;background:#0f2437;font-size:12.5px;line-height:1.6;color:#c7d8e6}
.abx-pt b{color:#f0b45a}
.abx-pt .warn{color:#f6b17a}
.abx-calc{margin:7px 0 0;padding:8px 10px;border-radius:9px;background:#12293b;border:1px solid #24425c;font-size:12px;line-height:1.6;color:#dbe9f4}
.abx-calc b{color:#9fd8ff}
.abx-calc.mut{color:#f6b17a;border-color:#7d5a2a;background:#1d2410}
.abx-calc .cf{display:block;color:#7e93a8;font-size:11px;margin-top:3px}
.abx-calc .cf-eda{color:#c8a86a;border-top:1px dashed #3a4a5c;padding-top:4px;margin-top:5px}
.abx-chip.eg{background:#0f3a32;border-color:#12a07f;color:#a9f0dc}
.abx-chip.glob{background:#1b2a3a;border-color:#33506b;color:#a9c3d8}
.abx-chip.restrict{background:#3a1414;border-color:#7d2a2a;color:#f3a19b}
.abx-chip.sm{font-size:10px;padding:1px 6px;margin-top:3px;display:inline-block}
.abx-calc .cf.need,.need{color:#f6b17a}
.abx-policywarn{margin:0 0 9px;padding:8px 11px;border-radius:9px;background:#2a1d10;border:1px solid #7d5a2a;color:#f6d3a3;font-size:11.5px;line-height:1.6;text-align:right}
.abx-egy-h{font-size:11.5px;color:#7e93a8;letter-spacing:.4px;text-transform:uppercase;margin:2px 0 8px}
.abx-row.avoid .v{color:#f3a19b}

`;

function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}

function rows(list){return list.map(x=>`<div class="abx-row"><div class="k">${esc(x.d)}</div><div class="v">${esc(x.s)}</div></div>`).join('')}

function cardEmp(x){
 const chips=(x.chips||[]).map(c=>`<span class="abx-chip warn">${esc(c)}</span>`).join('');
 return `<div class="abx-card" data-id="${x.id}">
  <button class="abx-hd"><span class="t">${esc(x.t)}</span><span class="chev">▾</span></button>
  ${chips?`<div class="abx-chips">${chips}</div>`:''}
  <div class="abx-body">
   <div class="abx-sec">First line</div>${rows(x.first)}
   <div class="abx-sec">Alternatives</div>${rows(x.alt)}
   ${x.dur?`<div class="abx-dur"><b>Duration:</b> ${esc(x.dur)}</div>`:''}
   ${x.notes&&x.notes.length?`<div class="abx-sec">Watch out</div><ul class="abx-ul">${x.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}
   <div class="abx-src">${esc(SRC[x.src]||'')}</div>
  </div></div>`;
}

function cardTgt(x){
 return `<div class="abx-card" data-id="${x.id}">
  <button class="abx-hd"><span class="t">${esc(x.t)}</span><span class="chev">▾</span></button>
  <div class="abx-chips"><span class="abx-chip grp">${esc(x.g)}</span></div>
  <div class="abx-body">
   <div class="abx-sec">Preferred</div>${rows(x.first)}
   <div class="abx-sec">Alternatives</div>${rows(x.alt)}
   ${x.notes&&x.notes.length?`<div class="abx-sec">Notes</div><ul class="abx-ul">${x.notes.map(n=>`<li>${esc(n)}</li>`).join('')}</ul>`:''}
   <div class="abx-src">${esc(SRC[x.src]||'')}</div>
  </div></div>`;
}

function cardRen(x){
 return `<div class="abx-card" data-id="${x.id}">
  <button class="abx-hd"><span class="t">${esc(x.d)}</span><span class="chev">▾</span></button>
  <div class="abx-chips"><span class="abx-chip dose">Normal: ${esc(x.n)}</span></div>
  <div class="abx-body">
   <div class="abx-sec">CrCl (ml/min), adjusted dose</div>
   ${x.r.map(r=>{const i=r.indexOf(':');return `<div class="abx-row"><div class="k">${esc(r.slice(0,i))}</div><div class="v">${esc(r.slice(i+1).trim())}</div></div>`}).join('')}
   ${x.note?`<div class="abx-dur"><b>Note:</b> ${esc(x.note)}</div>`:''}
  </div></div>`;
}

/* ---------- patient context: weight + Cockcroft-Gault CrCl ---------- */
function abxPatient(){
 try{
  const id=((typeof UI!=='undefined'&&UI.lastPid)||localStorage.getItem('icu-last-pid'));
  if(id&&typeof DB!=='undefined'&&DB&&DB.patients&&DB.patients[id]) return DB.patients[id];
 }catch(e){}
 return null;
}
function abxBedNo(p){
 try{ const beds=(typeof DB!=='undefined'&&(DB.beds||[])||[]); let b=beds.filter(function(x){return x.pid===p.id;})[0]; if(!b){ const lid=localStorage.getItem('icu-last-bed'); b=beds.filter(function(x){return x.id===lid;})[0]; } return b?b.no:''; }catch(e){ return ''; }
}
function abxNums(){
 const p=abxPatient(); if(!p) return {p:null};
 const w=parseFloat(p.weight);
 let crcl=null, crclRaw=null, cr=null;
 try{ if(typeof crclOf==='function') crcl=crclOf(p); }catch(e){}
 try{ if(typeof crclRawOf==='function') crclRaw=crclRawOf(p); }catch(e){}
 if(crclRaw===null&&crcl!==null) crclRaw=crcl;
 try{ if(typeof creatNow==='function'){ const c=creatNow(p); if(c&&c.cur) cr=c.cur.v; } }catch(e){}
 return {p:p, weight:isFinite(w)?w:null, crcl:crcl, crclRaw:crclRaw, cr:cr, bed:abxBedNo(p)};
}
function abxIBW(p){ const h=parseFloat(p&&p.safety&&p.safety.height); if(!h||h<120) return null; const base=(p.sex==='Female')?45.5:50; return Math.round((base+0.91*(h-152.4))*10)/10; }
function abxAdjBW(p){ const ibw=abxIBW(p); const w=parseFloat(p&&p.weight); if(ibw===null||!isFinite(w)) return null; return Math.round((ibw+0.4*(w-ibw))*10)/10; }
function abxBasisOf(name){
 const n=String(name||'').toLowerCase();
 if(/amikacin|gentamicin|tobramycin|streptomycin|netilmicin/.test(n)) return 'adj';
 if(/colist/.test(n)) return 'ibw';
 return 'actual';
}
function abxDoseWeight(x){
 const c=abxNums(); const p=c.p; const basis=abxBasisOf(x&&x.name);
 const actual=c.weight, ibw=abxIBW(p), adj=abxAdjBW(p);
 let w=actual, used='الوزن الفعلي \\ actual', why='';
 if(basis==='adj'){ if(adj!==null){ w=adj; used='AdjBW'; why='IBW '+ibw+' kg'; } else { used='الوزن الفعلي \\ actual'; why='محتاج الطول لحساب AdjBW'; } }
 if(basis==='ibw'){ if(ibw!==null){ w=ibw; used='IBW'; why='AdjBW '+adj+' kg'; } else { used='الوزن الفعلي \\ actual'; why='محتاج الطول لحساب IBW'; } }
 return {w:(isFinite(w)?w:null), used:used, why:why, actual:actual, ibw:ibw, adj:adj};
}
function abxCrclW(p,W){
 const cr=parseFloat(p&&p.age!==undefined?0:0); const age=parseFloat(p&&p.age);
 let c=null; try{ if(typeof creatNow==='function'){ const q=creatNow(p); if(q&&q.cur) c=q.cur.v; } }catch(e){}
 const crn=parseFloat(c); if(!isFinite(age)||!isFinite(crn)||crn<=0||!W) return null;
 let v=((140-age)*W)/(72*crn); if(p.sex==='Female') v*=0.85;
 return Math.round(v);
}
function abxStrip(){
 const c=abxNums();
 if(!c.p) return '<div class="abx-pt">مفيش عيان مفتوح · افتح ملف عيان الأول عشان الجرعات تتحسب من وزنه وكليته.</div>';
 const bits=[];
 bits.push('Bed '+(c.bed||'—')+' · '+(c.p.name||'Unnamed'));
 if(c.weight!==null) bits.push(c.weight+' kg');
 if(c.cr!==null) bits.push('Cr '+c.cr+' mg/dL');
 if(c.p.age) bits.push(c.p.age+' y');
 if(c.p.sex) bits.push(c.p.sex==='Female'?'female':'male');
 let line=bits.join(' · ');
 if(c.crcl!==null) line+=' · <b>CrCl '+c.crcl+' mL/min</b> (Cockcroft-Gault)';
 const warn=[];
 if(c.weight===null) warn.push('الوزن');
 if(c.crcl===null) warn.push('الكرياتينين');
 if(warn.length) line+='<br><span class="warn">أدخل '+warn.join(' و')+' في ملف العيان — من غيرهم مش هحسب جرعة.</span>';
 return '<div class="abx-pt">'+line+'</div>';
}
/* ---------- dose parsing from the existing renal bands ---------- */
function abxParseBand(s){
 s=String(s||'').trim();
 let m=s.match(/^(\d+)\s*[–\-]\s*(\d+)\s*:\s*(.+)$/);
 if(m) return {lo:+m[1],hi:+m[2],text:m[3]};
 m=s.match(/^<\s*(\d+)\s*:\s*(.+)$/);
 if(m) return {lo:0,hi:+m[1]-1,text:m[2]};
 m=s.match(/^>\s*(\d+)\s*:\s*(.+)$/);
 if(m) return {lo:+m[1]+1,hi:999,text:m[2]};
 m=s.match(/^HD\s*:\s*(.+)$/i);
 if(m) return {hd:true,text:m[1]};
 return null;
}
function abxPickBand(list,crcl){
 const bands=(list||[]).map(abxParseBand).filter(function(b){return b&&!b.hd;});
 for(let i=0;i<bands.length;i++){ if(crcl>=bands[i].lo&&crcl<=bands[i].hi) return bands[i]; }
 return null;
}
function abxDose(text,weight){
 const t=String(text||'');
 const per=t.match(/(\d+(?:\.\d+)?)\s*(?:[–\-]\s*(\d+(?:\.\d+)?))?\s*mg\s*\/\s*kg/i);
 const fix=t.match(/(\d+(?:\.\d+)?)\s*(?:[–\-]\s*(\d+(?:\.\d+)?))?\s*(g|mg)\b/i);
 const iv=t.match(/q\s*\d+(?:\s*[–\-]\s*\d+)?\s*h/i);
 const out={perKg:null,mg:null,iv:iv?iv[0].replace(/\s+/g,''):''};
 if(per){
  out.perKg=+per[1];
  if(weight) out.mg=Math.round(out.perKg*weight);
 } else if(fix){
  const n=+fix[1]; const u=String(fix[3]).toLowerCase();
  out.mg=Math.round(u==='g'?n*1000:n);
 }
 return out;
}
function abxCalc(x){
 const c=abxNums();
 if(!c.p) return '<div class="abx-calc mut">افتح ملف عيان عشان الجرعة تتحسب من وزنه وكليته.</div>';
 if(c.weight===null||c.crcl===null){
  const need=[]; if(c.weight===null) need.push('الوزن'); if(c.crcl===null) need.push('الكرياتينين');
  return '<div class="abx-calc mut">أدخل '+need.join(' و')+' في ملف العيان — من غيرهم مش هحسب جرعة.</div>';
 }
 const b=abxPickBand(x.r,c.crcl);
 if(!b){
  const dz0=abxDose(x.n,c.weight);
  let ln='CrCl <b>'+c.crcl+'</b> · normal renal function → ';
  if(dz0.perKg!==null) ln+='<b>'+dz0.perKg+' mg/kg</b> × '+c.weight+' kg = <b>'+dz0.mg+' mg</b>';
  else if(dz0.mg!==null) ln+='<b>'+dz0.mg+' mg</b>';
  else ln+='<b>'+esc(x.n)+'</b>';
  if(dz0.iv) ln+=' · <b>'+esc(dz0.iv)+'</b>';
  return '<div class="abx-calc">'+ln+'<span class="cf">'+esc(x.n)+' — اقتراح للمراجعة، مش وصفة. راجع الجرعة على مرجع الوحدة.</span></div>';
 }
 const dz=abxDose(b.text,c.weight);
 let line='CrCl <b>'+c.crcl+'</b> · band '+(b.lo+'-'+b.hi)+' → ';
 if(dz.perKg!==null){
  line+='<b>'+dz.perKg+' mg/kg</b> × '+c.weight+' kg = <b>'+dz.mg+' mg</b>';
 } else if(dz.mg!==null){
  line+='<b>'+dz.mg+' mg</b> (fixed dose)';
 } else {
  line+='<b>'+esc(b.text)+'</b>';
 }
 if(dz.iv && !new RegExp(dz.iv.replace(/[^0-9h]/g,''),'i').test(String(b.text).replace(/\s+/g,''))) line+=' · <b>'+esc(dz.iv)+'</b>';
 return '<div class="abx-calc">'+line+'<span class="cf">'+esc(b.text)+' — اقتراح للمراجعة، مش وصفة. راجع الجرعة على مرجع الوحدة قبل ما تكتبها.</span></div>';
}
/* ---------- Egyptian policy (content comes from egypt.js only) ---------- */
function egyRaw(){ return (window.EGY_POLICY||{}); }
function egyInfections(){ return (egyRaw().infections||[]); }
function egyDrugs(){ return (egyRaw().drugs||[]); }
function egySources(){ return (egyRaw().sources||[]); }
function egySrc(id){ return egySources().filter(function(s){return s.id===id;})[0]||null; }
function egyIsRestricted(name){
 const list=((egyRaw().restricted_list||{}).preauthorization||[]);
 const nm=String(name||'').toLowerCase();
 if(list.some(function(n){ var t=(typeof n==='string')?n:(n&&(n.drug||n.name))||''; return String(t).toLowerCase()===nm; })) return true;
 const d=egyDrugs().filter(function(x){return String(x.name||'').toLowerCase()===nm;})[0];
 return !!(d&&d.restricted);
}
function egyIsEgyptian(ids){
 const srcs=egySources();
 return (ids||[]).some(function(id){ const s=srcs.filter(function(z){return z.id===id;})[0]; return s&&/Egyptian|EDA|EHC/i.test(String(s.org||'')); });
}
function bandPick(bands,crcl){
 if(crcl===null||crcl===undefined||!bands||!bands.length) return null;
 for(var i=0;i<bands.length;i++){
  var raw=String(bands[i].crcl||'').replace(/[–—]/g,'-').trim();
  var m=raw.match(/^(\d+(?:\.\d+)?)\s*-\s*<?\s*(\d+(?:\.\d+)?)$/);
  if(m){ if(crcl>=+m[1]&&crcl<=+m[2]) return bands[i]; continue; }
  var gt=raw.match(/^(>=|>|≥)\s*(\d+(?:\.\d+)?)$/); if(gt){ if(crcl>=+gt[2]) return bands[i]; continue; }
  var lt=raw.match(/^(<=|<|≤)\s*(\d+(?:\.\d+)?)$/); if(lt){ if(crcl<=+lt[2]) return bands[i]; continue; }
 }
 return null;
}
function egyWeightDose(x,weight){
 const wb=x.weight_based||null;
 if(!wb||!weight) return null;
 if(wb.mg_per_kg){
  var lo=+wb.mg_per_kg[0], hi=+(wb.mg_per_kg[1]!==undefined?wb.mg_per_kg[1]:wb.mg_per_kg[0]);
  var a=Math.round(lo*weight), b=Math.round(hi*weight), cap=wb.max_mg_per_dose||null;
  if(cap){ a=Math.min(a,cap); b=Math.min(b,cap); }
  return {perKg:(lo===hi?String(lo):lo+'–'+hi), mg:(a===b? a+' mg' : a+'–'+b+' mg'), cap:cap};
 }
 if(wb.mg_per_kg_maintenance){
  var pk=+wb.mg_per_kg_maintenance;
  var perDose=Math.round(pk*weight), daily=perDose*2, capD=wb.max_daily_mg||null, capped=false;
  if(capD&&daily>capD){ perDose=Math.floor(capD/2); daily=perDose*2; capped=true; }
  var ld=wb.mg_per_kg_loading?Math.round(+wb.mg_per_kg_loading*weight):null;
  return {perKg:String(pk), mg:perDose+' mg', load:ld?(ld+' mg'):'', cap:capD, perDay:true, daily:daily, capped:capped};
 }
 return null;
}
function egyBandMg(band,weight){
 if(!band||!weight) return null;
 const d=String(band.dose||'').toLowerCase();
 const f=(String(band.dose||'').match(/every\s+\d+\s*h|q\d+\s*h|once daily|daily|per day|\/day/i)||[''])[0];
 const m=d.match(/(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)\s*mg\s*\/\s*kg/);
 const one=d.match(/(\d+(?:\.\d+)?)\s*mg\s*\/\s*kg/);
 if(m) return {lo:Math.round(+m[1]*weight), hi:Math.round(+m[2]*weight), freq:f};
 if(one) return {lo:Math.round(+one[1]*weight), hi:Math.round(+one[1]*weight), freq:f};
 if(/half|نص/.test(d)) return {half:true, freq:f};
 return null;
}
function egyMergedDose(x,dw,band,crclShown){
 const wd=egyWeightDose(x,dw?dw.w:null);
 const w=dw?dw.w:null;
 const basis=dw?(dw.used+(dw.why?' · '+dw.why:'')):'';
 const bm=(band&&w)?egyBandMg(band,w):null;
 let main='';
 if(bm&&bm.lo!=null){
  main=(bm.lo===bm.hi? bm.lo+' mg' : bm.lo+'–'+bm.hi+' mg')+(bm.freq?' '+bm.freq:'');
  main+=' · شريحة '+band.crcl+(crclShown!==null&&crclShown!==undefined?(' (CrCl '+crclShown+')'):'')+' · وزن '+w+' kg '+basis;
 } else if(bm&&bm.half&&wd){
  main=wd.mg+' — نص الجرعة اليومية · شريحة '+band.crcl+' · وزن '+w+' kg '+basis;
 } else if(wd){
  main=wd.mg+(wd.daily?(' · '+wd.daily+' mg/يوم'):'')+(wd.capped?(' (السقف اليومي '+wd.cap+' mg)'):'')+' · وزن '+w+' kg '+basis;
  if(band) main+=' · التعديل الكلوي (شريحة '+band.crcl+'): '+band.dose;
 } else if(band){
  main=band.dose+' · شريحة '+band.crcl;
 }
 if(wd&&wd.load) main+=' · تحميل '+wd.load+' مرة واحدة';
 return main;
}
function egyCalcBlock(x){
 const c=abxNums();
 const bands=x.renal||[];
 let h='<div class="abx-calc">';
 if(!c.p){ h+='افتح ملف عيان عشان الجرعة تتحسب من وزنه وكليته.'; return h+'</div>'; }
 if(c.weight===null&&c.crcl===null){ h+='أدخل الوزن والكرياتينين في ملف العيان — من غيرهم مش هحسب جرعة.'; return h+'</div>'; }
 const crUse=(c.crclRaw===null||c.crclRaw===undefined)?c.crcl:c.crclRaw;
 const band=bandPick(bands,crUse);
 const crShown=(c.crcl===null)?'—':(Math.round(crUse*10)/10);
 let ln='CrCl <b>'+crShown+'</b>'+(band?(' · band <b>'+esc(band.crcl)+'</b>'):'');
 if(!band&&c.crcl!==null){ ln+=' · مفيش شريحة مطابقة في الجدول — راجع الجدول كامل تحت'; }
 const bandR=bandPick(bands,c.crcl);
 if(band&&bandR&&String(bandR.crcl)!==String(band.crcl)){ ln+=' <span class="warn">(التقريب كان هيغيّر الشريحة — حسبنا على الرقم قبل التقريب)</span>'; }
 h+=ln;
 const dw=abxDoseWeight(x);
 const merged=egyMergedDose(x,dw,band,crShown);
 if(merged){ h+='<span class="cf"><b>الجرعة \\ Dose:</b> '+esc(merged)+'</span>'; }
 if(band&&!/\d/.test(String(band.dose||''))){ h+='<span class="cf need">محتاج تأكيد — الشريحة دي مش فيها جرعة رقمية في المصدر</span>'; }
 h+='<span class="cf">من الفورمولاري المصري (EDA) — اقتراح للمراجعة، مش وصفة. راجع بروتوكول الوحدة.</span>';
 return h+'</div>';
}
function cardRenEgy(x){
 const chips=[];
 if(x.aware) chips.push('<span class="abx-chip grp">AWaRe: '+esc(x.aware)+'</span>');
 if(egyIsRestricted(x.name)) chips.push('<span class="abx-chip restrict">مقيّد – موافقة مسبقة</span>');
 const src=egySrc(x.source);
 return '<div class="abx-card" data-id="'+esc(x.name)+'">'+
  '<button class="abx-hd"><span class="t">'+esc(x.name)+'</span><span class="chev">▾</span></button>'+
  (chips.length?'<div class="abx-chips">'+chips.join('')+'</div>':'')+
  '<div class="abx-body">'+
   '<div class="abx-sec">الجرعة للبالغين \\ Adult dose</div><div class="abx-row"><div class="v">'+esc(x.adult_dose||'—')+'</div></div>'+
   egyCalcBlock(x)+
   '<div class="abx-sec">شرائح CrCl (mL/min) — EDA</div>'+
   (x.renal||[]).map(function(r){ return '<div class="abx-row"><div class="k">'+esc(r.crcl)+'</div><div class="v">'+esc(r.dose)+'</div></div>'; }).join('')+
   (x.target?'<div class="abx-sec">الهدف العلاجي \\ Target</div><div class="abx-row"><div class="v">'+esc(x.target)+'</div></div>':'')+
   (src?'<div class="abx-src">'+esc(src.org)+' · '+esc(src.title)+' ('+esc(src.year)+')'+(src.url?' · <a href="'+esc(src.url)+'" target="_blank" rel="noopener" style="color:#9fd8ff">المصدر</a>':'')+'</div>':'')+
  '</div></div>';
}
function cardEgy(x){
 const eg=egyIsEgyptian(x.sources);
 const badge=eg?'<span class="abx-chip eg">مصري</span>':'<span class="abx-chip glob">مرجع عالمي</span>';
 const row=function(d){
  const rest=egyIsRestricted(d.drug);
  const num=/\d/.test(String(d.dose||''));
  return '<div class="abx-row"><div class="k">'+esc(d.drug)+(rest?'<br><span class="abx-chip restrict sm">مقيّد – موافقة مسبقة</span>':'')+'</div><div class="v">'+
   (num?esc(d.dose):'<span class="need">محتاج تأكيد</span>')+
   (d.freq?' · '+esc(d.freq):'')+(d.duration?' · '+esc(d.duration):'')+
   (d.note_ar?'<br><span style="font-size:11px;color:#7e93a8">'+esc(d.note_ar)+'</span>':'')+'</div></div>';
 };
 const srcLinks=(x.sources||[]).map(function(id){ const s=egySrc(id); if(!s) return ''; return '<a href="'+esc(s.url)+'" target="_blank" rel="noopener" style="color:#9fd8ff">'+esc(s.org)+' '+esc(s.year)+'</a>'; }).filter(Boolean).join(' · ');
 return '<div class="abx-card" data-id="'+esc(x.id)+'">'+
  '<button class="abx-hd"><span class="t">'+esc(x.infection_en)+'</span><span class="chev">▾</span></button>'+
  '<div class="abx-chips">'+badge+(x.setting?'<span class="abx-chip grp">'+esc(x.setting)+'</span>':'')+'</div>'+
  '<div class="abx-body">'+
   '<div class="abx-egy-h" dir="rtl">'+esc(x.infection_ar||'')+'</div>'+
   '<div class="abx-sec">الخط الأول \\ First line</div>'+(x.first_line||[]).map(row).join('')+
   '<div class="abx-sec">البديل \\ Alternative</div>'+((x.alternative&&x.alternative.length)?x.alternative.map(row).join(''):'<div class="abx-row"><div class="v">—</div></div>')+
   ((x.restricted&&x.restricted.length)?'<div class="abx-sec">مقيّد – موافقة مسبقة \\ Restricted</div><div class="abx-chips">'+x.restricted.map(function(n){return '<span class="abx-chip restrict">'+esc(n)+'</span>';}).join('')+'</div>':'')+
   (x.notes_ar?'<div class="abx-sec">ملاحظات \\ Notes</div><div class="abx-row"><div class="v" dir="rtl" style="text-align:right">'+esc(x.notes_ar)+'</div></div>':'')+
   (srcLinks?'<div class="abx-src">'+srcLinks+'</div>':'')+
  '</div></div>';
}
function cardEgyOpen(){
 const items=(window.EGY_POLICY||{}).open_items||[];
 if(!items.length) return '';
 return '<div class="abx-card" data-id="__open"><button class="abx-hd"><span class="t">بنود مفتوحة — محتاجة تأكيد \\ Open items</span><span class="chev">▾</span></button>'+
  '<div class="abx-body">'+items.map(function(o){
   return '<div class="abx-row"><div class="k">'+esc(o.item)+'</div><div class="v"><span class="need">محتاج تأكيد</span><br><span style="font-size:11px;color:#7e93a8">'+esc(o.status||'')+(o.needs?' · '+esc(o.needs):'')+'</span></div></div>';
  }).join('')+'</div></div>';
}
function renalList(){ return egyDrugs(); }
const VIEWS={empiric:cardEmp,targeted:cardTgt,renal:cardRenEgy};
const DATA={empiric:()=>EMPIRIC,targeted:()=>TARGETED,renal:()=>renalList()};

window.ABXTab={mount(root,opts){
 opts=opts||{};let view=opts.initial||'empiric',q='';
 root.innerHTML=`<style>${CSS}</style>
  <div class="abx-wrap">
   <div class="abx-banner"><div><b>This app cannot know your ICU antibiogram.</b>Empiric choices below are guideline defaults, adjust them to your unit's local resistance, then de-escalate on culture.</div></div>
   <div class="abx-policywarn" dir="rtl">مرجع للسياسة والمراجعة، مش وصفة. القرار النهائي للطبيب مع الأنتيبيوجرام.</div>
   <div class="abx-seg">
     <button data-v="empiric">Empiric</button><button data-v="targeted">Targeted</button><button data-v="renal">Renal dosing</button><button data-v="egypt">السياسات المصرية \\ Egyptian policy</button>
   </div>
   <div class="abx-pt" id="abxpt"></div>
   <input class="abx-search" placeholder="Search syndrome, organism or drug">
   <div class="abx-list"></div>
   <div class="abx-foot">Adult doses. Normal renal function unless the Renal tab says otherwise. Sources: Surviving Sepsis 2021 · IDSA/ATS HAP-VAP 2016 · ATS/IDSA CAP 2019 · IDSA cUTI 2010 · IDSA/SIS IAI 2017 · IDSA meningitis 2004 · IDSA SSTI 2014 · IDSA/SHEA CDI 2017 · IDSA AMR 2023. Availability of novel agents (ceftazidime–avibactam, ceftolozane–tazobactam, cefiderocol) varies by hospital in Egypt, confirm with your pharmacy.</div>
  </div>`;
 const seg=root.querySelector('.abx-seg'),list=root.querySelector('.abx-list'),search=root.querySelector('.abx-search');
 function paint(){
  seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  const pt=root.querySelector('#abxpt'); if(pt) pt.outerHTML=abxStrip();
  if(view==='egypt'){
   const all=egyInfections();
   const needle0=q.trim().toLowerCase();
   const items=!needle0?all:all.filter(x=>JSON.stringify(x).toLowerCase().includes(needle0));
   if(!all.length){
    list.innerHTML='<div class="abx-empty"><b>السياسات المصرية \\ Egyptian policy</b><br><br>ملف المحتوى مش محمّل (egypt.js).</div>';
   } else {
    list.innerHTML=(items.length?items.map(cardEgy).join(''):'<div class="abx-empty">Nothing matches that search.</div>')+cardEgyOpen();
    const first=list.querySelector('.abx-card');if(first)first.classList.add('open');
   }
   return;
  }
  const all=DATA[view]();
  const needle=q.trim().toLowerCase();
  const items=!needle?all:all.filter(x=>JSON.stringify(x).toLowerCase().includes(needle));
  list.innerHTML=items.length?items.map(VIEWS[view]).join(''):'<div class="abx-empty">Nothing matches that search.</div>';
  const first=list.querySelector('.abx-card');if(first)first.classList.add('open');

 }
 seg.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;view=b.dataset.v;paint()});
 search.addEventListener('input',e=>{q=e.target.value;paint()});
 list.addEventListener('click',e=>{const h=e.target.closest('.abx-hd');if(!h)return;h.parentElement.classList.toggle('open')});
 paint();
}};
})();
