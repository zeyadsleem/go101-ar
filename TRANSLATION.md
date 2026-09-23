# دليل ترجمة Go 101 إلى العربية

هذا الدليل إلزامي لكل من يترجم مقالاً من Go 101. الهدف: ترجمة عربية كاملة، دقيقة،
طبيعية، تحافظ على بنية الملف الأصلية.

## القواعد الذهبية

1. **ترجم كل نص ظاهر**: العناوين، الفقرات، عناصر القوائم، خلايا الجداول، نص
   الروابط، النصوص البديلة للصور (alt)، والمحتويات داخل `<div class="note">`.
2. **لا تترجم ولا تغيّر إطلاقاً**:
   - وسوم HTML وخصائصها: `div`, `class`, `href`, `src`, `mark`, `sup`, `sub`...
   - الشيفرة داخل ` ``` ` (مع استثناء وحيد: التعليقات داخل الشيفرة تُترجم).
   - أسماء المتغيرات والدوال والأنواع والحزم والأوامر وأسماء الملفات.
   - روابط URL (`/article/...`, `/category/...`, الروابط الخارجية) كما هي.
   - صيغة Markdown نفسها (`#`, `-`, `>`, `**`, `[]()`, `![]()`, `|`).
3. **أبقِ أسماء التقنيات باللاتينية**: Go, JavaScript, C, GC, goroutine, mutex,
   atomic, panic, recover, defer, nil, iota, rune, byte, unsafe, reflect,
   sync, context, interface, struct, slice, map, channel, escape, inline.
4. **أسلوب عربي فصيح واضح** بضمير المخاطب «أنت»، ونبرة تعليمية مباشرة.
5. **المصطلحات المعتمدة**:
   - type = نوع | value = قيمة | variable = متغير | constant = ثابت
   - declaration = تعريف | assignment = إسناد | initialization = تهيئة
   - expression = تعبير | statement = جملة | operator = معامل | operand = معامَل به
   - function = دالة | method = طريقة | receiver = مستقبِل | parameter = وسيط
   - argument = معطى | return = إرجاع
   - slice = شريحة | array = مصفوفة | map = خريطة | channel = قناة
   - struct = بنية | interface = واجهة | pointer = مؤشر | field = حقل
   - package = حزمة | module = وحدة | import = استيراد | export = تصدير
   - scope = نطاق | block = كتلة | keyword = كلمة مفتاحية | identifier = معرّف
   - literal = قيمة حرفية | zero value = القيمة الصفرية
   - compiler = المصرِّف | compile = تصريف | compile-time = وقت التصريف
   - runtime = وقت التشغيل | goroutine = goroutine (لاتينية)
   - concurrency = التزامن | parallel = التوازي | race = تسابق | deadlock = جمود
   - allocation = تخصيص | garbage collection = جمع النفايات
   - stack = المكدس | heap = الكومة | escape = هروب | bounds check = فحص الحدود
   - embedding = تضمين | generics = الأجناس العامة | type parameter = وسيط نوع
   - type argument = معطى نوع | constraint = قيد | instantiation = تجسيد
   - inference = استنتاج | reflection = الانعكاس | unsafe = unsafe (لاتينية)
   - copy = نسخ | comparison = مقارنة | conversion = تحويل
   - benchmark = قياس أداء | profiling = التنميط | cache = ذاكرة مؤقتة
   - integer = عدد صحيح | floating-point = عدد عشري | complex = عدد مركّب
   - string = نص | boolean = منطقي | bit = بت | byte = بايت
   - keyword arguments = وسائط مسمّاة (عند الحاجة)
6. **عند أول ذكر لمصطلح تقني مهم** ضع الأصل الإنجليزي بين قوسين: «الشرائح
   (slices)». لا تُكثر.
7. **لا إيموجي**، ولا إضافات أو حذف للمحتوى. الترجمة أمينة للمصدر.
8. حافظ على بنية Markdown/HTML صالحة تماماً، وعلى الأسطر الفارغة حول الكتل.

## الواجهة الأمامية (frontmatter)

- ترجم قيمة `title` إلى العربية.
- غيّر `lang: en` إلى `lang: ar`.
- لا تغيّر `slug` أو `group`.

## مسار الإخراج

- المصدر: `content-src/<group>/<slug>.md`
- المخرج: `content/<group>/<slug>.md` (الاسم نفسه)

## ملاحظة عن الملفات الكبيرة

إذا تجاوز الملف نحو 4000 كلمة، اكتب الترجمة على مرحلتين أو ثلاث:
1. اكتب الجزء الأول في ملف الإخراج عبر `write`.
2. اكتب الأجزاء التالية في ملفات مؤقتة `output.part2.md` وهكذا عبر `write`، ثم
   ادمجها: `cat output.part2.md >> output.md && rm output.part2.md` عبر bash.
لا تختصر ولا تحذف أي فقرة أبداً.
