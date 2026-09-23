const o="golds",e="apps-and-libs",d="Golds",c=[{depth:2,id:"الميزات-والقيود",text:"الميزات والقيود"},{depth:2,id:"التثبيت",text:"التثبيت"},{depth:2,id:"الاستخدامات",text:"الاستخدامات"},{depth:2,id:"الأسئلة-الشائعة",text:"الأسئلة الشائعة"}],l=`<p>Golds خادم تجريبي لتوثيق Go المحلي، ومولِّد توثيق Go، وقارئ شيفرة Go.</p>
<ul>
<li>عرض توضيحي: <a href="https://docs.go101.org/index.html">توثيق وشيفرة المصدر للحزم القياسية</a> (مولَّد باستخدام <code>GOEXPERIMENT=arenas,jsonv2 golds -gen -nouses -only-list-exporteds -render-doclinks -theme=dark std</code>).</li>
<li>الشيفرة <a href="https://github.com/go101/golds">مستضافة على GitHub</a>. نرحّب بأي ملاحظات، بما في ذلك طلبات السحب (PR) وتقارير الأخطاء.</li>
<li>تابع <a href="https://x.com/zigo_101">@zigo_101</a> للحصول على آخر أخبار Golds (وكل أنواع تفاصيل/حقائق/نصائح Go وغيرها).</li>
</ul>
<h2 id="الميزات-والقيود">الميزات والقيود</h2>
<p>يرجى قراءة <a href="https://github.com/go101/golds">الصفحة الرئيسية للمشروع</a> للتفاصيل.</p>
<h2 id="التثبيت">التثبيت</h2>
<p>نفّذ <code>go install go101.org/golds@latest</code> لتثبيت Golds. إذا تعارض اسم برنامج الأداة <code>golds</code> مع أداة أخرى تحمل الاسم نفسه وتستخدمها، فيمكنك تنفيذ أي من الأوامر التالية لتثبيت Golds كبرنامج باسم مختلف:</p>
<ul>
<li>مولِّد توثيق Go: نفّذ <code>go install go101.org/golds/godoge@latest</code></li>
<li>قارئ شيفرة Go: نفّذ <code>go install go101.org/golds/gocore@latest</code></li>
<li>توثيق Go المحلي (أساساً للتوافق مع القديم. كان <code>gold</code> الاسم الافتراضي القديم لبرنامج Golds): نفّذ <code>go install go101.org/golds/gold@latest</code></li>
</ul>
<p>يمكنك أيضاً استنساخ هذا المشروع أولاً، ثم تنفيذ أمر <code>go install</code> في مجلدات البرامج المعنية لتثبيت Golds باسم <code>golds</code> أو <code>godoge</code> أو <code>gocore</code>.</p>
<p>(ملاحظة: ستثبّت أوامر Go الملفات التنفيذية الناتجة في مسار تثبيت الملفات التنفيذية لـ Go المحدَّد بمتغير البيئة <code>GOBIN</code>، والذي يكون افتراضياً مسار المجلد الفرعي <code>bin</code> ضمن أول مسار محدَّد في متغير البيئة <code>GOPATH</code>، والذي يكون افتراضياً مسار المجلد الفرعي <code>go</code> ضمن المسار المحدَّد بمتغير البيئة <code>HOME</code>. يرجى تحديد مسار تثبيت الملفات التنفيذية لـ Go في متغير البيئة <code>PATH</code> لتشغيل أوامر Golds بنجاح.)</p>
<h2 id="الاستخدامات">الاستخدامات</h2>
<p>الاستخدام الرئيسي لـ Golds هو تشغيل خادم توثيق محلي لمشروع، إما لقراءة توثيق الحزم أو لدراسة شيفرة المشروع المصدرية. يمكننا</p>
<ul>
<li>تنفيذ <code>golds .</code> لعرض توثيق الحزمة في المجلد الحالي (وجميع حزمها التابعة).</li>
<li>تنفيذ <code>golds ./...</code> لعرض توثيق جميع الحزم ضمن المجلد الحالي (وجميع حزمها التابعة).</li>
<li>تنفيذ <code>golds toolchain</code> (أو <code>golds cmd</code>) لعرض توثيق حزم سلسلة الأدوات الرسمية.</li>
<li>تنفيذ <code>golds std</code> لعرض توثيق الحزم القياسية. يمكن مزج <code>std</code> مع أي واحد من المعطيات الثلاثة أعلاه.</li>
<li>تنفيذ <code>golds aPackage[/...][@aVersion]</code> لعرض توثيق الحزم المحدَّدة (وجميع حزمها التابعة).</li>
<li>تنفيذ <code>golds foo.go bar.go baz.go</code> لعرض توثيق الملفات المحدَّدة (وجميع حزمها التابعة).</li>
</ul>
<p>سيفتح كل أمر من الأوامر أعلاه نافذة متصفح تلقائياً. ويمكننا استخدام الخيارين <code>-s</code> أو <code>-silent</code> لإيقاف هذا السلوك.</p>
<p>الاستخدام الثاني لـ Golds هو توليد صفحات توثيق HTML ثابتة لمشروع، باستخدام الخيار <code>-gen</code>:</p>
<ul>
<li><code>golds -gen -dir=generated -nouses .</code></li>
<li><code>golds -gen -dir=generated -nouses ./...</code></li>
<li><code>golds -gen -dir=generated -nouses std</code></li>
</ul>
<p>الخيار <code>-dir</code> اختياري وقيمته الافتراضية هي <code>.</code>(مجلد العمل). والخيار <code>-nouses</code> المستخدم هنا هو لتوليد توثيق بأحجام معتدلة.</p>
<p>يُستخدم الخيار <code>-source-code-reading</code> للتحكم في كيفية توليد صفحات الشيفرة المصدرية. القيم المتاحة:</p>
<ul>
<li><code>plain</code>: توليد صفحات شيفرة مصدرية أبسط (بلا تظليل وبلا تنقّلات في الشيفرة لتقليل حجم الصفحة الإجمالي بمقدار 1/6 من حجم التوثيق الكامل).</li>
<li><code>highlight</code>: تظليل الكلمات المفتاحية والقيم الحرفية الأساسية فقط (بلا تنقّلات في الشيفرة).</li>
<li><code>rich</code>: تجربة قراءة شيفرة غنية.</li>
<li><code>external</code>: الربط بمواقع استضافة الشيفرة الخارجية (تبذل قصارى جهدها، وتستخدم <code>highlight</code> عند الفشل).</li>
</ul>
<p>يحدِّد الخيار <code>-allow-network-connection</code> ما إذا كانت اتصالات الشبكة مسموحاً بها أم لا عند تحديد مواقع استضافة الشيفرة الخارجية.</p>
<p>خيارات التحكم في أحجام التوثيق المولَّد:</p>
<ul>
<li><code>-nouses</code>: عدم توليد صفحات استخدامات المعرّفات (ستشغل صفحات استخدامات المعرّفات نحو 9/10 من إجمالي عدد الصفحات و2/3 من حجم التوثيق الكامل).</li>
<li><code>-source-code-reading=plain</code></li>
<li><code>-only-list-exporteds</code>: عدم سرد عناصر الشيفرة غير المصدَّرة على مستوى الحزمة في صفحات تفاصيل الحزمة.</li>
<li><code>-compact</code> اختصار لمجموعة خيارات توليد التوثيق المضغوط أعلاه.</li>
<li>استخدام <code>-source-code-reading=external</code> مع <code>-compact</code> سيقلّل أكثر من حجم التوثيق المولَّد.</li>
</ul>
<p>حجم التوثيق المولَّد بواسطة <code>golds -gen -compact ./...</code> يقارب 1/6 من حجم <code>golds -gen ./...</code> ونحو 1/2 من حجم <code>golds -gen -nouses ./...</code>. وحجم التوثيق المولَّد بواسطة <code>golds -gen -compact -source-code-reading=external ./...</code> يقارب 1/6 من حجم <code>golds -gen -compact ./...</code>.</p>
<p>يُستخدم الخيار <code>-wdpkgs-listing</code> لتحديد كيفية سرد الحزم في مجلد العمل. تتضمن القيم المتاحة</p>
<ul>
<li><code>general</code> (القيمة الافتراضية، سردها مع غيرها بترتيب أبجدي)</li>
<li><code>promoted</code> (سردها قبل غيرها)</li>
<li><code>solo</code> (سردها وحدها دون غيرها)</li>
</ul>
<p>يُستخدم الخيار <code>-render-doclinks</code> للتحكم في ما إذا كانت الروابط ستُعرض في التوثيق أم لا.</p>
<p>يُستخدم الخيار <code>-theme</code> للتحكم في تنسيق الصفحة. تتضمن القيم المدعومة <code>auto</code> (الافتراضية) و<code>light</code> و<code>dark</code>. القيمة <code>auto</code> مكافئة لـ <code>light</code> مضافاً إليها تنسيق مخصص محدَّد في الملف <code>UserConfigDir/golds/custom.css</code> (إن وُجد).</p>
<p>الاستخدام الثالث لـ Golds هو تقديم الملفات ضمن مجلد («Golds» تعني أيضاً خادم الدليل المحلي لـ Go). على سبيل المثال، يمكننا تنفيذ <code>golds -dir=.</code> (أو ببساطة <code>golds</code>) من مجلد توليد توثيق HTML لعرض التوثيق المولَّد في المتصفح. ويعمل الخياران <code>-s</code> و<code>-silent</code> أيضاً في هذا النمط.</p>
<p>يتعرّف أمر <code>golds</code> على متغيري البيئة <code>GOOS</code> و<code>GOARCH</code>.</p>
<h2 id="الأسئلة-الشائعة">الأسئلة الشائعة</h2>
<p>ماذا يعني اسم Golds؟</p>
<p>«Golds» اختصار لعبارة «Go local docs server» (خادم توثيق Go المحلي). وهي تعني أيضاً «Go local directory server» (خادم الدليل المحلي لـ Go).</p>
<p>لماذا Golds؟</p>
<p>لم أجد أداة Go تعرض علاقات تنفيذ الأنواع، فقررت كتابة واحدة. وأثناء تحقيق ذلك، خطرت لي أفكار جديدة كثيرة صاغت الأداة في تصميم Golds النهائي.</p>
<p>ولديّ أيضاً آراء تصميمية تختلف عن آراء مطوّري برنامج <code>godoc</code> الرسمي، مثل <a href="https://github.com/golang/go/issues/28006">طريقة إدراج دوال المصنع</a>.</p>
<p>ويحاول Golds أيضاً إصلاح بعض أوجه القصور الأخرى في <code>godoc</code> و<code>go doc</code>، مثل <a href="https://github.com/golang/go/issues/6600">هذا</a> و<a href="https://github.com/golang/go/issues/40360">هذا</a> و<a href="https://github.com/golang/go/issues/5860">هذا</a>.</p>
<p>هل يُنصح بتشغيل Golds محلياً؟</p>
<p>نعم. لكن إذا أردت فعلاً تقديم توثيق حزمك على الإنترنت، فمن الأفضل تقديم صفحات توثيق HTML الثابتة المولَّدة لتقليل تكلفة الخادم.</p>
<p>ما متطلبات تشغيل Golds؟</p>
<p>إذا احتاج مشروع Go إلى cgo، فيلزم مصرِّف C/C++ مناسب.</p>
<p>قد تحتاج بعض المشاريع إلى سعة ذاكرة كبيرة لتحليلها. على سبيل المثال، سعة الذاكرة الموصى بها لتحليل مشروع Kubernetes هي 8G+. ومع ذلك، تكفي ذاكرة تتراوح بين 500M و2G لمعظم مشاريع Go.</p>
`,n={slug:o,group:e,title:d,headings:c,html:l};export{n as default,e as group,c as headings,l as html,o as slug,d as title};
