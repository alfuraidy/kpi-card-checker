# KPI Card Checker | فاحص بطاقات المؤشرات

نسخة أولية (v0.1.0) لأداة تعمل محليًا دون تثبيت أو تسجيل أو اتصال. Open index.html in a browser, then load the synthetic example or upload a UTF-8 CSV. The Arabic interface separates mechanical errors from human review prompts and exports JSON.

## جرّبها
1. افتح ملف index.html من Edge أو Chrome أو Firefox.
2. اضغط «حمّل العينة الوهمية». ستظهر ثلاث بطاقات وأربع مشكلات واضحة وملاحظتين للتحقق وبطاقة واحدة بلا ملاحظات.
3. استورد example.csv أو استخدم عناوينه لتجهيز ملفك. اضغط «نزّل نتائج الفحص JSON» لحفظ النتائج.
4. لا حاجة لرفع بيانات الوزارة أو أي بيانات أخرى إلى GitHub. الحزمة تستخدم أمثلة اصطناعية فقط.

## CSV format
Required headers for parsing: name and formula. All 11 documented fields are inspected for completeness. Use the sample schema, UTF-8, and a consistent delimiter (comma, semicolon, or tab).

id,name,unit,formula,baseline,baseline_year,target,direction,owner,source,frequency

For percentages use 0–100; for direction use up, down, or stable. Accepted aliases include common Arabic equivalents. baseline_year is Gregorian (e.g. 2025). Quote values containing separators.

## Scope
The tool identifies missing fields, duplicate IDs, nonnumeric baselines or targets, out-of-range percentages, and basic consistency issues. Formula review is heuristic; it does not compute KPI results, verify sources, determine jurisdiction or ownership, or approve a KPI.
No activity, adoption metrics, or eligibility for any external program are claimed.

## Test and contribute
Run node test.cjs with Node.js. No dependencies. Licence: MIT (see LICENSE). Use synthetic examples when sharing issues or proposing new rules; do not upload confidential KPI cards.
