const n="packages-and-imports",s="fundamentals",a="حزم الشيفرة واستيرادات الحزم",o=[{depth:2,id:"مقدمة-عن-استيراد-الحزم",text:"مقدمة عن استيراد الحزم"},{depth:2,id:"المزيد-عن-أفعال-التنسيق-في-fmtprintf",text:"المزيد عن أفعال التنسيق في fmt.Printf"},{depth:2,id:"مجلد-الحزمة-ومسار-استيراد-الحزمة-وتبعيات-الحزمة",text:"مجلد الحزمة ومسار استيراد الحزمة وتبعيات الحزمة"},{depth:2,id:"دوال-init",text:"دوال init"},{depth:2,id:"ترتيب-تهيئة-الموارد",text:"ترتيب تهيئة الموارد"},{depth:2,id:"الصيغ-الكاملة-لاستيراد-الحزم",text:"الصيغ الكاملة لاستيراد الحزم"},{depth:2,id:"يجب-استخدام-كل-استيراد-غير-مجهول-مرة-واحدة-على-الأقل",text:"يجب استخدام كل استيراد غير مجهول مرة واحدة على الأقل"},{depth:2,id:"الوحدات",text:"الوحدات"}],e=`<p>مثل العديد من لغات البرمجة الحديثة، تُنظَّم شيفرة Go أيضًا في صورة حزم شيفرة (code packages). ولاستخدام عناصر الشيفرة المصدَّرة (الدوال والأنواع والمتغيرات والثوابت المسمّاة، وغيرها) في حزمة محددة، يجب أولًا استيراد تلك الحزمة، باستثناء حزمة الشيفرة القياسية <code>builtin</code> (وهي حزمة كونية (universe package)). ستوضّح هذه المقالة حزم الشيفرة واستيرادات الحزم في Go.</p>
<h2 id="مقدمة-عن-استيراد-الحزم">مقدمة عن استيراد الحزم</h2>
<p>لنطّلع على برنامج صغير يستورد حزمة شيفرة قياسية. (افترض أن الشيفرة المصدرية لهذا البرنامج محفوظة في ملف باسم <code>simple-import-demo.go</code>.)</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;Go has&quot;</span>, <span class="hljs-number">25</span>, <span class="hljs-string">&quot;keywords.&quot;</span>)
}
</code></pre>
<p>بعض التوضيحات:</p>
<ul>
<li>السطر الأول يحدد اسم الحزمة التي تحتوي الملف المصدري <code>simple-import-demo.go</code>. ويجب أن توضع دالة الدخول <code>main</code> لأي برنامج في حزمة اسمها <code>main</code>.</li>
<li>السطر الثالث يستورد الحزمة القياسية <code>fmt</code> باستخدام الكلمة المفتاحية <code>import</code>. والمعرّف <code>fmt</code> هو اسم الحزمة. وهو يُستخدم أيضًا كاسم استيراد لهذه الحزمة القياسية ويمثلها في نطاق الملف المصدري الحاوي. (ستُشرح أسماء الاستيراد في قسم لاحق.) وهناك العديد من دوال التنسيق المعرَّفة في هذه الحزمة القياسية لتستخدمها الحزم الأخرى. ودالة <code>Println</code> إحداها. وهي تطبع التمثيلات النصية لعدد عشوائي من المعطيات إلى المخرج القياسي.</li>
<li>السطر السادس يستدعي الدالة <code>Println</code>. لاحظ أن اسم الدالة مسبوق بـ <code>fmt.</code> في الاستدعاء، حيث <code>fmt</code> هو اسم الحزمة التي تحتوي الدالة المستدعاة. وتسمى الصيغة <code>aImportName.AnExportedIdentifier</code> <a href="https://golang.org/ref/spec#Qualified_identifiers">معرّفًا مؤهَّلًا</a>. ويسمى <code>AnExportedIdentifier</code> معرّفًا غير مؤهَّل.</li>
<li>استدعاء الدالة <code>fmt.Println</code> ليس له متطلبات بشأن معطياته، لذا ستُستنتج معطياته الثلاثة في هذا البرنامج كقيم من أنواعها الافتراضية، <code>string</code> و<code>int</code> و<code>string</code>.</li>
<li>في كل استدعاء لـ <code>fmt.Println</code>، يُدرَج محرف مسافة بين كل تمثيلين نصيين متتاليين، ويُطبع محرف سطر جديد في النهاية.</li>
</ul>
<p>عند تشغيل هذا البرنامج ستحصل على المخرج التالي:</p>
<pre><code>
$ go run simple-import-demo.go
Go has 25 keywords.
</code></pre>
<p>يرجى الملاحظة أن عناصر الشيفرة المصدَّرة فقط في حزمة ما يمكن استخدامها في الملف المصدري الذي يستورد تلك الحزمة. ويستخدم عنصر الشيفرة المصدَّر <a href="/article/fundamentals/keywords-and-identifiers#identifier">معرّفًا مصدَّرًا</a> كاسم له. على سبيل المثال، المحرف الأول من المعرّف <code>Println</code> حرف كبير (لذا فإن الدالة <code>Println</code> مصدَّرة)، ولهذا يمكن استخدام الدالة <code>Println</code> المعرَّفة في الحزمة القياسية <code>fmt</code> في البرنامج المثال أعلاه.</p>
<p>الدالتان المدمجتان <code>print</code> و<code>println</code> لهما وظائف مشابهة للدوال المقابلة لهما في الحزمة القياسية <code>fmt</code>. ويمكن استخدام الدوال المدمجة دون استيراد أي حزم.</p>
<p>لاحظ أن الدالتين المدمجتين <code>print</code> و<code>println</code> لا يُوصى باستخدامهما في بيئة الإنتاج، لأنه لا يوجد ضمان لبقائهما في إصدارات Go المستقبلية.</p>
<p>جميع الحزم القياسية مُدرجة <a href="https://golang.org/pkg/">هنا</a> (القائمة الرسمية) أو <a href="https://docs.go101.org/std/index.html">هنا</a> (قائمة غير رسمية، يصونها Go 101). ويمكننا أيضًا <a href="/article/fundamentals/go-toolchain#doc">تشغيل خادم محلي</a> لعرض توثيق Go.</p>
<p>يسمى استيراد الحزمة أيضًا تعريف استيراد (import declaration) رسميًا في Go. وتعريف الاستيراد مرئي فقط للملف المصدري الذي يحتوي تعريف الاستيراد. وهو غير مرئي لملفات المصدر الأخرى في الحزمة نفسها.</p>
<p>لنطّلع على مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;math/rand&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Printf(<span class="hljs-string">&quot;Next pseudo-random number is %v.\\n&quot;</span>, rand.Uint32())
}
</code></pre>
<p>يستورد هذا المثال حزمة قياسية أخرى، هي الحزمة <code>math/rand</code>، وهي حزمة فرعية من الحزمة القياسية <code>math</code>. وتوفر هذه الحزمة بعض الدوال لتوليد أعداد شبه عشوائية.</p>
<p>بعض التوضيحات:</p>
<ul>
<li>في هذا المثال، يُستخدم اسم الحزمة <code>rand</code> كاسم استيراد للحزمة القياسية المستوردة <code>math/rand</code>. وسيُرجع استدعاء <code>rand.Uint32()</code> عددًا صحيحًا عشوائيًا من النوع <code>uint32</code>.</li>
<li><code>Printf</code> دالة أخرى شائعة الاستخدام في الحزمة القياسية <code>fmt</code>. ويجب أن يأخذ استدعاء الدالة <code>Printf</code> معطىً واحدًا على الأقل. ويجب أن يكون المعطى الأول لاستدعاء الدالة <code>Printf</code> قيمة من النوع <code>string</code> تحدد تنسيق النتيجة المطبوعة. ويسمى <code>%v</code> في المعطى الأول فعل تنسيق (format verb)، وسيُستبدل بالتمثيل النصي للمعطى الثاني. وكما تعلمنا في مقال <a href="/article/fundamentals/basic-types-and-value-literals">الأنواع الأساسية وقيمها الحرفية</a>، فإن <code>\\n</code> في قيمة نصية حرفية محاطة بعلامات اقتباس مزدوجة سيُهرَّب كمحرف سطر جديد.</li>
</ul>
<p>سيُخرج البرنامج أعلاه دائمًا:</p>
<pre><code>
Next pseudo-random number is 2596996162.
</code></pre>
<p>ملاحظة: قبل Go 1.20، إذا أردنا أن يُنتج البرنامج أعلاه عددًا عشوائيًا مختلفًا في كل تشغيل، وجب علينا تعيين بذرة (seed) مختلفة باستدعاء الدالة <code>rand.Seed</code> عند بدء البرنامج مباشرة.</p>
<p>إذا استُوردت حزم متعددة إلى ملف مصدري واحد، يمكننا تجميعها في تعريف استيراد واحد بوضعها بين قوسين <code>()</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// يمكن استيراد حزم متعددة معًا.</span>
<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;math/rand&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Printf(<span class="hljs-string">&quot;Next pseudo-random number is %v.\\n&quot;</span>, rand.Uint32())
}
</code></pre>
<p>بعض التوضيحات:</p>
<ul>
<li>يستورد هذا المثال حزمة أخرى، هي الحزمة القياسية <code>time</code>، التي توفر العديد من الأدوات المتعلقة بالوقت.</li>
<li>الدالة <code>time.Now()</code> تُرجع الوقت الحالي، كقيمة من النوع <code>time.Time</code>.</li>
</ul>
<h2 id="المزيد-عن-أفعال-التنسيق-في-fmtprintf">المزيد عن أفعال التنسيق في <code>fmt.Printf</code></h2>
<p>كما ذُكر أعلاه، إذا وُجد فعل تنسيق واحد في المعطى الأول لاستدعاء <code>fmt.Printf</code>، فسيُستبدل بالتمثيل النصي للمعطى الثاني. في الواقع، يمكن أن توجد أفعال تنسيق متعددة في المعطى الأول من النوع <code>string</code>. وسيُستبدل فعل التنسيق الثاني بالتمثيل النصي للمعطى الثالث، وهكذا.</p>
<p>في Go 101، ستُستخدم فقط أفعال التنسيق المدرجة تاليًا.</p>
<ul>
<li><code>%v</code>، وسيُستبدل بالتمثيل النصي العام للمعطى المقابل.</li>
<li><code>%T</code>، وسيُستبدل باسم النوع أو القيمة الحرفية للنوع الخاصة بالمعطى المقابل.</li>
<li><code>%x</code>، وسيُستبدل بالتمثيل النصي الست عشري للمعطى المقابل. لاحظ أن التمثيلات النصية الست عشرية لقيم بعض أنواع الأنواع غير معرَّفة. وبشكل عام، يجب أن تكون المعطيات المقابلة لـ <code>%x</code> قيماً نصية أو أعدادًا صحيحة أو مصفوفات أعداد صحيحة أو شرائح أعداد صحيحة (ستُشرح المصفوفات والشرائح في مقال لاحق).</li>
<li><code>%s</code>، وسيُستبدل بالتمثيل النصي للمعطى المقابل. ويجب أن يكون المعطى المقابل قيمة نصية أو شريحة بايتات.</li>
<li>فعل التنسيق <code>//</code> يمثل علامة النسبة المئوية.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a, b := <span class="hljs-number">123</span>, <span class="hljs-string">&quot;Go&quot;</span>
	fmt.Printf(<span class="hljs-string">&quot;a == %v == 0x%x, b == %s\\n&quot;</span>, a, a, b)
	fmt.Printf(<span class="hljs-string">&quot;type of a: %T, type of b: %T\\n&quot;</span>, a, b)
	fmt.Printf(<span class="hljs-string">&quot;1// 50// 99//\\n&quot;</span>)
}
</code></pre>
<p>المخرج:</p>
<pre><code>
a == 123 == 0x7b, b == Go
type of a: int, type of b: string
1% 50% 99%
</code></pre>
<p>لمزيد من أفعال التنسيق في <code>Printf</code>، يرجى قراءة <a href="https://golang.org/pkg/fmt/">توثيق حزمة <code>fmt</code></a> على الإنترنت، أو عرض التوثيق نفسه بتشغيل خادم توثيق محلي. ويمكننا أيضًا تشغيل <code>go doc fmt</code> لعرض توثيق الحزمة القياسية <code>fmt</code>، وتشغيل <code>go doc fmt.Printf</code> لعرض توثيق الدالة <code>fmt.Printf</code>، في الطرفية.</p>
<h2 id="مجلد-الحزمة-ومسار-استيراد-الحزمة-وتبعيات-الحزمة">مجلد الحزمة ومسار استيراد الحزمة وتبعيات الحزمة</h2>
<p>قد تتكون حزمة الشيفرة من عدة ملفات مصدرية. وتقع هذه الملفات المصدرية في المجلد نفسه. ويجب أن تنتمي الملفات المصدرية في مجلد واحد (دون المجلدات الفرعية) إلى الحزمة نفسها. إذن، يقابل المجلد حزمة شيفرة واحدة، والعكس صحيح. ويسمى المجلد الذي يحتوي الملفات المصدرية لحزمة شيفرة بمجلد الحزمة.</p>
<p>بالنسبة إلى سلسلة أدوات Go (Go Toolchain)، تُعتبر الحزمة التي يحتوي مسار استيرادها على اسم مجلد <code>internal</code> حزمة خاصة. ولا يمكن استيرادها إلا من الحزم الموجودة في المجلد الأب المباشر لمجلد <code>internal</code> وما تحته. على سبيل المثال، الحزمتان <code>.../a/b/c/internal/d/e/f</code> و<code>.../a/b/c/internal</code> لا يمكن استيرادهما إلا من الحزم التي تحتوي مسارات استيرادها على البادئة <code>.../a/b/c</code>.</p>
<p>عندما يستورد ملف مصدري في حزمة ما حزمة أخرى، نقول إن الحزمة المستورِدة تعتمد على الحزمة المستورَدة.</p>
<p>لا تدعم Go تبعيات الحزم الدائرية. فإذا كانت الحزمة <code>a</code> تعتمد على الحزمة <code>b</code> وكانت الحزمة <code>b</code> تعتمد على الحزمة <code>c</code>، فلا يمكن للملفات المصدرية في الحزمة <code>c</code> استيراد الحزمتين <code>a</code> و<code>b</code>، ولا يمكن للملفات المصدرية في الحزمة <code>b</code> استيراد الحزمة <code>a</code>.</p>
<p>وبالتأكيد، لا يمكن للملفات المصدرية في حزمة ما استيراد الحزمة نفسها، ولا حاجة لها إلى ذلك.</p>
<p>لاحقًا، سنسمي الحزم المسماة بـ <code>main</code> والتي تحتوي دوال الدخول <code>main</code> حزم برامج (أو حزم أوامر)، ونسمي الحزم الأخرى حزم مكتبات. وحزم البرامج غير قابلة للاستيراد. ويجب أن يحتوي كل برنامج Go على حزمة برنامج واحدة فقط لا غير.</p>
<p>لا يُشترط أن يكون اسم مجلد الحزمة مطابقًا لاسم الحزمة. لكن بالنسبة إلى حزمة مكتبة، فإن اختلاف اسم الحزمة عن اسم مجلد الحزمة سيُربك مستخدمي الحزمة. وسبب الارتباك هو أن مسار الاستيراد الافتراضي للحزمة هو اسم الحزمة، لكن ما يحتويه مسار استيراد الحزمة هو اسم مجلد الحزمة. لذا يرجى محاولة جعل الاسمين متطابقين لكل حزمة مكتبة.</p>
<p>ومن ناحية أخرى، يُوصى بإعطاء كل مجلد حزمة برنامج اسمًا ذا معنى بدلًا من اسم حزمته <code>main</code>.</p>
<h2 id="دوال-init">دوال <code>init</code></h2>
<p>يمكن تعريف عدة دوال باسم <code>init</code> في حزمة واحدة، وحتى في ملف شيفرة مصدرية واحد. ويجب ألا يكون للدوال المسماة <code>init</code> أي وسائط دخل ولا نتائج إرجاع.</p>
<p>لاحظ أنه في الكتلة العليا على مستوى الحزمة، لا يمكن استخدام المعرّف <code>init</code> إلا في تعريفات الدوال. فلا يمكننا تعريف متغيرات/ثوابت/أنواع على مستوى الحزمة أسماؤها <code>init</code>.</p>
<p>في وقت التشغيل، ستُستدعى كل دالة <code>init</code> (تسلسليًا) مرة واحدة فقط لا غير (قبل استدعاء دالة الدخول <code>main</code>). لذا فإن معنى دوال <code>init</code> يشبه كثيرًا كتل التهيئة الساكنة (static initializer blocks) في Java.</p>
<p>إليك مثالًا بسيطًا يحتوي على دالتي <code>init</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">init</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;hi,&quot;</span>, bob)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;bye&quot;</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">init</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;hello,&quot;</span>, smith)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">titledName</span><span class="hljs-params">(who <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;Mr. &quot;</span> + who
}

<span class="hljs-keyword">var</span> bob, smith = titledName(<span class="hljs-string">&quot;Bob&quot;</span>), titledName(<span class="hljs-string">&quot;Smith&quot;</span>)
</code></pre>
<p>مخرج هذا البرنامج:</p>
<pre><code>
hi, Mr. Bob
hello, Mr. Smith
bye
</code></pre>
<h2 id="ترتيب-تهيئة-الموارد">ترتيب تهيئة الموارد</h2>
<p>في وقت التشغيل، ستُحمَّل كل حزمة بعد جميع الحزم التي تعتمد عليها. وستُحمَّل كل حزمة مرة واحدة فقط لا غير.</p>
<p>ستُستدعى جميع دوال <code>init</code> في كل الحزم المشاركة في البرنامج تسلسليًا. ودالة <code>init</code> في حزمة مستورِدة ستُستدعى بالتأكيد بعد جميع دوال <code>init</code> المعرَّفة في الحزم التي تعتمد عليها الحزمة المستورِدة. وستُستدعى جميع دوال <code>init</code> قبل استدعاء دالة الدخول <code>main</code>.</p>
<p>ترتيب استدعاء دوال <code>init</code> في الملف المصدري نفسه من الأعلى إلى الأسفل. وتوصي مواصفات Go، دون أن تشترط، باستدعاء دوال <code>init</code> في ملفات مصدرية مختلفة من الحزمة نفسها وفق الترتيب الأبجدي لأسماء ملفاتها المصدرية الحاوية. لذا ليس من الجيد وجود علاقات تبعية بين دالتي <code>init</code> في ملفين مصدريين مختلفين.</p>
<p>تُهيَّأ جميع المتغيرات المعرَّفة على مستوى الحزمة في حزمة ما قبل استدعاء أي دالة <code>init</code> معرَّفة في الحزمة نفسها.</p>
<p>سيحاول وقت تشغيل Go تهيئة المتغيرات على مستوى الحزمة في حزمة ما وفق ترتيب تعريفها، لكن المتغير على مستوى الحزمة سيُهيَّأ بالتأكيد بعد جميع المتغيرات التي يعتمد عليها. على سبيل المثال، في مقتطف الشيفرة التالي، تحدث تهيئات المتغيرات الأربعة على مستوى الحزمة بالترتيب <code>y</code> و<code>z</code> و<code>x</code> و<code>w</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> z + y
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> y/<span class="hljs-number">2</span>
}

<span class="hljs-keyword">var</span> (
	w       = x
	x, y, z = f(), <span class="hljs-number">123</span>, g()
)
</code></pre>
<p>لمعرفة القاعدة الأكثر تفصيلًا لترتيب تهيئة المتغيرات على مستوى الحزمة، يرجى قراءة مقال <a href="/article/fundamentals/evaluation-orders#package-level-variables">ترتيب تقييم التعابير</a>.</p>
<h2 id="الصيغ-الكاملة-لاستيراد-الحزم">الصيغ الكاملة لاستيراد الحزم</h2>
<p>في الواقع، الصيغة الكاملة لتعريف الاستيراد هي</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> importname <span class="hljs-string">&quot;path/to/package&quot;</span>
</code></pre>
<p>حيث <code>importname</code> اختياري، وقيمته الافتراضية هي اسم الحزمة المستوردة (وليس اسم مجلدها).</p>
<p>في الواقع، في تعريفات الاستيراد المستخدمة أعلاه، حُذفت أجزاء <code>importname</code> كلها لأنها مطابقة لأسماء الحزم المعنية. وتعريفات الاستيراد هذه مكافئة للتعريفات التالية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> fmt <span class="hljs-string">&quot;fmt&quot;</span>        <span class="hljs-comment">// يكافئ import &quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> rand <span class="hljs-string">&quot;math/rand&quot;</span> <span class="hljs-comment">// يكافئ import &quot;math/rand&quot;</span>
<span class="hljs-keyword">import</span> time <span class="hljs-string">&quot;time&quot;</span>      <span class="hljs-comment">// يكافئ import &quot;time&quot;</span>
</code></pre>
<p>إذا وُجد جزء <code>importname</code> في تعريف استيراد، فيجب أن تكون الرموز البادئة المستخدمة في المعرّفات المؤهَّلة هي <code>importname</code> بدلًا من اسم الحزمة المستوردة.</p>
<p>لا تُستخدم صيغة تعريف الاستيراد الكاملة على نطاق واسع. لكن يجب علينا أحيانًا استخدامها. على سبيل المثال، إذا استورد ملف مصدري حزمتين لهما الاسم نفسه، لتجنب إرباك المصرِّف، يجب علينا استخدام صيغة الاستيراد الكاملة لتعيين <code>importname</code> مخصص لإحدى الحزمتين على الأقل.</p>
<p>إليك مثالًا على استخدام صيغ تعريف الاستيراد الكاملة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	format <span class="hljs-string">&quot;fmt&quot;</span>
	random <span class="hljs-string">&quot;math/rand&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	format.Print(<span class="hljs-string">&quot;A random number: &quot;</span>, random.Uint32(), <span class="hljs-string">&quot;\\n&quot;</span>)

	<span class="hljs-comment">// السطر التالي يفشل في التصريف،</span>
	<span class="hljs-comment">// لأن &quot;rand&quot; غير معرَّف.</span>
	<span class="hljs-comment">/*
	fmt.Print(&quot;A random number: &quot;, rand.Uint32(), &quot;\\n&quot;)
	*/</span>
}
</code></pre>
<p>بعض التوضيحات:</p>
<ul>
<li>يجب علينا استخدام <code>format</code> و<code>random</code> كرمزين بادئين في المعرّفات المؤهَّلة، بدلًا من اسمي الحزمتين الحقيقيين <code>fmt</code> و<code>rand</code>.</li>
<li><code>Print</code> دالة أخرى في الحزمة القياسية <code>fmt</code>. ومثل استدعاءات الدالة <code>Println</code>، يمكن لاستدعاء الدالة <code>Print</code> أن يأخذ عددًا عشوائيًا من المعطيات. وستطبع التمثيلات النصية للمعطيات الممرَّرة، واحدًا واحدًا. وإذا لم يكن معطيان متتاليان قيمتين نصيتين، فسيُدرَج محرف مسافة تلقائيًا بينهما في نتيجة الطباعة.</li>
</ul>
<p>يمكن أن يكون <code>importname</code> في تعريف الاستيراد الكامل نقطة (<code>.</code>). وتسمى هذه الاستيرادات استيرادات نقطية (dot imports). ولاستخدام العناصر المصدَّرة في الحزم المستوردة استيرادًا نقطيًا، يجب حذف الجزء البادئ في المعرّفات المؤهَّلة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	. <span class="hljs-string">&quot;fmt&quot;</span>
	. <span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	Println(<span class="hljs-string">&quot;Current time:&quot;</span>, Now())
}
</code></pre>
<p>في المثال أعلاه، يجب استخدام <code>Println</code> بدلًا من <code>fmt.Println</code>، و<code>Now</code> بدلًا من <code>time.Now</code>.</p>
<p>بشكل عام، تقلل الاستيرادات النقطية من مقروئية الشيفرة، لذا لا يُوصى باستخدامها في المشاريع الرسمية.</p>
<p>يمكن أن يكون <code>importname</code> في تعريف الاستيراد الكامل المعرّف الفارغ (blank identifier) وهو <code>_</code>. وتسمى هذه الاستيرادات استيرادات مجهولة (anonymous imports) (وتسميها بعض المقالات في مواضع أخرى استيرادات فارغة (blank imports)). ولا يمكن للملفات المصدرية المستورِدة استخدام عناصر الشيفرة المصدَّرة في الحزم المستوردة استيرادًا مجهولًا. والغرض من الاستيرادات المجهولة هو تهيئة الحزم المستوردة (إذ ستُستدعى كل دالة من دوال <code>init</code> في الحزم المستوردة استيرادًا مجهولًا مرة واحدة).</p>
<p>في المثال التالي، ستُستدعى جميع دوال <code>init</code> المعرَّفة في <a href="https://golang.org/pkg/net/http/pprof/">الحزمة القياسية <code>net/http/pprof</code></a> قبل استدعاء دالة الدخول <code>main</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> _ <span class="hljs-string">&quot;net/http/pprof&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	... <span class="hljs-comment">// افعل بعض الأشياء</span>
}
</code></pre>
<h2 id="يجب-استخدام-كل-استيراد-غير-مجهول-مرة-واحدة-على-الأقل">يجب استخدام كل استيراد غير مجهول مرة واحدة على الأقل</h2>
<p>باستثناء الاستيرادات المجهولة، يجب استخدام الاستيرادات الأخرى مرة واحدة على الأقل. على سبيل المثال، المثال التالي يفشل في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;net/http&quot;</span> <span class="hljs-comment">// خطأ: مستوردة ولم تُستخدم</span>
	. <span class="hljs-string">&quot;time&quot;</span>   <span class="hljs-comment">// خطأ: مستوردة ولم تُستخدم</span>
)

<span class="hljs-keyword">import</span> (
	format <span class="hljs-string">&quot;fmt&quot;</span>  <span class="hljs-comment">// لا بأس: تُستخدم مرة واحدة أدناه</span>
	_ <span class="hljs-string">&quot;math/rand&quot;</span> <span class="hljs-comment">// لا بأس: ليس مطلوبًا استخدامه</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	format.Println() <span class="hljs-comment">// استخدام الحزمة المستوردة &quot;fmt&quot;</span>
}
</code></pre>
<h2 id="الوحدات">الوحدات</h2>
<p>الوحدة (module) هي مجموعة من عدة حزم. وبعد تنزيلها محليًا، تكون هذه الحزم جميعها محتواة في المجلد نفسه، ويسمى المجلد الجذر للوحدة. وقد يكون للوحدة إصدارات عديدة تتبع مواصفة <a href="https://semver.org/">الإصدار الدلالي</a> (Semantic Versioning). ولمعرفة المزيد من المفاهيم المتعلقة بالوحدات وكيفية إدارة الوحدات واستخدامها، يرجى قراءة <a href="https://golang.org/ref/mod">التوثيق الرسمي</a>.</p>
`,p={slug:n,group:s,title:a,headings:o,html:e};export{p as default,s as group,o as headings,e as html,n as slug,a as title};
