const s="details",n="fundamentals",a="تفاصيل Go 101",p=JSON.parse('[{"depth":2,"id":"يمكن-استيراد-الحزمة-نفسها-أكثر-من-مرة-في-ملف-مصدري-واحد","text":"يمكن استيراد الحزمة نفسها أكثر من مرة في ملف مصدري واحد."},{"depth":2,"id":"يمكن-وضع-فرع-default-في-كتلتي-switch-وselect-قبل-جميع-فروع-case-أو-بعد-جميع-فروع-case-أو-بين-فروع-case","text":"يمكن وضع فرع default في كتلتي switch وselect قبل جميع فروع case أو بعد جميع فروع case أو بين فروع case."},{"depth":2,"id":"لا-يمكن-تكرار-تعبيرات-الحالات-الثابتة-العددية-في-كتلة-switch-لكن-يمكن-تكرار-التعبيرات-المنطقية","text":"لا يمكن تكرار تعبيرات الحالات الثابتة العددية في كتلة switch، لكن يمكن تكرار التعبيرات المنطقية."},{"depth":2,"id":"تقيم-تعبيرات-switch-في-كتلة-switch-دائما-كقيم-منمطة","text":"تُقيَّم تعبيرات switch في كتلة switch دائماً كقيم مُنمَّطة."},{"depth":2,"id":"تعبير-switch-الافتراضي-في-كتلة-switch-هو-القيمة-المنمطة-true-من-النوع-bool-المعرف-مسبقا","text":"تعبير switch الافتراضي في كتلة switch هو القيمة المُنمَّطة true من النوع bool المُعرَّف مسبقاً."},{"depth":2,"id":"أحيانا-يمكن-وضع-القوس-المفتوح-لكتلة-شيفرة-صريحة-في-السطر-التالي","text":"أحياناً، يمكن وضع القوس المفتوح { لكتلة شيفرة صريحة في السطر التالي."},{"depth":2,"id":"يجب-أن-تكون-بعض-كتل-فروع-case-صريحة","text":"يجب أن تكون بعض كتل فروع case صريحة."},{"depth":2,"id":"يمكن-لنداءات-الدوال-المؤجلة-المتداخلة-تعديل-قيم-نتائج-الإرجاع-لأعمق-دالة-محتوية-لها","text":"يمكن لنداءات الدوال المؤجَّلة المتداخلة تعديل قيم نتائج الإرجاع لأعمق دالة محتوية لها."},{"depth":2,"id":"قد-تكون-بعض-نداءات-recover-بلا-أثر","text":"قد تكون بعض نداءات recover بلا أثر."},{"depth":2,"id":"إنهاء-برنامج-بنداء-الدالة-osexit-وإنهاء-goroutine-بنداء-الدالة-runtimegoexit","text":"إنهاء برنامج بنداء الدالة os.Exit وإنهاء goroutine بنداء الدالة runtime.Goexit."},{"depth":2,"id":"أسبقية-معامل-الزيادة-ومعامل-النقصان-أدنى-من-أسبقية-معامل-إلغاء-الإشارة-ومعامل-أخذ-العنوان-amp-وهما-أدنى-من-أسبقية-معامل-اختيار-الخاصية-في-المحددات","text":"أسبقية معامل الزيادة ++ ومعامل النقصان -- أدنى من أسبقية معامل إلغاء الإشارة * ومعامل أخذ العنوان &amp;، وهما أدنى من أسبقية معامل اختيار الخاصية . في المحدِّدات."},{"depth":2,"id":"تعتمد-قاعدة-استنتاج-النوع-للمعامل-به-الأيسر-غير-المنمط-في-عملية-إزاحة-البتات-على-ما-إذا-كان-المعامل-به-الأيمن-ثابتا-أم-لا","text":"تعتمد قاعدة استنتاج النوع للمعامَل به الأيسر غير المُنمَّط في عملية إزاحة البتات على ما إذا كان المعامَل به الأيمن ثابتاً أم لا."},{"depth":2,"id":"يمكن-تحويل-قيم-نوعي-مؤشر-مختلفي-النوعين-الكامنين-إلى-بعضهما-بعضا-إذا-كان-النوعان-القاعديان-لنوعيهما-الكامنين-يتشاركان-النوع-الكامن-نفسه","text":"يمكن تحويل قيم نوعَي مؤشر مختلفَي النوعين الكامنين إلى بعضهما بعضاً إذا كان النوعان القاعديان لنوعيهما الكامنين يتشاركان النوع الكامن نفسه."},{"depth":2,"id":"قد-تكون-عناوين-قيم-مختلفة-صفرية-الحجم-متساوية-أو-غير-متساوية","text":"قد تكون عناوين قيم مختلفة صفرية الحجم متساوية أو غير متساوية."},{"depth":2,"id":"قد-يكون-النوع-القاعدي-لنوع-مؤشر-هو-نوع-المؤشر-نفسه","text":"قد يكون النوع القاعدي لنوع مؤشر هو نوع المؤشر نفسه."},{"depth":2,"id":"تفصيل-حول-اختصارات-المحددات","text":"تفصيل حول اختصارات المحدِّدات."},{"depth":2,"id":"يمكن-أحيانا-تبسيط-القيم-الحرفية-المركبة-المتداخلة","text":"يمكن أحياناً تبسيط القيم الحرفية المركّبة المتداخلة."},{"depth":2,"id":"في-بعض-السيناريوهات-لا-بأس-في-استخدام-مؤشرات-المصفوفات-كمصفوفات","text":"في بعض السيناريوهات، لا بأس في استخدام مؤشرات المصفوفات كمصفوفات."},{"depth":2,"id":"استرجاع-العناصر-من-خرائط-nil-لن-ينتج-panic-النتيجة-هي-قيمة-صفرية-للعنصر","text":"استرجاع العناصر من خرائط nil لن يُنتج panic. النتيجة هي قيمة صفرية للعنصر."},{"depth":2,"id":"حذف-مدخل-من-خريطة-nil-لن-ينتج-panic-إنها-عملية-بلا-أثر","text":"حذف مدخل من خريطة nil لن يُنتج panic. إنها عملية بلا أثر."},{"depth":2,"id":"قد-تشترك-شريحة-النتيجة-لنداء-الدالة-append-في-بعض-العناصر-مع-الشريحة-الأصلية-أو-لا-تشترك","text":"قد تشترك شريحة النتيجة لنداء الدالة append في بعض العناصر مع الشريحة الأصلية أو لا تشترك."},{"depth":2,"id":"قد-يكون-طول-شريحة-فرعية-أكبر-من-الشريحة-الأساسية-التي-اشتقت-منها","text":"قد يكون طول شريحة فرعية أكبر من الشريحة الأساسية التي اشتُقّت منها."},{"depth":2,"id":"اشتقاق-شريحة-فرعية-من-شريحة-nil-لا-بأس-به-إذا-كانت-جميع-الفهارس-المستخدمة-في-تعبير-الشريحة-الفرعية-صفرا-وشريحة-النتيجة-تكون-أيضا-شريحة-nil","text":"اشتقاق شريحة فرعية من شريحة nil لا بأس به إذا كانت جميع الفهارس المستخدمة في تعبير الشريحة الفرعية صفراً. وشريحة النتيجة تكون أيضاً شريحة nil."},{"depth":2,"id":"المرور-بـ-range-على-خرائط-nil-أو-شرائح-nil-لا-بأس-به-إنها-عملية-بلا-أثر","text":"المرور بـ range على خرائط nil أو شرائح nil لا بأس به، إنها عملية بلا أثر."},{"depth":2,"id":"المرور-بـ-range-على-مؤشر-مصفوفة-nil-لا-بأس-به-إذا-جرى-تجاهل-متغير-التكرار-الثاني-أو-حذفه","text":"المرور بـ range على مؤشر مصفوفة nil لا بأس به إذا جرى تجاهل متغير التكرار الثاني أو حذفه."},{"depth":2,"id":"يمكن-تعديل-طول-الشريحة-وسعتها-كل-على-حدة","text":"يمكن تعديل طول الشريحة وسعتها كلٌّ على حدة."},{"depth":2,"id":"يجب-أن-تكون-الفهارس-في-القيم-الحرفية-المركبة-للشرائح-والمصفوفات-ثوابت-وغير-سالبة","text":"يجب أن تكون الفهارس في القيم الحرفية المركّبة للشرائح والمصفوفات ثوابت وغير سالبة."},{"depth":2,"id":"لا-يمكن-تكرار-الفهارس-أو-المفاتيح-الثابتة-في-القيم-الحرفية-المركبة-للشرائحالمصفوفاتالخرائط","text":"لا يمكن تكرار الفهارس أو المفاتيح الثابتة في القيم الحرفية المركّبة للشرائح/المصفوفات/الخرائط."},{"depth":2,"id":"عناصر-المصفوفات-غير-القابلة-للعنونة-غير-قابلة-للعنونة-أيضا-لكن-عناصر-الشرائح-غير-القابلة-للعنونة-قابلة-للعنونة-دائما","text":"عناصر المصفوفات غير القابلة للعنونة غير قابلة للعنونة أيضاً، لكن عناصر الشرائح غير القابلة للعنونة قابلة للعنونة دائماً."},{"depth":2,"id":"لا-بأس-في-اشتقاق-شرائح-فرعية-من-شرائح-غير-قابلة-للعنونة-لكن-لا-يسمح-بذلك-من-مصفوفات-غير-قابلة-للعنونة","text":"لا بأس في اشتقاق شرائح فرعية من شرائح غير قابلة للعنونة، لكن لا يُسمح بذلك من مصفوفات غير قابلة للعنونة."},{"depth":2,"id":"وضع-مدخلات-يكون-فيها-nan-مفتاحا-في-خريطة-يشبه-وضع-المدخلات-في-ثقب-أسود","text":"وضع مدخلات يكون فيها NaN مفتاحاً في خريطة يشبه وضع المدخلات في ثقب أسود."},{"depth":2,"id":"قد-تكون-سعة-شريحة-النتيجة-لتحويل-من-نص-إلى-شريحة-byterune-أكبر-من-طول-شريحة-النتيجة","text":"قد تكون سعة شريحة النتيجة لتحويل من نص إلى شريحة byte/rune أكبر من طول شريحة النتيجة."},{"depth":2,"id":"بالنسبة-للشريحة-s-الحلقة-for-i-range-s-ليست-مكافئة-للحلقة-for-i-0-i-lt-lens-i","text":"بالنسبة للشريحة s، الحلقة for i = range s {...} ليست مكافئة للحلقة for i = 0; i &lt; len(s); i++ {...}."},{"depth":2,"id":"ترتيب-التكرار-على-الخرائط-غير-مضمون-أن-يبقى-نفسه-من-تكرار-إلى-الذي-يليه","text":"ترتيب التكرار على الخرائط غير مضمون أن يبقى نفسه من تكرار إلى الذي يليه."},{"depth":2,"id":"إذا-أنشئ-مدخل-خريطة-أثناء-تكرار-على-الخريطة-فقد-يكرر-على-ذلك-المدخل-أثناء-التكرار-أو-قد-يتخطى","text":"إذا أُنشئ مدخل خريطة أثناء تكرار على الخريطة، فقد يُكرَّر على ذلك المدخل أثناء التكرار أو قد يُتخطّى."},{"depth":2,"id":"لا-يمكن-لنداء-دالة-متعدد-النتائج-أن-يختلط-بتعبيرات-أخرى-عندما-يستخدم-النداء-كمصادر-في-إسناد-أو-كمعطيات-لنداء-دالة-آخر","text":"لا يمكن لنداء دالة متعدد النتائج أن يختلط بتعبيرات أخرى عندما يُستخدم النداء كمصادر في إسناد أو كمعطيات لنداء دالة آخر."},{"depth":2,"id":"تقيم-بعض-نداءات-الدوال-في-وقت-التصريف","text":"تُقيَّم بعض نداءات الدوال في وقت التصريف."},{"depth":2,"id":"تقابل-كل-طريقة-دالة-ضمنية","text":"تقابل كل طريقة دالة ضمنية."},{"depth":2,"id":"مقارنة-قيمتين-من-نوع-واجهة-لهما-النوع-الديناميكي-نفسه-غير-القابل-للمقارنة-تنتج-panic","text":"مقارنة قيمتين من نوع واجهة لهما النوع الديناميكي نفسه غير القابل للمقارنة تُنتج panic."},{"depth":2,"id":"يمكن-استخدام-تأكيدات-النوع-لتحويل-قيمة-من-نوع-واجهة-إلى-نوع-واجهة-آخر-حتى-لو-لم-يكن-نوع-الواجهة-الأول-منفذا-لنوع-الواجهة-الثاني","text":"يمكن استخدام تأكيدات النوع لتحويل قيمة من نوع واجهة إلى نوع واجهة آخر، حتى لو لم يكن نوع الواجهة الأول مُنفِّذاً لنوع الواجهة الثاني."},{"depth":2,"id":"وجود-النتيجة-الثانية-الاختيارية-لتأكيد-نوع-فاشل-من-عدمه-سيؤثر-على-سلوك-تأكيد-النوع","text":"وجود النتيجة الثانية الاختيارية لتأكيد نوع فاشل من عدمه سيؤثر على سلوك تأكيد النوع."},{"depth":2,"id":"حول-تأكيدات-التحويل-إلى-واجهة-المستحيلة-التي-يمكن-كشفها-في-وقت-التصريف","text":"حول تأكيدات التحويل إلى واجهة المستحيلة التي يمكن كشفها في وقت التصريف."},{"depth":2,"id":"قيمتا-error-المعادتان-من-نداءي-errorsnew-بالمعطى-نفسه-غير-متساويتين","text":"قيمتا error المُعادتان من نداءَي errors.New بالمعطى نفسه غير متساويتين."},{"depth":2,"id":"القنوات-المستقبلة-فقط-لا-يمكن-إغلاقها","text":"القنوات المستقبِلة فقط لا يمكن إغلاقها."},{"depth":2,"id":"إرسال-قيمة-إلى-قناة-مغلقة-ينظر-إليه-كعملية-غير-حاجبة-وهذه-العملية-تسبب-panic","text":"إرسال قيمة إلى قناة مغلقة يُنظر إليه كعملية غير حاجبة، وهذه العملية تُسبّب panic."},{"depth":2,"id":"يمكن-تعريف-الأنواع-داخل-أجسام-الدوال","text":"يمكن تعريف الأنواع داخل أجسام الدوال."},{"depth":2,"id":"بالنسبة-للمصرف-القياسي-قد-تعامل-الحقول-صفرية-الحجم-في-بنية-كقيمة-بحجم-بايت-واحد","text":"بالنسبة للمصرِّف القياسي، قد تُعامَل الحقول صفرية الحجم في بنية كقيمة بحجم بايت واحد."},{"depth":2,"id":"nan-nan-و-inf-inf","text":"NaN != NaN، و Inf == Inf."},{"depth":2,"id":"أسماء-الطرق-وحقول-البنى-غير-المصدرة-من-حزم-مختلفة-تنظر-إليها-كأسماء-مختلفة","text":"أسماء الطرق وحقول البنى غير المُصدَّرة من حزم مختلفة تُنظر إليها كأسماء مختلفة."},{"depth":2,"id":"في-مقارنات-قيم-البنى-ستتجاهل-الحقول-الفارغة","text":"في مقارنات قيم البنى، ستُتجاهل الحقول الفارغة."},{"depth":2,"id":"تلزم-الأقواس-في-عدة-سيناريوهات-نادرة-ليجري-تصريف-الشيفرة-بنجاح","text":"تلزم الأقواس في عدة سيناريوهات نادرة ليجري تصريف الشيفرة بنجاح."},{"depth":2,"id":"فيضان-المكدس-ليس-panic","text":"فيضان المكدس ليس panic."},{"depth":2,"id":"بعض-ترتيبات-تقييم-التعبيرات-في-go-تعتمد-على-تنفيذ-المصرف","text":"بعض ترتيبات تقييم التعبيرات في Go تعتمد على تنفيذ المصرِّف."},{"depth":2,"id":"قد-تختلف-نتائج-reflectdeepequalx-y-وx-y","text":"قد تختلف نتائج reflect.DeepEqual(x, y) وx == y."},{"depth":2,"id":"تعيد-الطريقة-reflectvaluebytes-قيمة-byte-وقد-لا-يكون-نوع-عنصرها-byte-هو-نفسه-نوع-قيمة-الشريحة-go-التي-يمثلها-وسيط-المستقبل","text":"تعيد الطريقة reflect.Value.Bytes() قيمة []byte، وقد لا يكون نوع عنصرها، byte، هو نفسه نوع قيمة الشريحة Go التي يمثلها وسيط المستقبِل."},{"depth":2,"id":"ينبغي-أن-نستخدم-osisnotexisterr-بدلا-من-err-oserrnotexist-للتحقق-من-وجود-ملف-أم-لا","text":"ينبغي أن نستخدم os.IsNotExist(err) بدلاً من err == os.ErrNotExist للتحقق من وجود ملف أم لا."},{"depth":2,"id":"تعامل-الحزمة-القياسية-flag-الأعلام-المنطقية-للأوامر-بشكل-مختلف-عن-أعلام-الأعداد-الصحيحة-والنصوص","text":"تعامل الحزمة القياسية flag الأعلام المنطقية للأوامر بشكل مختلف عن أعلام الأعداد الصحيحة والنصوص."},{"depth":2,"id":"تدعم-دوال-spfpprintf-المعطيات-الموضعية","text":"تدعم دوال [Sp|Fp|P]rintf المعطيات الموضعية."}]'),l=`<p>الفهرس:</p>
<ul>
<li>تفاصيل متعلقة بحزم الشيفرة: - <a href="#import-package-multiple-times">يمكن استيراد الحزمة نفسها أكثر من مرة في ملف مصدري واحد.</a></li>
<li>تفاصيل متعلقة بالتحكم في سير التنفيذ: - <a href="#default-branch-position">يمكن وضع فرع <code>default</code> في كتلتي <code>switch</code> و<code>select</code> قبل جميع فروع <code>case</code> أو بعد جميع فروع <code>case</code> أو بين فروع <code>case</code>.</a></li>
<li><a href="#constant-case-expressions">لا يمكن تكرار تعبيرات الحالات الثابتة العددية في كتلة <code>switch</code>، لكن يمكن تكرار التعبيرات المنطقية.</a></li>
<li><a href="#switch-expressions-are-typed">تُقيَّم تعبيرات switch في كتلة <code>switch</code> دائماً كقيم مُنمَّطة.</a></li>
<li><a href="#default-switch-expression-value">تعبير switch الافتراضي في كتلة <code>switch</code> هو القيمة المُنمَّطة <code>true</code> من النوع <code>bool</code> المُعرَّف مسبقاً.</a></li>
<li><a href="#open-brace-on-the-next-line">أحياناً، يمكن وضع القوس المفتوح <code>{</code> لكتلة شيفرة صريحة في السطر التالي.</a></li>
<li><a href="#some-case-branch-blocks-must-be-explicit">يجب أن تكون بعض كتل فروع <code>case</code> صريحة.</a></li>
<li><a href="#defer-modify-results">يمكن لنداءات الدوال المؤجَّلة المتداخلة تعديل قيم نتائج الإرجاع للدوال المحتوية.</a></li>
<li><a href="#no-op-recover-calls">قد تكون بعض نداءات <code>recover</code> بلا أثر.</a></li>
<li><a href="#os-exit-runtime-goexit">إنهاء برنامج بنداء الدالة <code>os.Exit</code> وإنهاء goroutine بنداء الدالة <code>runtime.Goexit</code></a>.</li>
<li>تفاصيل متعلقة بالمعاملات: - <a href="#some-operator-precedence">أسبقية معامل الزيادة <code>++</code> ومعامل النقصان <code>--</code> أدنى من أسبقية معامل إلغاء الإشارة <code>*</code> ومعامل أخذ العنوان <code>&amp;</code>، وهما أدنى من أسبقية معامل اختيار الخاصية <code>.</code> في المحدِّدات.</a></li>
<li><a href="#type-deduction-in-bit-shift">تعتمد قاعدة استنتاج النوع للمعامَل به الأيسر غير المُنمَّط في عملية إزاحة البتات على ما إذا كان المعامَل به الأيمن ثابتاً أم لا.</a></li>
<li>تفاصيل متعلقة بالمؤشرات: - <a href="#conversion-of-pointers-with-different-underlying-types">يمكن تحويل قيم نوعَي مؤشر مختلفَي النوعين الكامنين إلى بعضهما بعضاً إذا كان النوعان القاعديان لنوعيهما الكامنين يتشاركان النوع الكامن نفسه.</a></li>
<li><a href="#addresses-of-zeor-sized-values">قد تكون عناوين قيم مختلفة صفرية الحجم متساوية أو غير متساوية.</a></li>
<li><a href="#self-based-pointer-type">قد يكون النوع القاعدي لنوع مؤشر هو نوع المؤشر نفسه.</a></li>
<li><a href="#pointer-selector-shorthands">تفصيل حول اختصارات المحدِّدات.</a></li>
<li>تفاصيل متعلقة بالحاويات: - <a href="#composite-literal-simplification">يمكن أحياناً تبسيط القيم الحرفية المركّبة المتداخلة.</a></li>
<li><a href="#use-pointer-as-array">في بعض السيناريوهات، لا بأس في استخدام مؤشرات المصفوفات كمصفوفات.</a></li>
<li><a href="#nil-map-element-retrieving">استرجاع العناصر من خرائط <code>nil</code> لن يُنتج panic. النتيجة هي قيمة صفرية للعنصر.</a></li>
<li><a href="#nil-map-element--deletion">حذف مدخل من خريطة <code>nil</code> لن يُنتج panic. إنها عملية بلا أثر.</a></li>
<li><a href="#append-slice-elements">قد تشترك شريحة النتيجة لنداء الدالة <code>append</code> في بعض العناصر مع الشريحة الأصلية أو لا تشترك.</a></li>
<li><a href="#subslice">قد يكون طول شريحة فرعية أكبر من الشريحة الأساسية التي اشتُقّت منها.</a></li>
<li><a href="#derive-from-nil-slice">اشتقاق شريحة فرعية من شريحة <code>nil</code> لا بأس به إذا كانت جميع الفهارس المستخدمة في تعبير الشريحة الفرعية صفراً. وشريحة النتيجة تكون أيضاً شريحة <code>nil</code>.</a></li>
<li><a href="#range-over-nil-map-and-slice">المرور بـ range على خرائط <code>nil</code> أو شرائح <code>nil</code> لا بأس به، إنها عملية بلا أثر.</a></li>
<li><a href="#range-over-nil-array-pointer">المرور بـ range على مؤشر مصفوفة <code>nil</code> لا بأس به إذا جرى تجاهل متغير التكرار الثاني أو حذفه.</a></li>
<li><a href="#modify-slice-length-and-capacity-separately">يمكن تعديل طول الشريحة وسعتها كلٌّ على حدة.</a></li>
<li><a href="#indexes-in-composite-literals">يجب أن تكون الفهارس في القيم الحرفية المركّبة للشرائح والمصفوفات ثوابت وغير سالبة.</a></li>
<li><a href="#constant-keys-in-composite-literals">لا يمكن تكرار الفهارس أو المفاتيح الثابتة في القيم الحرفية المركّبة للشرائح/المصفوفات/الخرائط.</a></li>
<li><a href="#array-slice-element-addressability">عناصر المصفوفات غير القابلة للعنونة غير قابلة للعنونة أيضاً، لكن عناصر الشرائح غير القابلة للعنونة قابلة للعنونة دائماً.</a></li>
<li><a href="#array-slice-derivable">لا بأس في اشتقاق شرائح فرعية من شرائح غير قابلة للعنونة، لكن لا يُسمح بذلك من مصفوفات غير قابلة للعنونة. لا بأس في أخذ عناوين عناصر الشرائح غير القابلة للعنونة، لكن لا يُسمح بذلك لعناصر المصفوفات غير القابلة للعنونة.</a></li>
<li><a href="#nan-as-map-keys">وضع مدخلات يكون فيها <code>NaN</code> مفتاحاً في خريطة يشبه وضع المدخلات في ثقب أسود.</a></li>
<li><a href="#capacity-of-slice-from-string">قد تكون سعة شريحة النتيجة لتحويل من نص إلى شريحة byte/rune أكبر من طول شريحة النتيجة.</a></li>
<li><a href="#different-loops">بالنسبة للشريحة <code>s</code>، الحلقة <code>for i = range s {...}</code> ليست مكافئة للحلقة <code>for i = 0; i &lt; len(s); i++ {...}</code>.</a></li>
<li><a href="#map-entry-iteration">ترتيب التكرار على الخرائط غير مضمون أن يبقى نفسه من تكرار إلى الذي يليه.</a></li>
<li><a href="#create-entry-in-map-entry-iteration">إذا أُنشئ مدخل خريطة أثناء تكرار على الخريطة، فقد يُكرَّر على ذلك المدخل أثناء التكرار أو قد يُتخطّى.</a></li>
<li>تفاصيل متعلقة بالدوال والطرق: - <a href="#call-as-expression">لا يمكن لنداء دالة متعدد النتائج أن يختلط بتعبيرات أخرى عندما يُستخدم النداء كمصادر في إسناد أو كمعطيات لنداء دالة آخر.</a></li>
<li><a href="#compile-time-evaluated-calls">تُقيَّم بعض نداءات الدوال في وقت التصريف.</a></li>
<li><a href="#method-as-function">تقابل كل طريقة دالة ضمنية.</a></li>
<li>تفاصيل متعلقة بالواجهات: - <a href="#comparison-interfaces-may-panic">مقارنة قيمتين من نوع واجهة لهما النوع الديناميكي نفسه غير القابل للمقارنة تُنتج panic.</a></li>
<li><a href="#type-assertion-to-interface-type">يمكن استخدام تأكيدات النوع لتحويل قيمة من نوع واجهة إلى نوع واجهة آخر، حتى لو لم يكن نوع الواجهة الأول مُنفِّذاً لنوع الواجهة الثاني.</a></li>
<li><a href="#failed-type-assertion-may-panic">وجود النتيجة الثانية الاختيارية لتأكيد نوع فاشل من عدمه سيؤثر على سلوك تأكيد النوع.</a></li>
<li><a href="#impossible-to-interface-assertion">حول تأكيدات التحويل إلى واجهة المستحيلة التي يمكن كشفها في وقت التصريف.</a></li>
<li><a href="#errors-new-different-returns">قيمتا <code>error</code> المُعادتان من نداءَي <code>errors.New</code> بالمعطى نفسه غير متساويتين.</a></li>
<li>تفاصيل متعلقة بالقنوات: - <a href="#receive-only-channel-canot-be-closed">القنوات المستقبِلة فقط لا يمكن إغلاقها.</a></li>
<li><a href="#send-to-closed-channel-is-non-blocking">إرسال قيمة إلى قناة مغلقة يُنظر إليه كعملية غير حاجبة، وهذه العملية تُسبّب panic.</a></li>
<li>تفاصيل إضافية متعلقة بالأنواع والقيم: - <a href="#local-type-declaration">يمكن تعريف الأنواع داخل أجسام الدوال.</a></li>
<li><a href="#final-zero-size-field">بالنسبة للمصرِّف القياسي، قد تُعامَل الحقول صفرية الحجم في بنية كقيمة بحجم بايت واحد.</a></li>
<li><a href="#nan-inf">NaN != NaN، و Inf == Inf.</a></li>
<li><a href="#non-exported-names-from-different-packages">أسماء الطرق وحقول البنى غير المُصدَّرة من حزم مختلفة تُنظر إليها كأسماء مختلفة.</a></li>
<li><a href="#blank-fields-are-ignored-in-comparisons">في مقارنات قيم البنى، ستُتجاهل الحقول الفارغة.</a></li>
<li>متفرقات: - <a href="#sometimes-parentheses-are-required">تلزم الأقواس في عدة سيناريوهات نادرة ليجري تصريف الشيفرة بنجاح.</a></li>
<li><a href="#stack-overflow-is-unrecoverable">فيضان المكدس غير قابل للاستعادة.</a></li>
<li><a href="#some-evaluation-order-are-compiler-dependent">بعض ترتيبات تقييم التعبيرات في Go تعتمد على تنفيذ المصرِّف.</a></li>
<li>تفاصيل متعلقة بالحزم القياسية: - <a href="#reflect-deep-equal">قد تختلف نتائج <code>reflect.DeepEqual(x, y)</code> و<code>x == y</code>.</a></li>
<li><a href="#reflect-value-bytes">تعيد الطريقة <code>reflect.Value.Bytes()</code> قيمة <code>[]byte</code>، وقد لا يكون نوع عنصرها، <code>byte</code>، هو نفسه نوع قيمة الشريحة Go التي يمثلها وسيط المستقبِل.</a></li>
<li><a href="#check-file-existent">ينبغي أن نستخدم <code>os.IsNotExist(err)</code> بدلاً من <code>err == os.ErrNotExist</code> للتحقق من وجود ملف أم لا.</a></li>
<li><a href="#boolean-flag">تعامل الحزمة القياسية <code>flag</code> الأعلام المنطقية للأوامر بشكل مختلف عن أعلام الأعداد الصحيحة والنصوص.</a></li>
<li><a href="#printf-positional-arguments"><code>[Sp|Fp|P]rintf</code> تدعم دوالها المعطيات الموضعية.</a></li>
</ul>
<h2 id="يمكن-استيراد-الحزمة-نفسها-أكثر-من-مرة-في-ملف-مصدري-واحد">يمكن استيراد الحزمة نفسها أكثر من مرة في ملف مصدري واحد.</h2>
<p>يمكن لملف Go مصدري أن يستورد الحزمة نفسها عدة مرات، لكن يجب أن تكون أسماء الاستيراد مختلفة. وتشير عمليات استيراد الحزمة نفسها هذه إلى نسخة الحزمة ذاتها.</p>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;io&quot;</span>
<span class="hljs-keyword">import</span> inout <span class="hljs-string">&quot;io&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(&amp;inout.EOF == &amp;io.EOF) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="يمكن-وضع-فرع-default-في-كتلتي-switch-وselect-قبل-جميع-فروع-case-أو-بعد-جميع-فروع-case-أو-بين-فروع-case">يمكن وضع فرع <code>default</code> في كتلتي <code>switch</code> و<code>select</code> قبل جميع فروع <code>case</code> أو بعد جميع فروع <code>case</code> أو بين فروع <code>case</code>.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
	<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
	<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
	}

	<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
	<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
	}

	<span class="hljs-keyword">switch</span> n := rand.Intn(<span class="hljs-number">3</span>); n {
	<span class="hljs-keyword">case</span> <span class="hljs-number">0</span>: fmt.Println(<span class="hljs-string">&quot;n == 0&quot;</span>)
	<span class="hljs-keyword">default</span>: fmt.Println(<span class="hljs-string">&quot;n == 2&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-number">1</span>: fmt.Println(<span class="hljs-string">&quot;n == 1&quot;</span>)
	}

	<span class="hljs-keyword">var</span> x, y <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>

	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-x:
	<span class="hljs-keyword">case</span> y &lt;- <span class="hljs-number">1</span>:
	<span class="hljs-keyword">default</span>:
	}

	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-x:
	<span class="hljs-keyword">default</span>:
	<span class="hljs-keyword">case</span> y &lt;- <span class="hljs-number">1</span>:
	}

	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">default</span>:
	<span class="hljs-keyword">case</span> &lt;-x:
	<span class="hljs-keyword">case</span> y &lt;- <span class="hljs-number">1</span>:
	}
</code></pre>
<h2 id="لا-يمكن-تكرار-تعبيرات-الحالات-الثابتة-العددية-في-كتلة-switch-لكن-يمكن-تكرار-التعبيرات-المنطقية">لا يمكن تكرار تعبيرات الحالات الثابتة العددية في كتلة <code>switch</code>، لكن يمكن تكرار التعبيرات المنطقية.</h2>
<p>مثلاً، يفشل البرنامج التالي في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> <span class="hljs-number">123</span> {
	<span class="hljs-keyword">case</span> <span class="hljs-number">123</span>:
	<span class="hljs-keyword">case</span> <span class="hljs-number">123</span>: <span class="hljs-comment">// خطأ: حالة مكررة</span>
	}
}
</code></pre>
<p>لكن البرنامج التالي يُصرَّف بنجاح.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> <span class="hljs-literal">false</span> {
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>:
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>:
	}
}
</code></pre>
<p>للاطلاع على الأسباب، يرجى قراءة <a href="https://github.com/golang/go/issues/28357">هذه المسألة</a>. هذا السلوك يعتمد على المصرِّف. في الواقع، لا يسمح مصرِّف Go القياسي أيضاً بتكرار تعبيرات حالات النصوص، لكن gccgo يسمح بذلك.</p>
<h2 id="تقيم-تعبيرات-switch-في-كتلة-switch-دائما-كقيم-منمطة">تُقيَّم تعبيرات switch في كتلة <code>switch</code> دائماً كقيم مُنمَّطة.</h2>
<p>مثلاً، يُنظر إلى تعبير switch وهو <code>123</code> في كتلة <code>switch</code> التالية كقيمة من النوع <code>int</code> بدلاً من عدد صحيح غير مُنمَّط. لذا يفشل البرنامج التالي في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> <span class="hljs-number">123</span> {
	<span class="hljs-keyword">case</span> <span class="hljs-type">int64</span>(<span class="hljs-number">123</span>):  <span class="hljs-comment">// خطأ: أنواع غير متوافقة</span>
	<span class="hljs-keyword">case</span> <span class="hljs-type">uint32</span>(<span class="hljs-number">789</span>): <span class="hljs-comment">// خطأ: أنواع غير متوافقة</span>
	}
}
</code></pre>
<h2 id="تعبير-switch-الافتراضي-في-كتلة-switch-هو-القيمة-المنمطة-true-من-النوع-bool-المعرف-مسبقا">تعبير switch الافتراضي في كتلة <code>switch</code> هو القيمة المُنمَّطة <code>true</code> من النوع <code>bool</code> المُعرَّف مسبقاً.</h2>
<p>مثلاً، سيطبع البرنامج التالي <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> { <span class="hljs-comment">// &lt;=&gt; switch true {</span>
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>:  fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
}
</code></pre>
<h2 id="أحيانا-يمكن-وضع-القوس-المفتوح-لكتلة-شيفرة-صريحة-في-السطر-التالي">أحياناً، يمكن وضع القوس المفتوح <code>{</code> لكتلة شيفرة صريحة في السطر التالي.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> i = <span class="hljs-number">0</span>
Outer:
	<span class="hljs-keyword">for</span>
	{ %% لا بأس به في السطر التالي
		<span class="hljs-keyword">switch</span>
		{ %% لا بأس به في السطر التالي
		<span class="hljs-keyword">case</span> i == <span class="hljs-number">5</span>:
			<span class="hljs-keyword">break</span> Outer
		<span class="hljs-keyword">default</span>:
			i++
		}
	}
}
</code></pre>
<p>ما النتيجة التي سيطبعها البرنامج التالي؟ <code>true</code> أم <code>false</code>؟ الجواب هو <code>true</code>. يرجى قراءة <a href="/article/fundamentals/line-break-rules">قواعد فواصل الأسطر في Go</a> للأسباب.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">False</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> False()
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>:  fmt.Println(<span class="hljs-string">&quot;true&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: fmt.Println(<span class="hljs-string">&quot;false&quot;</span>)
	}
}
</code></pre>
<h2 id="يجب-أن-تكون-بعض-كتل-فروع-case-صريحة">يجب أن تكون بعض كتل فروع <code>case</code> صريحة.</h2>
<p>مثلاً، يفشل البرنامج التالي في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">(n, m <span class="hljs-type">int</span>)</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">switch</span> n {
	<span class="hljs-keyword">case</span> <span class="hljs-number">123</span>:
		<span class="hljs-keyword">if</span> m &gt; <span class="hljs-number">0</span> {
			<span class="hljs-keyword">goto</span> End
		}
		r++

		End: <span class="hljs-comment">// خطأ صياغي: جملة مفقودة بعد التسمية</span>
	<span class="hljs-keyword">default</span>:
		r = <span class="hljs-number">1</span>
	}
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>لكي يُصرَّف بنجاح، يجب أن تكون كتلة شيفرة فرع <code>case</code> صريحة:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">(n, m <span class="hljs-type">int</span>)</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">switch</span> n {
	<span class="hljs-keyword">case</span> <span class="hljs-number">123</span>: {
		<span class="hljs-keyword">if</span> m &gt; <span class="hljs-number">0</span> {
			<span class="hljs-keyword">goto</span> End
		}
		r++

		End:
	}
	<span class="hljs-keyword">default</span>:
		r = <span class="hljs-number">1</span>
	}
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>بدلاً من ذلك، يمكننا إضافة فاصلة منقوطة بعد تعريف التسمية <code>End:</code>:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">(n, m <span class="hljs-type">int</span>)</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">switch</span> n {
	<span class="hljs-keyword">case</span> <span class="hljs-number">123</span>:
		<span class="hljs-keyword">if</span> m &gt; <span class="hljs-number">0</span> {
			<span class="hljs-keyword">goto</span> End
		}
		r++

		End:;
	<span class="hljs-keyword">default</span>:
		r = <span class="hljs-number">1</span>
	}
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>يرجى قراءة <a href="/article/fundamentals/line-break-rules">قواعد فواصل الأسطر في Go</a> للأسباب.</p>
<h2 id="يمكن-لنداءات-الدوال-المؤجلة-المتداخلة-تعديل-قيم-نتائج-الإرجاع-لأعمق-دالة-محتوية-لها">يمكن لنداءات الدوال المؤجَّلة المتداخلة تعديل قيم نتائج الإرجاع لأعمق دالة محتوية لها.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">F</span><span class="hljs-params">()</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		r = <span class="hljs-number">789</span>
	}()

	<span class="hljs-keyword">return</span> <span class="hljs-number">123</span> <span class="hljs-comment">// &lt;=&gt; r = 123; return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(F()) <span class="hljs-comment">// 789</span>
}
</code></pre>
<h2 id="قد-تكون-بعض-نداءات-recover-بلا-أثر">قد تكون بعض نداءات <code>recover</code> بلا أثر.</h2>
<p>ينبغي أن نستدعي الدالة <code>recover</code> في الأماكن الصحيحة. يرجى قراءة <a href="/article/fundamentals/panic-and-recover-more">الأماكن الصحيحة لاستدعاء الدالة المدمجة <code>recover</code></a> للتفاصيل.</p>
<h2 id="إنهاء-برنامج-بنداء-الدالة-osexit-وإنهاء-goroutine-بنداء-الدالة-runtimegoexit">إنهاء برنامج بنداء الدالة <code>os.Exit</code> وإنهاء goroutine بنداء الدالة <code>runtime.Goexit</code>.</h2>
<p>يمكننا إنهاء برنامج من أي دالة بنداء الدالة <code>os.Exit</code>. يأخذ نداء الدالة <code>os.Exit</code> رمزاً من النوع <code>int</code> كمعطى ويعيد الرمز إلى نظام التشغيل.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-comment">// exit-example.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;os&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;time&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		time.Sleep(time.Second)
		os.Exit(<span class="hljs-number">1</span>)
	}()
	<span class="hljs-keyword">select</span>{}
}
</code></pre>
<p>شغّله:</p>
<pre><code>
$ go run a.go
exit status 1
$ echo $?
1
</code></pre>
<p>يمكننا إنهاء goroutine بنداء الدالة <code>runtime.Goexit</code>. لا تملك الدالة <code>runtime.Goexit</code> أي وسائط.</p>
<p>في المثال التالي، لن تُطبع كلمة <code>Java</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;runtime&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {c &lt;- <span class="hljs-number">1</span>}()
		<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;Go&quot;</span>)
		<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">defer</span> fmt.Println(<span class="hljs-string">&quot;C&quot;</span>)
			runtime.Goexit()
		}()
		fmt.Println(<span class="hljs-string">&quot;Java&quot;</span>)
	}()
	&lt;-c
}
</code></pre>
<h2 id="أسبقية-معامل-الزيادة-ومعامل-النقصان-أدنى-من-أسبقية-معامل-إلغاء-الإشارة-ومعامل-أخذ-العنوان-amp-وهما-أدنى-من-أسبقية-معامل-اختيار-الخاصية-في-المحددات">أسبقية معامل الزيادة <code>++</code> ومعامل النقصان <code>--</code> أدنى من أسبقية معامل إلغاء الإشارة <code>*</code> ومعامل أخذ العنوان <code>&amp;</code>، وهما أدنى من أسبقية معامل اختيار الخاصية <code>.</code> في المحدِّدات.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
	y *<span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	p := &amp;t.x <span class="hljs-comment">// &lt;=&gt; p := &amp;(t.x)</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, p) <span class="hljs-comment">// *int</span>

	*p++ <span class="hljs-comment">// &lt;=&gt; (*p)++</span>
	*p-- <span class="hljs-comment">// &lt;=&gt; (*p)--</span>

	t.y = p
	a := *t.y <span class="hljs-comment">// &lt;=&gt; *(t.y)</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, a) <span class="hljs-comment">// int</span>
}
</code></pre>
<h2 id="تعتمد-قاعدة-استنتاج-النوع-للمعامل-به-الأيسر-غير-المنمط-في-عملية-إزاحة-البتات-على-ما-إذا-كان-المعامل-به-الأيمن-ثابتا-أم-لا">تعتمد قاعدة استنتاج النوع للمعامَل به الأيسر غير المُنمَّط في عملية إزاحة البتات على ما إذا كان المعامَل به الأيمن ثابتاً أم لا.</h2>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
}

<span class="hljs-keyword">const</span> M  = <span class="hljs-number">2</span>
<span class="hljs-comment">// يُصرَّف بنجاح. يُستنتج أن 1.0 قيمة من النوع int.</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-number">1.0</span> &lt;&lt; M

<span class="hljs-keyword">var</span> N = <span class="hljs-number">2</span>
<span class="hljs-comment">// يفشل في التصريف. يُستنتج أن 1.0 قيمة من النوع float64.</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-number">1.0</span> &lt;&lt; N
</code></pre>
<p>يرجى قراءة <a href="/article/fundamentals/operators#bitwise-shift-left-operand-type-deduction">هذا المقال</a> للأسباب.</p>
<h2 id="يمكن-تحويل-قيم-نوعي-مؤشر-مختلفي-النوعين-الكامنين-إلى-بعضهما-بعضا-إذا-كان-النوعان-القاعديان-لنوعيهما-الكامنين-يتشاركان-النوع-الكامن-نفسه">يمكن تحويل قيم نوعَي مؤشر مختلفَي النوعين الكامنين إلى بعضهما بعضاً إذا كان النوعان القاعديان لنوعيهما الكامنين يتشاركان النوع الكامن نفسه.</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int64</span>
<span class="hljs-keyword">type</span> Ta    *<span class="hljs-type">int64</span>
<span class="hljs-keyword">type</span> Tb    *MyInt

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a Ta
	<span class="hljs-keyword">var</span> b Tb

	<span class="hljs-comment">// التحويل المباشر غير مسموح به.</span>
	<span class="hljs-comment">//a = Ta(b) // خطأ</span>

	<span class="hljs-comment">// لكن التحويل غير المباشر ممكن.</span>
	y := (*MyInt)(b)
	x := (*<span class="hljs-type">int64</span>)(y)
	a = x           <span class="hljs-comment">// &lt;=&gt; السطر التالي</span>
	a = (*<span class="hljs-type">int64</span>)(y) <span class="hljs-comment">// &lt;=&gt; السطر التالي</span>
	a = (*<span class="hljs-type">int64</span>)((*MyInt)(b))
	_ = a
}
</code></pre>
<h2 id="قد-تكون-عناوين-قيم-مختلفة-صفرية-الحجم-متساوية-أو-غير-متساوية">قد تكون عناوين قيم مختلفة صفرية الحجم متساوية أو غير متساوية.</h2>
<p>ما إذا كان عنوانا قيمتين صفريتي الحجم متساويين أم لا يعتمد على المصرِّف وإصدار المصرِّف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := <span class="hljs-keyword">struct</span>{}{}
	b := <span class="hljs-keyword">struct</span>{}{}
	x := <span class="hljs-keyword">struct</span>{}{}
	y := <span class="hljs-keyword">struct</span>{}{}
	m := [<span class="hljs-number">10</span>]<span class="hljs-keyword">struct</span>{}{}
	n := [<span class="hljs-number">10</span>]<span class="hljs-keyword">struct</span>{}{}
	o := [<span class="hljs-number">10</span>]<span class="hljs-keyword">struct</span>{}{}
	p := [<span class="hljs-number">10</span>]<span class="hljs-keyword">struct</span>{}{}

	fmt.Println(&amp;x, &amp;y, &amp;o, &amp;p)

	<span class="hljs-comment">// بالنسبة لمصرِّف Go القياسي (1.25.n)،</span>
	<span class="hljs-comment">// تهرب x و y و o و p إلى الكومة، لكن</span>
	<span class="hljs-comment">// تُخصَّص a و b و m و n على المكدس.</span>

	fmt.Println(&amp;a == &amp;b) <span class="hljs-comment">// false</span>
	fmt.Println(&amp;x == &amp;y) <span class="hljs-comment">// true</span>
	fmt.Println(&amp;a == &amp;x) <span class="hljs-comment">// false</span>

	fmt.Println(&amp;m == &amp;n) <span class="hljs-comment">// false</span>
	fmt.Println(&amp;o == &amp;p) <span class="hljs-comment">// true</span>
	fmt.Println(&amp;n == &amp;p) <span class="hljs-comment">// false</span>
}
</code></pre>
<p>المخرجات المشار إليها في الشيفرة أعلاه تخص مصرِّف Go القياسي 1.25.n.</p>
<h2 id="قد-يكون-النوع-القاعدي-لنوع-مؤشر-هو-نوع-المؤشر-نفسه">قد يكون النوع القاعدي لنوع مؤشر هو نوع المؤشر نفسه.</h2>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> P *P
	<span class="hljs-keyword">var</span> p P
	p = &amp;p
	p = **************p
}
</code></pre>
<p>وبالمثل،</p>
<ul>
<li>يمكن أن يكون نوع عنصر نوع شريحة هو نوع الشريحة نفسه،</li>
<li>ويمكن أن يكون نوع عنصر نوع خريطة هو نوع الخريطة نفسه،</li>
<li>ويمكن أن يكون نوع عنصر نوع قناة هو نوع القناة نفسه،</li>
<li>ويمكن أن يكون نوعا المعطى والنتيجة لنوع دالة هو نوع الدالة نفسه.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> S []S
	<span class="hljs-keyword">type</span> M <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]M
	<span class="hljs-keyword">type</span> C <span class="hljs-keyword">chan</span> C
	<span class="hljs-keyword">type</span> F <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(F)</span></span> F

	s := S{<span class="hljs-number">0</span>:<span class="hljs-literal">nil</span>}
	s[<span class="hljs-number">0</span>] = s
	m := M{<span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-literal">nil</span>}
	m[<span class="hljs-string">&quot;Go&quot;</span>] = m
	c := <span class="hljs-built_in">make</span>(C, <span class="hljs-number">3</span>)
	c &lt;- c; c &lt;- c; c &lt;- c
	<span class="hljs-keyword">var</span> f F
	f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(F)</span></span>F {<span class="hljs-keyword">return</span> f}

	_ = s[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]
	_ = m[<span class="hljs-string">&quot;Go&quot;</span>][<span class="hljs-string">&quot;Go&quot;</span>][<span class="hljs-string">&quot;Go&quot;</span>][<span class="hljs-string">&quot;Go&quot;</span>]
	&lt;-&lt;-&lt;-c
	f(f(f(f(f))))
}
</code></pre>
<h2 id="تفصيل-حول-اختصارات-المحددات">تفصيل حول اختصارات المحدِّدات.</h2>
<p>بالنسبة لقيمة مؤشر، سواء كان نوعها مسمّى أم لا، إذا كان النوع القاعدي لنوعها (نوع المؤشر) نوع بنية، فيمكننا عندئذٍ اختيار حقول قيمة البنية المشار إليها بواسطة قيمة المؤشر من خلال قيمة المؤشر. لكن إذا كان نوع قيمة المؤشر نوعاً مسمّى، فلا يمكننا اختيار طرق قيمة البنية المشار إليها بواسطة قيمة المؤشر من خلال قيمة المؤشر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> m(){} <span class="hljs-comment">// يملك T طريقة واحدة.</span>

<span class="hljs-keyword">type</span> P *T  <span class="hljs-comment">// نوع مؤشر مسمّى بمستوى واحد.</span>
<span class="hljs-keyword">type</span> PP *P <span class="hljs-comment">// نوع مؤشر مسمّى بمستويين.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">var</span> tp = &amp;t
	<span class="hljs-keyword">var</span> tpp = &amp;tp
	<span class="hljs-keyword">var</span> p P = tp
	<span class="hljs-keyword">var</span> pp PP = &amp;p
	tp.x = <span class="hljs-number">12</span>  <span class="hljs-comment">// صحيح</span>
	p.x = <span class="hljs-number">34</span>   <span class="hljs-comment">// صحيح</span>
	pp.x = <span class="hljs-number">56</span>  <span class="hljs-comment">// خطأ: النوع PP ليس له حقل أو طريقة x</span>
	tpp.x = <span class="hljs-number">78</span> <span class="hljs-comment">// خطأ: النوع **T ليس له حقل أو طريقة x</span>

	tp.m()  <span class="hljs-comment">// صحيح. النوع *T يملك أيضاً طريقة &quot;m&quot;.</span>
	p.m()   <span class="hljs-comment">// خطأ: النوع P ليس له حقل أو طريقة m</span>
	pp.m()  <span class="hljs-comment">// خطأ: النوع PP ليس له حقل أو طريقة m</span>
	tpp.m() <span class="hljs-comment">// خطأ: النوع **T ليس له حقل أو طريقة m</span>
}
</code></pre>
<h2 id="يمكن-أحيانا-تبسيط-القيم-الحرفية-المركبة-المتداخلة">يمكن أحياناً تبسيط القيم الحرفية المركّبة المتداخلة.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/container#composite-literal-simplification">يمكن تبسيط القيم الحرفية المركّبة المتداخلة</a> للتفاصيل.</p>
<h2 id="في-بعض-السيناريوهات-لا-بأس-في-استخدام-مؤشرات-المصفوفات-كمصفوفات">في بعض السيناريوهات، لا بأس في استخدام مؤشرات المصفوفات كمصفوفات.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/container#use-pointer-as-array">استخدام مؤشرات المصفوفات كمصفوفات</a> للتفاصيل.</p>
<h2 id="استرجاع-العناصر-من-خرائط-nil-لن-ينتج-panic-النتيجة-هي-قيمة-صفرية-للعنصر">استرجاع العناصر من خرائط <code>nil</code> لن يُنتج panic. النتيجة هي قيمة صفرية للعنصر.</h2>
<p>مثلاً، الدالتان <code>Foo1</code> و<code>Foo2</code> متكافئتان، لكن الدالة <code>Foo2</code> أنظف بكثير من الدالة <code>Foo1</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Foo1</span><span class="hljs-params">(m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">if</span> m != <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> m[<span class="hljs-string">&quot;foo&quot;</span>]
	}
	<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Foo2</span><span class="hljs-params">(m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> m[<span class="hljs-string">&quot;foo&quot;</span>]
}
</code></pre>
<h2 id="حذف-مدخل-من-خريطة-nil-لن-ينتج-panic-إنها-عملية-بلا-أثر">حذف مدخل من خريطة <code>nil</code> لن يُنتج panic. إنها عملية بلا أثر.</h2>
<p>مثلاً، البرنامج التالي لن يُنتج panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	<span class="hljs-built_in">delete</span>(m, <span class="hljs-string">&quot;foo&quot;</span>)
}
</code></pre>
<h2 id="قد-تشترك-شريحة-النتيجة-لنداء-الدالة-append-في-بعض-العناصر-مع-الشريحة-الأصلية-أو-لا-تشترك">قد تشترك شريحة النتيجة لنداء الدالة <code>append</code> في بعض العناصر مع الشريحة الأصلية أو لا تشترك.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/container#element-addition-deletion">إلحاق عناصر الحاويات وحذفها</a> للتفاصيل.</p>
<h2 id="قد-يكون-طول-شريحة-فرعية-أكبر-من-الشريحة-الأساسية-التي-اشتقت-منها">قد يكون طول شريحة فرعية أكبر من الشريحة الأساسية التي اشتُقّت منها.</h2>
<p>مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>, <span class="hljs-number">9</span>)
	fmt.Println(<span class="hljs-built_in">len</span>(s)) <span class="hljs-comment">// 3</span>
	s2 := s[<span class="hljs-number">2</span>:<span class="hljs-number">7</span>]
	fmt.Println(<span class="hljs-built_in">len</span>(s2)) <span class="hljs-comment">// 5</span>
}
</code></pre>
<p>يرجى قراءة <a href="/article/fundamentals/container#subslice">اشتقاق الشرائح من المصفوفات والشرائح</a> للتفاصيل.</p>
<h2 id="اشتقاق-شريحة-فرعية-من-شريحة-nil-لا-بأس-به-إذا-كانت-جميع-الفهارس-المستخدمة-في-تعبير-الشريحة-الفرعية-صفرا-وشريحة-النتيجة-تكون-أيضا-شريحة-nil">اشتقاق شريحة فرعية من شريحة <code>nil</code> لا بأس به إذا كانت جميع الفهارس المستخدمة في تعبير الشريحة الفرعية صفراً. وشريحة النتيجة تكون أيضاً شريحة <code>nil</code>.</h2>
<p>مثلاً، البرنامج التالي لن يُنتج panic في وقت التشغيل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x []<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	a := x[:]
	b := x[<span class="hljs-number">0</span>:<span class="hljs-number">0</span>]
	c := x[:<span class="hljs-number">0</span>:<span class="hljs-number">0</span>]
	<span class="hljs-comment">// طباعة &quot;true&quot; ثلاث مرات.</span>
	fmt.Println(a == <span class="hljs-literal">nil</span>, b == <span class="hljs-literal">nil</span>, c == <span class="hljs-literal">nil</span>)
}
</code></pre>
<p>يرجى قراءة <a href="/article/fundamentals/container#subslice">اشتقاق الشرائح من المصفوفات والشرائح</a> للتفاصيل.</p>
<h2 id="المرور-بـ-range-على-خرائط-nil-أو-شرائح-nil-لا-بأس-به-إنها-عملية-بلا-أثر">المرور بـ range على خرائط <code>nil</code> أو شرائح <code>nil</code> لا بأس به، إنها عملية بلا أثر.</h2>
<p>مثلاً، البرنامج التالي يُصرَّف بنجاح.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> s {
	}

	<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> m {
	}
}
</code></pre>
<h2 id="المرور-بـ-range-على-مؤشر-مصفوفة-nil-لا-بأس-به-إذا-جرى-تجاهل-متغير-التكرار-الثاني-أو-حذفه">المرور بـ range على مؤشر مصفوفة <code>nil</code> لا بأس به إذا جرى تجاهل متغير التكرار الثاني أو حذفه.</h2>
<p>مثلاً، سيطبع البرنامج التالي <code>01234</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a *[<span class="hljs-number">5</span>]<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>
	<span class="hljs-keyword">for</span> i, _ := <span class="hljs-keyword">range</span> a {
		fmt.Print(i)
	}
}
</code></pre>
<h2 id="يمكن-تعديل-طول-الشريحة-وسعتها-كل-على-حدة">يمكن تعديل طول الشريحة وسعتها كلٌّ على حدة.</h2>
<p>يمكننا تعديل طول الشريحة وسعتها كلٌّ على حدة عبر طريقة الانعكاس. يرجى قراءة <a href="/article/fundamentals/container#modify-slice-length-and-capacity">تعديل خاصيتَي الطول والسعة لقيمة شريحة بشكل فردي</a> للتفاصيل.</p>
<h2 id="يجب-أن-تكون-الفهارس-في-القيم-الحرفية-المركبة-للشرائح-والمصفوفات-ثوابت-وغير-سالبة">يجب أن تكون الفهارس في القيم الحرفية المركّبة للشرائح والمصفوفات ثوابت وغير سالبة.</h2>
<p>مثلاً، تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> k = <span class="hljs-number">1</span>
<span class="hljs-comment">// خطأ: يجب أن يكون الفهرس ثابتاً عددياً صحيحاً غير سالب</span>
<span class="hljs-keyword">var</span> x = [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>{k: <span class="hljs-number">1</span>}
<span class="hljs-comment">// خطأ: يجب أن يكون الفهرس ثابتاً عددياً صحيحاً غير سالب</span>
<span class="hljs-keyword">var</span> y = []<span class="hljs-type">int</span>{k: <span class="hljs-number">1</span>}
</code></pre>
<p>لاحظ أن المفاتيح في القيم الحرفية المركّبة للخرائط غير مطلوب أن تكون ثوابت.</p>
<h2 id="لا-يمكن-تكرار-الفهارس-أو-المفاتيح-الثابتة-في-القيم-الحرفية-المركبة-للشرائحالمصفوفاتالخرائط">لا يمكن تكرار الفهارس أو المفاتيح الثابتة في القيم الحرفية المركّبة للشرائح/المصفوفات/الخرائط.</h2>
<p>مثلاً، تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-comment">// خطأ: فهرس مكرر في القيمة الحرفية للمصفوفة: 1</span>
<span class="hljs-keyword">var</span> a = []<span class="hljs-type">bool</span>{<span class="hljs-number">0</span>: <span class="hljs-literal">false</span>, <span class="hljs-number">1</span>: <span class="hljs-literal">true</span>, <span class="hljs-number">1</span>: <span class="hljs-literal">true</span>}
<span class="hljs-comment">// خطأ: فهرس مكرر في القيمة الحرفية للمصفوفة: 0</span>
<span class="hljs-keyword">var</span> b = [...]<span class="hljs-type">string</span>{<span class="hljs-number">0</span>: <span class="hljs-string">&quot;foo&quot;</span>, <span class="hljs-number">1</span>: <span class="hljs-string">&quot;bar&quot;</span>, <span class="hljs-number">0</span>: <span class="hljs-string">&quot;foo&quot;</span>}
<span class="hljs-comment">// خطأ: مفتاح مكرر &quot;foo&quot; في القيمة الحرفية للخريطة</span>
<span class="hljs-keyword">var</span> c = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;foo&quot;</span>: <span class="hljs-number">1</span>, <span class="hljs-string">&quot;foo&quot;</span>: <span class="hljs-number">2</span>}
</code></pre>
<p>يمكن استخدام هذه الميزة في <a href="/article/fundamentals/tips#assert-at-compile-time">تأكيد بعض الشروط في وقت التصريف</a>.</p>
<h2 id="عناصر-المصفوفات-غير-القابلة-للعنونة-غير-قابلة-للعنونة-أيضا-لكن-عناصر-الشرائح-غير-القابلة-للعنونة-قابلة-للعنونة-دائما">عناصر المصفوفات غير القابلة للعنونة غير قابلة للعنونة أيضاً، لكن عناصر الشرائح غير القابلة للعنونة قابلة للعنونة دائماً.</h2>
<p>السبب هو أن عناصر قيمة المصفوفة والمصفوفة ستُخزَّن في كتلة الذاكرة نفسها عندما تُخزَّن المصفوفة في الذاكرة. لكن <a href="/article/fundamentals/unofficial-faq#slice-elements-always-addressable">الوضع مختلف بالنسبة للشرائح</a>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// القيم الحرفية المركّبة للحاويات غير قابلة للعنونة.</span>

	<span class="hljs-comment">// لا بأس في أخذ عناوين عناصر القيمة الحرفية للشريحة.</span>
	_ = &amp;[]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>}[<span class="hljs-number">0</span>] <span class="hljs-comment">// صحيح</span>
	<span class="hljs-comment">// لا يمكن أخذ عناوين عناصر القيمة الحرفية للمصفوفة.</span>
	_ = &amp;[<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{}[<span class="hljs-number">0</span>] <span class="hljs-comment">// خطأ</span>

	<span class="hljs-comment">// لا بأس في تعديل عناصر القيمة الحرفية للشريحة.</span>
	[]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>}[<span class="hljs-number">1</span>] = <span class="hljs-number">9</span>  <span class="hljs-comment">// صحيح</span>
	<span class="hljs-comment">// لا يمكن تعديل عناصر القيمة الحرفية للمصفوفة.</span>
	[<span class="hljs-number">3</span>]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>,<span class="hljs-number">2</span>,<span class="hljs-number">3</span>}[<span class="hljs-number">1</span>] = <span class="hljs-number">9</span> <span class="hljs-comment">// خطأ</span>
}
</code></pre>
<h2 id="لا-بأس-في-اشتقاق-شرائح-فرعية-من-شرائح-غير-قابلة-للعنونة-لكن-لا-يسمح-بذلك-من-مصفوفات-غير-قابلة-للعنونة">لا بأس في اشتقاق شرائح فرعية من شرائح غير قابلة للعنونة، لكن لا يُسمح بذلك من مصفوفات غير قابلة للعنونة.</h2>
<p>السبب هو نفسه كما في التفصيل السابق.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// عناصر الخرائط غير قابلة للعنونة في Go.</span>

	<span class="hljs-comment">// الأسطر التالية تُصرَّف بنجاح. اشتقاق</span>
	<span class="hljs-comment">// شرائح من شرائح غير قابلة للعنونة مسموح به.</span>
	_ = []<span class="hljs-type">int</span>{<span class="hljs-number">6</span>, <span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>]
	<span class="hljs-keyword">var</span> ms = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>][]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;abc&quot;</span>: {<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}}
	_ = ms[<span class="hljs-string">&quot;abc&quot;</span>][<span class="hljs-number">1</span>:<span class="hljs-number">3</span>]

	<span class="hljs-comment">// الأسطر التالية تفشل في التصريف. اشتقاق</span>
	<span class="hljs-comment">// شرائح من مصفوفات غير قابلة للعنونة غير مسموح به.</span>
	<span class="hljs-comment">/*
	_ = [...]int{6, 7, 8, 9}[1:3] // خطأ
	var ma = map[string][4]int{&quot;abc&quot;: {0, 1, 2, 3}}
	_ = ma[&quot;abc&quot;][1:3]  // خطأ
	*/</span>
}
</code></pre>
<h2 id="وضع-مدخلات-يكون-فيها-nan-مفتاحا-في-خريطة-يشبه-وضع-المدخلات-في-ثقب-أسود">وضع مدخلات يكون فيها <code>NaN</code> مفتاحاً في خريطة يشبه وضع المدخلات في ثقب أسود.</h2>
<p>السبب هو <code>NaN != NaN</code>، وهو تفصيل آخر سيُوصَف <a href="#nan-inf">أدناه</a>. قبل Go 1.12، لم يكن بالإمكان العثور على العناصر التي يكون فيها <code>NaN</code> مفتاحاً إلا في حلقة <code>for-range</code>؛ ومنذ Go 1.12، يمكن أيضاً طبع العناصر التي يكون فيها <code>NaN</code> مفتاحاً بدوال شبيهة بـ <code>fmt.Print</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;math&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = math.NaN()
	fmt.Println(a) <span class="hljs-comment">// NaN</span>

	<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">float64</span>]<span class="hljs-type">int</span>{}
	m[a] = <span class="hljs-number">123</span>
	v, present := m[a]
	fmt.Println(v, present) <span class="hljs-comment">// 0 false</span>
	m[a] = <span class="hljs-number">789</span>
	v, present = m[a]
	fmt.Println(v, present) <span class="hljs-comment">// 0 false</span>

	fmt.Println(m) <span class="hljs-comment">// map[NaN:789 NaN:123]</span>
	<span class="hljs-built_in">delete</span>(m, a)   <span class="hljs-comment">// بلا أثر</span>
	fmt.Println(m) <span class="hljs-comment">// map[NaN:789 NaN:123]</span>

	<span class="hljs-keyword">for</span> k, v := <span class="hljs-keyword">range</span> m {
		fmt.Println(k, v)
	}
	<span class="hljs-comment">// الحلقة أعلاه تُخرج:</span>
	<span class="hljs-comment">// NaN 123</span>
	<span class="hljs-comment">// NaN 789</span>
}
</code></pre>
<p>يرجى ملاحظة أنه قبل Go 1.12، كان نداءا <code>fmt.Println(m)</code> يطبعان كلاهما <code>map[NaN:&lt;nil&gt; NaN:&lt;nil&gt;]</code>.</p>
<h2 id="قد-تكون-سعة-شريحة-النتيجة-لتحويل-من-نص-إلى-شريحة-byterune-أكبر-من-طول-شريحة-النتيجة">قد تكون سعة شريحة النتيجة لتحويل من نص إلى شريحة byte/rune أكبر من طول شريحة النتيجة.</h2>
<p>ينبغي ألا نفترض أن طول شريحة النتيجة وسعتها متساويان دائماً.</p>
<p>في المثال التالي، إذا حُذف سطر <code>fmt.Println</code> الأخير، فإن مخرجَي السطرين السابقين له يطبعان القيمة نفسها <code>5</code>؛ وإلا، فسيطبع أحدهما <code>5</code> والآخر <code>8</code> (بالنسبة لمصرِّف Go القياسي 1.25.n).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-string">&quot;abcde&quot;</span>
	x := []<span class="hljs-type">byte</span>(s)              <span class="hljs-comment">// len(s) == 1</span>
	fmt.Println(<span class="hljs-built_in">cap</span>([]<span class="hljs-type">byte</span>(s))) <span class="hljs-comment">// 32</span>
	fmt.Println(<span class="hljs-built_in">cap</span>(x))         <span class="hljs-comment">// 8</span>
	fmt.Println(x)
}
</code></pre>
<p><a href="https://github.com/go101/go101/wiki/The-capacity-of-the-result-byte-%28or-rune%29-slice-of-a-conversion-from-a-string-is-undefined">ستُكتب بعض الشيفرة المعيبة</a> إذا افترضنا أن طول شريحة النتيجة وسعتها متساويان دائماً.</p>
<h2 id="بالنسبة-للشريحة-s-الحلقة-for-i-range-s-ليست-مكافئة-للحلقة-for-i-0-i-lt-lens-i">بالنسبة للشريحة <code>s</code>، الحلقة <code>for i = range s {...}</code> ليست مكافئة للحلقة <code>for i = 0; i &lt; len(s); i++ {...}</code>.</h2>
<p>قد تكون القيمتان النهائيتان لمتغير التكرار <code>i</code> مختلفتين بين الحلقتين.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> i <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa</span><span class="hljs-params">(s []<span class="hljs-type">int</span>, n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	i = n
	<span class="hljs-keyword">for</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {}
	<span class="hljs-keyword">return</span> i
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fb</span><span class="hljs-params">(s []<span class="hljs-type">int</span>, n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	i = n
	<span class="hljs-keyword">for</span> i = <span class="hljs-keyword">range</span> s {}
	<span class="hljs-keyword">return</span> i
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>, <span class="hljs-number">13</span>}
	fmt.Println(fa(s, <span class="hljs-number">-1</span>), fb(s, <span class="hljs-number">-1</span>)) <span class="hljs-comment">// 6 5</span>
	s = <span class="hljs-literal">nil</span>
	fmt.Println(fa(s, <span class="hljs-number">-1</span>), fb(s, <span class="hljs-number">-1</span>)) <span class="hljs-comment">// 0 -1</span>
}
</code></pre>
<h2 id="ترتيب-التكرار-على-الخرائط-غير-مضمون-أن-يبقى-نفسه-من-تكرار-إلى-الذي-يليه">ترتيب التكرار على الخرائط غير مضمون أن يبقى نفسه من تكرار إلى الذي يليه.</h2>
<p>مثلاً، البرنامج التالي لن يعمل إلى ما لا نهاية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(m <span class="hljs-keyword">map</span>[<span class="hljs-type">byte</span>]<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">string</span> {
	bs := <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">0</span>, <span class="hljs-number">2</span>*<span class="hljs-built_in">len</span>(m))
	<span class="hljs-keyword">for</span> k, v := <span class="hljs-keyword">range</span> m {
		bs = <span class="hljs-built_in">append</span>(bs, k, v)
	}
	<span class="hljs-keyword">return</span> <span class="hljs-type">string</span>(bs)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">byte</span>]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;a&#x27;</span>:<span class="hljs-string">&#x27;A&#x27;</span>, <span class="hljs-string">&#x27;b&#x27;</span>:<span class="hljs-string">&#x27;B&#x27;</span>, <span class="hljs-string">&#x27;c&#x27;</span>:<span class="hljs-string">&#x27;C&#x27;</span>}
	s0 := f(m)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">1</span>; ; i++{
		<span class="hljs-keyword">if</span> s := f(m); s != s0 {
			fmt.Println(s0)
			fmt.Println(s)
			fmt.Println(i)
			<span class="hljs-keyword">return</span>
		}
	}
}
</code></pre>
<p>يرجى ملاحظة أن المدخلات في نتيجة ترميز JSON للخرائط تُرتَّب حسب مفاتيحها. ومنذ Go 1.12، فإن طبع الخرائط (بدوال الطباعة في الحزمة القياسية <code>fmt</code>) يُنتج أيضاً مدخلات مرتَّبة.</p>
<h2 id="إذا-أنشئ-مدخل-خريطة-أثناء-تكرار-على-الخريطة-فقد-يكرر-على-ذلك-المدخل-أثناء-التكرار-أو-قد-يتخطى">إذا أُنشئ مدخل خريطة أثناء تكرار على الخريطة، فقد يُكرَّر على ذلك المدخل أثناء التكرار أو قد يُتخطّى.</h2>
<p>برهان:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{<span class="hljs-number">0</span>: <span class="hljs-number">0</span>, <span class="hljs-number">1</span>: <span class="hljs-number">100</span>, <span class="hljs-number">2</span>: <span class="hljs-number">200</span>}
	r, n, i:= <span class="hljs-built_in">len</span>(m), <span class="hljs-built_in">len</span>(m), <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> m {
		m[n] = n*<span class="hljs-number">100</span>
		n++
		i++
	}
	fmt.Printf(<span class="hljs-string">&quot;%d new entries, iterate %d and skip %d\\n&quot;</span>,
		i, i - r, n - i,
	)
}
</code></pre>
<p>شكراً لـ Valentin Deleplace على <a href="https://x.com/val_deleplace/status/1358784287399698434">اقتراحَي التفصيلين</a> أعلاه.</p>
<h2 id="لا-يمكن-لنداء-دالة-متعدد-النتائج-أن-يختلط-بتعبيرات-أخرى-عندما-يستخدم-النداء-كمصادر-في-إسناد-أو-كمعطيات-لنداء-دالة-آخر">لا يمكن لنداء دالة متعدد النتائج أن يختلط بتعبيرات أخرى عندما يُستخدم النداء كمصادر في إسناد أو كمعطيات لنداء دالة آخر.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/function#call-as-expression">استخدام نداءات الدوال كتعبيرات</a> للتفاصيل.</p>
<h2 id="تقيم-بعض-نداءات-الدوال-في-وقت-التصريف">تُقيَّم بعض نداءات الدوال في وقت التصريف.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/function#compile-time-evaluated-calls">بعض نداءات الدوال تُقيَّم في وقت التصريف</a> للتفاصيل.</p>
<h2 id="تقابل-كل-طريقة-دالة-ضمنية">تقابل كل طريقة دالة ضمنية.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/method#method-as-function">تقابل كل طريقة دالة ضمنية</a> للتفاصيل.</p>
<h2 id="مقارنة-قيمتين-من-نوع-واجهة-لهما-النوع-الديناميكي-نفسه-غير-القابل-للمقارنة-تنتج-panic">مقارنة قيمتين من نوع واجهة لهما النوع الديناميكي نفسه غير القابل للمقارنة تُنتج panic.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = []<span class="hljs-type">int</span>{}
	_ = x == x <span class="hljs-comment">// panic</span>
}
</code></pre>
<h2 id="يمكن-استخدام-تأكيدات-النوع-لتحويل-قيمة-من-نوع-واجهة-إلى-نوع-واجهة-آخر-حتى-لو-لم-يكن-نوع-الواجهة-الأول-منفذا-لنوع-الواجهة-الثاني">يمكن استخدام تأكيدات النوع لتحويل قيمة من نوع واجهة إلى نوع واجهة آخر، حتى لو لم يكن نوع الواجهة الأول مُنفِّذاً لنوع الواجهة الثاني.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Foo <span class="hljs-keyword">interface</span> {
	foo()
}

<span class="hljs-keyword">type</span> T <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> foo() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = T(<span class="hljs-number">123</span>)
	<span class="hljs-comment">// السطران التاليان يفشلان في التصريف للسبب</span>
	<span class="hljs-comment">// نفسه: النوع interface{} لا يُنفِّذ Foo.</span>
	<span class="hljs-comment">/*
	var _ Foo = x   // خطأ
	var _ = Foo(x)  // خطأ
	*/</span>
	<span class="hljs-comment">// لكن السطر التالي يُصرَّف ويعمل بنجاح.</span>
	<span class="hljs-keyword">var</span> _ = x.(Foo) <span class="hljs-comment">// صحيح</span>
}
</code></pre>
<h2 id="وجود-النتيجة-الثانية-الاختيارية-لتأكيد-نوع-فاشل-من-عدمه-سيؤثر-على-سلوك-تأكيد-النوع">وجود النتيجة الثانية الاختيارية لتأكيد نوع فاشل من عدمه سيؤثر على سلوك تأكيد النوع.</h2>
<p>إذا كانت النتيجة الثانية الاختيارية موجودة في تأكيد نوع فاشل، فلن يُنتج تأكيد النوع panic. وإلا، فسيحدث panic. مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">true</span>

	<span class="hljs-comment">// يفشل التأكيد، لكنه لا يُسبّب panic.</span>
	_, _ = x.(<span class="hljs-type">int</span>)

	<span class="hljs-comment">// يفشل التأكيد، ما يُسبّب panic.</span>
	_ = x.(<span class="hljs-type">int</span>)
}
</code></pre>
<h2 id="حول-تأكيدات-التحويل-إلى-واجهة-المستحيلة-التي-يمكن-كشفها-في-وقت-التصريف">حول تأكيدات التحويل إلى واجهة المستحيلة التي يمكن كشفها في وقت التصريف.</h2>
<p>في وقت التصريف، يمكن استنتاج أن بعض تأكيدات التحويل إلى واجهة مستحيلة النجاح. مثلاً، التأكيد الظاهر في الشيفرة التالية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Ia <span class="hljs-keyword">interface</span> {
	m()
}

<span class="hljs-keyword">type</span> Ib <span class="hljs-keyword">interface</span> {
	m() <span class="hljs-type">int</span>
}

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> m() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x Ia = T{}
	_ = x.(Ib) <span class="hljs-comment">// panic: main.T ليس main.Ib</span>
}
</code></pre>
<p>لن تجعل مثل هذه التأكيدات عملية تصريف الشيفرة تفشل (لكن البرنامج سيدخل في panic في وقت التشغيل). منذ سلسلة أدوات Go 1.15، يُنبّه الأمر <code>go vet</code> على مثل هذه التأكيدات.</p>
<h2 id="قيمتا-error-المعادتان-من-نداءي-errorsnew-بالمعطى-نفسه-غير-متساويتين">قيمتا <code>error</code> المُعادتان من نداءَي <code>errors.New</code> بالمعطى نفسه غير متساويتين.</h2>
<p>السبب هو أن الدالة <code>errors.New</code> ستنسخ معطى النص المُدخل وتستخدم مؤشراً إلى النص المنسوخ كقيمة ديناميكية لقيمة <code>error</code> المُعادة. ونداءان مختلفان سيُنتجان مؤشرين مختلفين.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;errors&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	notfound := <span class="hljs-string">&quot;not found&quot;</span>
	a, b := errors.New(notfound), errors.New(notfound)
	fmt.Println(a == b) <span class="hljs-comment">// false</span>
}
</code></pre>
<h2 id="القنوات-المستقبلة-فقط-لا-يمكن-إغلاقها">القنوات المستقبِلة فقط لا يمكن إغلاقها.</h2>
<p>مثلاً، تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">(c &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-built_in">close</span>(c) <span class="hljs-comment">// خطأ: لا يمكن إغلاق قناة مستقبِلة فقط</span>
}
</code></pre>
<h2 id="إرسال-قيمة-إلى-قناة-مغلقة-ينظر-إليه-كعملية-غير-حاجبة-وهذه-العملية-تسبب-panic">إرسال قيمة إلى قناة مغلقة يُنظر إليه كعملية غير حاجبة، وهذه العملية تُسبّب panic.</h2>
<p>مثلاً، في البرنامج التالي، عندما يُختار فرع <code>case</code> الثاني، سيُنتج panic في وقت التشغيل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>)
	<span class="hljs-built_in">close</span>(c)
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-c:
	<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-literal">true</span>: <span class="hljs-comment">// panic: إرسال على قناة مغلقة</span>
	<span class="hljs-keyword">default</span>:
	}
}
</code></pre>
<h2 id="يمكن-تعريف-الأنواع-داخل-أجسام-الدوال">يمكن تعريف الأنواع داخل أجسام الدوال.</h2>
<p>يمكن تعريف الأنواع في أجسام الدوال. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{}
	<span class="hljs-keyword">type</span> S = []<span class="hljs-type">int</span>
}
</code></pre>
<h2 id="بالنسبة-للمصرف-القياسي-قد-تعامل-الحقول-صفرية-الحجم-في-بنية-كقيمة-بحجم-بايت-واحد">بالنسبة للمصرِّف القياسي، قد تُعامَل الحقول صفرية الحجم في بنية كقيمة بحجم بايت واحد.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/unofficial-faq#final-zero-size-field">بند الأسئلة الشائعة هذا</a> للتفاصيل.</p>
<h2 id="nan-nan-و-inf-inf">NaN != NaN، و Inf == Inf.</h2>
<p>يتبع هذا معيار IEEE-754 ويتوافق مع معظم لغات البرمجة الأخرى:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;math&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = math.Sqrt(<span class="hljs-number">-1.0</span>)
	fmt.Println(a)      <span class="hljs-comment">// NaN</span>
	fmt.Println(a == a) <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">var</span> x = <span class="hljs-number">0.0</span>
	<span class="hljs-keyword">var</span> y = <span class="hljs-number">1.0</span> / x
	<span class="hljs-keyword">var</span> z = <span class="hljs-number">2.0</span> * y
	fmt.Println(y, z, y == z) <span class="hljs-comment">// +Inf +Inf true</span>
}
</code></pre>
<h2 id="أسماء-الطرق-وحقول-البنى-غير-المصدرة-من-حزم-مختلفة-تنظر-إليها-كأسماء-مختلفة">أسماء الطرق وحقول البنى غير المُصدَّرة من حزم مختلفة تُنظر إليها كأسماء مختلفة.</h2>
<p>مثلاً، إذا عُرِّفت الأنواع التالية في الحزمة <code>foo</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> foo

<span class="hljs-keyword">type</span> I = <span class="hljs-keyword">interface</span> {
	about() <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s S)</span></span> about() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> s.a
}
</code></pre>
<p>وعُرِّفت الأنواع التالية في الحزمة <code>bar</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> bar

<span class="hljs-keyword">type</span> I = <span class="hljs-keyword">interface</span> {
	about() <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s S)</span></span> about() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> s.a
}
</code></pre>
<p>فإن:</p>
<ul>
<li>قيم النوعين <code>S</code> من الحزمتين لا يمكن تحويل إحداهما إلى الأخرى.</li>
<li>نوعا الواجهة <code>S</code> من الحزمتين يدلان على مجموعتَي طرق مختلفتين.</li>
<li>النوع <code>foo.S</code> لا يُنفِّذ نوع الواجهة <code>bar.I</code>.</li>
<li>النوع <code>bar.S</code> لا يُنفِّذ نوع الواجهة <code>foo.I</code>.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;包2/foo&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;包2/bar&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x foo.S
	<span class="hljs-keyword">var</span> y bar.S
	<span class="hljs-keyword">var</span> _ foo.I = x
	<span class="hljs-keyword">var</span> _ bar.I = y

	<span class="hljs-comment">// الأسطر التالية تفشل في التصريف.</span>
	x = foo.S(y)
	y = bar.S(x)
	<span class="hljs-keyword">var</span> _ foo.I = y
	<span class="hljs-keyword">var</span> _ bar.I = x
}
</code></pre>
<h2 id="في-مقارنات-قيم-البنى-ستتجاهل-الحقول-الفارغة">في مقارنات قيم البنى، ستُتجاهل الحقول الفارغة.</h2>
<p>الحقول الفارغة هي الحقول التي يكون اسمها المعرّف الفارغ <code>_</code>. سيطبع البرنامج التالي <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	_ <span class="hljs-type">int</span>
	_ <span class="hljs-type">bool</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t1 = T{<span class="hljs-number">123</span>, <span class="hljs-literal">true</span>}
	<span class="hljs-keyword">var</span> t2 = T{<span class="hljs-number">789</span>, <span class="hljs-literal">false</span>}
	fmt.Println(t1 == t2) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="تلزم-الأقواس-في-عدة-سيناريوهات-نادرة-ليجري-تصريف-الشيفرة-بنجاح">تلزم الأقواس في عدة سيناريوهات نادرة ليجري تصريف الشيفرة بنجاح.</h2>
<p>مثلاً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{x, y <span class="hljs-type">int</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// كل سطر من الأسطر الثلاثة التالية يجعل الشيفرة</span>
	<span class="hljs-comment">// تفشل في التصريف. بعض الأقواس &quot;{}&quot; تُربك المصرِّفات.</span>
	<span class="hljs-comment">/*
	if T{} == T{123, 789} {}
	if T{} == (T{123, 789}) {}
	if (T{}) == T{123, 789} {}
	var _ = func()(nil) // يُنظر إلى nil كنوع
	*/</span>

	<span class="hljs-comment">// يجب أن نضيف أقواساً مثل السطرين التاليين</span>
	<span class="hljs-comment">// ليجري تصريف الشيفرة بنجاح.</span>
	<span class="hljs-keyword">if</span> (T{} == T{<span class="hljs-number">123</span>, <span class="hljs-number">789</span>}) {}
	<span class="hljs-keyword">if</span> (T{}) == (T{<span class="hljs-number">123</span>, <span class="hljs-number">789</span>}) {}
	<span class="hljs-keyword">var</span> _ = (<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>)(<span class="hljs-literal">nil</span>) <span class="hljs-comment">// يُنظر إلى nil كقيمة</span>
}
</code></pre>
<h2 id="فيضان-المكدس-ليس-panic">فيضان المكدس ليس panic.</h2>
<p>بالنسبة لمصرِّفات Go السائدة حالياً، تعدّ فياضانات المكدس أخطاء قاتلة. وبمجرد حدوث فيضان مكدس، سينهار البرنامج بأكمله دون طرق للاستعادة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	f()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-built_in">recover</span>() <span class="hljs-comment">// لا جدوى منه في منع انهيار البرنامج</span>
	}()
	f()
}
</code></pre>
<p>نتيجة التشغيل:</p>
<pre><code>
runtime: goroutine stack exceeds 1000000000-byte limit
fatal error: stack overflow

runtime stack:
...
</code></pre>
<p>لمزيد من حالات الانهيار، يرجى قراءة <a href="https://github.com/go101/go101/wiki/Panic-and-crash-cases">مقال الويكي هذا</a>.</p>
<h2 id="بعض-ترتيبات-تقييم-التعبيرات-في-go-تعتمد-على-تنفيذ-المصرف">بعض ترتيبات تقييم التعبيرات في Go تعتمد على تنفيذ المصرِّف.</h2>
<p>يرجى قراءة <a href="/article/fundamentals/evaluation-orders">ترتيبات تقييم التعبيرات في Go</a> للتفاصيل.</p>
<h2 id="قد-تختلف-نتائج-reflectdeepequalx-y-وx-y">قد تختلف نتائج <code>reflect.DeepEqual(x, y)</code> و<code>x == y</code>.</h2>
<p>سيعيد نداء الدالة <code>reflect.DeepEqual(x, y)</code> دائماً <code>false</code> إذا كان نوعا معطياه مختلفين، بينما قد يعيد <code>x == y</code> القيمة <code>true</code> حتى لو كان نوعا المعامَلين بهما مختلفين.</p>
<p>الفرق الثاني هو أن نداء <code>DeepEqual</code> بمعطيين من قيمتي مؤشر من النوع نفسه يعيد ما إذا كانت القيمتان المشار إليهما بواسطة المؤشرين متساويتين بعمق أم لا. لذا قد يعيد النداء <code>true</code> حتى لو كان المؤشران غير متساويين.</p>
<p>الفرق الثالث هو أن نتيجة نداء <code>DeepEqual</code> قد تعيد <code>true</code> إذا كان كلا معطياه في سلسلتَي إشارة دائريتين (لتجنب التكرار اللانهائي في النداء).</p>
<p>الفرق الرابع هو أنه لا يُتوقع عموماً أن يُنتج نداء الدالة <code>reflect.DeepEqual(x, y)</code> panic، بينما سيُنتج <code>x == y</code> panic إذا كان المعامَلان بهما قيمتي واجهة ونوعاهما الديناميكيان متطابقين وغير قابلين للمقارنة.</p>
<p>مثال يوضح هذه الفروق:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {page <span class="hljs-type">int</span>}
	x := <span class="hljs-keyword">struct</span> {page <span class="hljs-type">int</span>}{<span class="hljs-number">123</span>}
	y := Book{<span class="hljs-number">123</span>}
	fmt.Println(reflect.DeepEqual(x, y)) <span class="hljs-comment">// false</span>
	fmt.Println(x == y)                  <span class="hljs-comment">// true</span>

	z := Book{<span class="hljs-number">123</span>}
	fmt.Println(reflect.DeepEqual(&amp;z, &amp;y)) <span class="hljs-comment">// true</span>
	fmt.Println(&amp;z == &amp;y)                  <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">type</span> Node <span class="hljs-keyword">struct</span>{peer *Node}
	<span class="hljs-keyword">var</span> q, r, s Node
	q.peer = &amp;q <span class="hljs-comment">// تكوين سلسلة إشارة دائرية</span>
	r.peer = &amp;s <span class="hljs-comment">// تكوين سلسلة إشارة دائرية</span>
	s.peer = &amp;r
	<span class="hljs-built_in">println</span>(reflect.DeepEqual(&amp;q, &amp;r)) <span class="hljs-comment">// true</span>
	fmt.Println(q == r)                <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">var</span> f1, f2 <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> = <span class="hljs-literal">nil</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}
	fmt.Println(reflect.DeepEqual(f1, f1)) <span class="hljs-comment">// true</span>
	fmt.Println(reflect.DeepEqual(f2, f2)) <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">var</span> a, b <span class="hljs-keyword">interface</span>{} = []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>}, []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>}
	fmt.Println(reflect.DeepEqual(a, b)) <span class="hljs-comment">// true</span>
	fmt.Println(a == b)                  <span class="hljs-comment">// panic</span>
}
</code></pre>
<p>لاحظ أنه إذا كان معطيا نداء <code>DeepEqual</code> كليهما قيمتي دالة، فلن يعيد النداء <code>true</code> إلا إذا كان معطيا الدالة كلاهما <code>nil</code> ونوعاهما متطابقين. وهذا مشابه لمقارنة قيم حاويات تحتوي عناصرها على قيم دوال أو مقارنة قيم بنى تحتوي حقولها على قيم دوال. لكن يرجى أيضاً ملاحظة أن نتيجة مقارنة شريحتين (من النوع نفسه) هي <code>true</code> دائماً إذا كانت الشريحتان تشتركان تماماً في العناصر نفسها (بعبارة أخرى، لهما الطول نفسه ولكل زوج من عناصرهما المتناظرة العنوان نفسه). مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">1</span>]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
	b := a
	fmt.Println(reflect.DeepEqual(a, a))       <span class="hljs-comment">// false</span>
	fmt.Println(reflect.DeepEqual(a[:], a[:])) <span class="hljs-comment">// true</span>
	fmt.Println(reflect.DeepEqual(a[:], b[:])) <span class="hljs-comment">// false</span>
	a[<span class="hljs-number">0</span>], b[<span class="hljs-number">0</span>] = <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>
	fmt.Println(reflect.DeepEqual(a[:], b[:])) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="تعيد-الطريقة-reflectvaluebytes-قيمة-byte-وقد-لا-يكون-نوع-عنصرها-byte-هو-نفسه-نوع-قيمة-الشريحة-go-التي-يمثلها-وسيط-المستقبل">تعيد الطريقة <code>reflect.Value.Bytes()</code> قيمة <code>[]byte</code>، وقد لا يكون نوع عنصرها، <code>byte</code>، هو نفسه نوع قيمة الشريحة Go التي يمثلها وسيط المستقبِل.</h2>
<p>بافتراض أن النوع الكامن لنوع معرَّف <code>MyByte</code> هو النوع المُعرَّف مسبقاً <code>byte</code>، نعلم أن نظام أنواع Go يمنع التحويلات بين قيمتَي <code>[]MyByte</code> و<code>[]byte</code>. لكن يبدو أن تنفيذ الطريقة <code>Bytes</code> للنوع <code>reflect.Value</code> يخالف هذا القيد جزئياً وبشكل غير مقصود، بالسماح بتحويل قيمة <code>[]MyByte</code> إلى <code>[]byte</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;bytes&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> MyByte <span class="hljs-type">byte</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> mybs = []MyByte{<span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-string">&#x27;b&#x27;</span>, <span class="hljs-string">&#x27;c&#x27;</span>}
	<span class="hljs-keyword">var</span> bs []<span class="hljs-type">byte</span>

	<span class="hljs-comment">// bs = []byte(mybs) // هذا السطر يفشل في التصريف</span>

	v := reflect.ValueOf(mybs)
	bs = v.Bytes() <span class="hljs-comment">// صحيح. مخالفة لنظام أنواع Go.</span>
	fmt.Println(bytes.HasPrefix(bs, []<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-string">&#x27;b&#x27;</span>})) <span class="hljs-comment">// true</span>

	bs[<span class="hljs-number">1</span>], bs[<span class="hljs-number">2</span>] = <span class="hljs-string">&#x27;r&#x27;</span>, <span class="hljs-string">&#x27;t&#x27;</span>
	fmt.Printf(<span class="hljs-string">&quot;%s \\n&quot;</span>, mybs) <span class="hljs-comment">// art</span>
}
</code></pre>
<p>لكن يبدو أن هذه المخالفة ليست ضارة. بل على العكس، تحقق بعض الفوائد. فمثلاً، بفضل هذه المخالفة، يمكننا استخدام الدوال في الحزمة القياسية <code>bytes</code> مع قيم <code>[]MyByte</code>.</p>
<p>لاحظ أن الطريقة <code>reflect.Value.Bytes()</code> <a href="https://github.com/golang/go/issues/27727">قد تُحذف لاحقاً</a>.</p>
<h2 id="ينبغي-أن-نستخدم-osisnotexisterr-بدلا-من-err-oserrnotexist-للتحقق-من-وجود-ملف-أم-لا">ينبغي أن نستخدم <code>os.IsNotExist(err)</code> بدلاً من <code>err == os.ErrNotExist</code> للتحقق من وجود ملف أم لا.</h2>
<p>قد يؤدي استخدام <code>err == os.ErrNotExist</code> إلى تفويت أخطاء.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;os&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_, err := os.Stat(<span class="hljs-string">&quot;a-nonexistent-file.abcxyz&quot;</span>)
	fmt.Println(os.IsNotExist(err))    <span class="hljs-comment">// true</span>
	fmt.Println(err == os.ErrNotExist) <span class="hljs-comment">// false</span>
}
</code></pre>
<p>بالنسبة للمشاريع التي تدعم Go 1.13+ فقط، <a href="https://github.com/golang/go/issues/38198">يُوصى أكثر باستخدام</a> <code>errors.Is(err, os.ErrNotExist)</code> للتحقق من وجود ملف أم لا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;errors&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;os&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_, err := os.Stat(<span class="hljs-string">&quot;a-nonexistent-file.abcxyz&quot;</span>)
	fmt.Println(errors.Is(err, os.ErrNotExist)) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="تعامل-الحزمة-القياسية-flag-الأعلام-المنطقية-للأوامر-بشكل-مختلف-عن-أعلام-الأعداد-الصحيحة-والنصوص">تعامل الحزمة القياسية <code>flag</code> الأعلام المنطقية للأوامر بشكل مختلف عن أعلام الأعداد الصحيحة والنصوص.</h2>
<p>توجد ثلاث صيغ لتمرير خيارات الأعلام.</p>
<ol>
<li><code>-flag</code>، للأعلام المنطقية فقط.</li>
<li><code>-flag=x</code>، لأي علم.</li>
<li><code>-flag x</code>، للأعلام غير المنطقية فقط.</li>
</ol>
<p>ويرجى ملاحظة أن العلم المنطقي بالصيغة الأولى يُنظر إليه كالعلم الأخير، وتُعامل جميع العناصر التالية له كمعطيات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;flag&quot;</span>

<span class="hljs-keyword">var</span> b = flag.Bool(<span class="hljs-string">&quot;b&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-string">&quot;a boolean flag&quot;</span>)
<span class="hljs-keyword">var</span> i = flag.Int(<span class="hljs-string">&quot;i&quot;</span>, <span class="hljs-number">123</span>, <span class="hljs-string">&quot;an integer flag&quot;</span>)
<span class="hljs-keyword">var</span> s = flag.String(<span class="hljs-string">&quot;s&quot;</span>, <span class="hljs-string">&quot;hi&quot;</span>, <span class="hljs-string">&quot;a string flag&quot;</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	flag.Parse()
	fmt.Print(<span class="hljs-string">&quot;b=&quot;</span>, *b, <span class="hljs-string">&quot;, i=&quot;</span>, *i, <span class="hljs-string">&quot;, s=&quot;</span>, *s, <span class="hljs-string">&quot;\\n&quot;</span>)
	fmt.Println(<span class="hljs-string">&quot;arguments:&quot;</span>, flag.Args())
}
</code></pre>
<p>إذا شغّلنا هذا البرنامج بالأعلام والمعطيات الموضحة أدناه</p>
<pre><code>
./exampleProgram -b false -i 789 -s bye arg0 arg1
</code></pre>
<p>فستكون المخرجات</p>
<pre><code>
b=true, i=123, s=hi
arguments: [false -i 789 -s bye arg0 arg1]
</code></pre>
<p>من الواضح أن هذه المخرجات ليست ما نتوقعه.</p>
<p>ينبغي أن نمرر الأعلام والمعطيات مثل</p>
<pre><code>
./exampleProgram -b=false -i 789 -s bye arg0 arg1
</code></pre>
<p>أو</p>
<pre><code>
./exampleProgram -i 789 -s bye -b arg0 arg1
</code></pre>
<p>للحصول على المخرجات التي نتوقعها:</p>
<pre><code>
b=true, i=789, s=bye
arguments: [arg0 arg1]
</code></pre>
<h2 id="تدعم-دوال-spfpprintf-المعطيات-الموضعية">تدعم دوال <code>[Sp|Fp|P]rintf</code> المعطيات الموضعية.</h2>
<p>سيطبع البرنامج التالي <code>coco</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// السطر التالي يطبع: coco</span>
	fmt.Printf(<span class="hljs-string">&quot;%[2]v%[1]v%[2]v%[1]v&quot;</span>, <span class="hljs-string">&quot;o&quot;</span>, <span class="hljs-string">&quot;c&quot;</span>)
}
</code></pre>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
