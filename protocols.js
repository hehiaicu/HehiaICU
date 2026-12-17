/* البروتوكولات \ Protocols & guidelines — بيانات فقط.
   Schema لكل بروتوكول:
   { id, title, title_ar, cat,
     steps:[ '...' ],
     drugs:[ {d:'drug', dose:'1 g', route:'IV', freq:'q8h'} ],
     targets:[ 'MAP >= 65' ],
     pitfalls:[ '...' ],
     src:{ name:'Surviving Sepsis 2021', url:'https://...' } }
   المحتوى الرسمي هيتبني بره التطبيق وبيوصل في الملف ده. */
window.PROTOCOLS = {
  version: 'demo',
  source: 'Demo entries only — official content pending',
  items: [
    { id:'sepsis1h', title:'Septic shock — first hour', title_ar:'الصدمة الإنتانية — الساعة الأولى', cat:'Sepsis',
      steps:[ 'Measure lactate; repeat if > 2 mmol/L.',
              'Take blood cultures before antibiotics.',
              'Give broad-spectrum antibiotics within 1 hour.',
              'Start 30 ml/kg crystalloid for hypotension or lactate >= 4.',
              'Start noradrenaline to keep MAP >= 65 if still hypotensive.',
              'Reassess perfusion (capillary refill, lactate, urine output).' ],
      drugs:[ {d:'Broad-spectrum antibiotics', dose:'per unit protocol', route:'IV', freq:'within 1 h'},
              {d:'Crystalloid', dose:'30 ml/kg', route:'IV', freq:'first bolus'},
              {d:'Noradrenaline', dose:'titrate', route:'IV infusion', freq:'continuous'} ],
      targets:[ 'MAP >= 65 mmHg', 'Lactate falling / < 2 mmol/L', 'Urine output >= 0.5 ml/kg/h' ],
      pitfalls:[],
      src:{ name:'Surviving Sepsis Campaign 2021', url:'https://www.sccm.org/survivingsepsiscampaign' } },
    { id:'dka', title:'DKA / HHS', title_ar:'الحُماض الكيتوني السكري', cat:'Endocrine',
      steps:[ '0.9% saline 1 L in the first hour, then reassess.',
              'Fixed-rate IV insulin 0.1 U/kg/h once K+ > 3.3.',
              'Add 10% glucose when glucose < 14 mmol/L (250 mg/dL).',
              'Replace potassium: 40 mmol/L if K+ 3.3–5.2.',
              'Check ketones, VBG and K+ hourly; avoid bicarbonate unless pH < 6.9.',
              'Overlap SC insulin 1–2 h before stopping the infusion.' ],
      drugs:[ {d:'0.9% saline', dose:'1 L', route:'IV', freq:'first hour'},
              {d:'Insulin (soluble)', dose:'0.1 U/kg/h', route:'IV infusion', freq:'continuous'},
              {d:'Potassium chloride', dose:'40 mmol/L', route:'IV', freq:'in the fluid bag'} ],
      targets:[ 'Glucose fall 3–5 mmol/L/h', 'K+ 4–5 mmol/L', 'Ketones clearing' ],
      pitfalls:[],
      src:{ name:'ADA + JBDS', url:'https://jbds.hsib.org.uk/' } }
  ]
};
