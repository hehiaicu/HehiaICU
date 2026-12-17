/* السياسات المصرية \ Egyptian policy
   بيانات فقط — المحتوى بييجي من الملف ده، ومفيش أي دوز مكتوب جوه الكود.
   Schema لكل عدوى في infections[]:
     { id, infection (EN), infection_ar, setting: 'ICU-acquired'|'CAP'|...,
       first:  [{d:'drug', dose:'1 g q8h', adj:'CrCl <50: 1 g q12h', note:''}],
       alt:    [{d, dose, adj, note}],
       avoid:  ['drug — السبب'],            // ممنوع / مقيّد
       duration: '7 days',
       src: 'source + year' }
   window.EGY_POLICY.version / updated / source بيتحدثوا لما الجدول يوصل. */
window.EGY_POLICY = {
  version: '',
  updated: '',
  source: '',
  infections: []
};
