const n="unofficial-faq",s="fundamentals",a="الأسئلة الشائعة حول Go 101",e=[{depth:2,id:"ماذا-تعني-رسالة-خطأ-التصريف-non-name-on-left-side-of",text:"ماذا تعني رسالة خطأ التصريف non-name *** on left side of :=؟"},{depth:2,id:"ماذا-تعني-رسالة-خطأ-التصريف-unexpected-newline-expecting",text:"ماذا تعني رسالة خطأ التصريف unexpected newline, expecting { ...؟"},{depth:2,id:"ماذا-تعني-رسالة-خطأ-المصرف-declared-and-not-used",text:"ماذا تعني رسالة خطأ المصرِّف declared and not used؟"},{depth:2,id:"هل-يحافظ-وقت-تشغيل-go-على-ترتيب-التكرار-في-الخرائط",text:"هل يحافظ وقت تشغيل Go على ترتيب التكرار في الخرائط؟"},{depth:2,id:"هل-تقوم-مصرفات-go-بالحشو-لضمان-محاذاة-الحقول-في-أنواع-البنى",text:"هل تقوم مصرِّفات Go بالحشو لضمان محاذاة الحقول في أنواع البنى؟"},{depth:2,id:"لماذا-يسهم-الحقل-الأخير-من-نوع-صفري-الحجم-في-بنية-في-حجم-البنية-أحيانا",text:"لماذا يسهم الحقل الأخير من نوع صفري الحجم في بنية في حجم البنية أحيانًا؟"},{depth:2,id:"هل-newt-مجرد-سكر-نحوي-لـ-var-t-t-ampt",text:"هل new(T) مجرد سكر نحوي لـ var t T; (&amp;t)؟"},{depth:2,id:"ماذا-تعني-رسالة-خطأ-وقت-التشغيل-all-goroutines-are-asleep-deadlock",text:"ماذا تعني رسالة خطأ وقت التشغيل all goroutines are asleep - deadlock؟"},{depth:2,id:"هل-الأعداد-الصحيحة-ذات-64-بت-مضمونة-المحاذاة-على-64-بت-حتى-يمكن-الوصول-إليها-ذريا",text:"هل الأعداد الصحيحة ذات 64 بت مضمونة المحاذاة على 64 بت حتى يمكن الوصول إليها ذريًّا؟"},{depth:2,id:"هل-إسنادات-القيم-عمليات-ذرية",text:"هل إسنادات القيم عمليات ذرية؟"},{depth:2,id:"هل-تتكون-كل-قيمة-صفرية-من-سلسلة-بايتات-صفرية-في-الذاكرة",text:"هل تتكوّن كل قيمة صفرية من سلسلة بايتات صفرية في الذاكرة؟"},{depth:2,id:"هل-يدعم-مصرف-go-القياسي-تضمين-الدوال",text:"هل يدعم مصرِّف Go القياسي تضمين الدوال؟"},{depth:2,id:"هل-يمكنني-استخدام-الدوال-النهائية-كمدمرات-للكائنات",text:"هل يمكنني استخدام الدوال النهائية كمُدمِّرات للكائنات؟"},{depth:2,id:"كيف-تحصل-على-عدد-أيام-أي-شهر-بأقل-عدد-ممكن-من-الأسطر",text:"كيف تحصل على عدد أيام أي شهر بأقل عدد ممكن من الأسطر؟"},{depth:2,id:"ما-الفرق-بين-استدعاء-الدالة-timesleepd-وعملية-استقبال-القناة-lt-timeafterd",text:"ما الفرق بين استدعاء الدالة time.Sleep(d) وعملية استقبال القناة &lt;-time.After(d)؟"},{depth:2,id:"غالبا-ما-تعيد-استدعاءات-الدالتين-trimleft-وtrimright-في-الحزمتين-القياسيتين-strings-وbytes-نتائج-غير-متوقعة-فهل-توجد-أخطاء-في-تطبيقات-هذه-الدوال",text:"غالبًا ما تعيد استدعاءات الدالتين TrimLeft وTrimRight في الحزمتين القياسيتين strings وbytes نتائج غير متوقعة، فهل توجد أخطاء في تطبيقات هذه الدوال؟"},{depth:2,id:"ما-الفروق-بين-الدالتين-fmtprint-وfmtprintln",text:"ما الفروق بين الدالتين fmt.Print وfmt.Println؟"},{depth:2,id:"هل-يوجد-أي-فرق-بين-الدالتين-logprint-وlogprintln",text:"هل يوجد أي فرق بين الدالتين log.Print وlog.Println؟"},{depth:2,id:"هل-الدوال-fmtprint-وfmtprintln-وfmtprintf-متزامنة",text:"هل الدوال fmt.Print وfmt.Println وfmt.Printf متزامنة؟"},{depth:2,id:"ما-الفروق-بين-الدالتين-المدمجتين-printprintln-ودوال-الطباعة-المقابلة-لهما-في-الحزمتين-القياسيتين-fmt-وlog",text:"ما الفروق بين الدالتين المدمجتين print/println ودوال الطباعة المقابلة لهما في الحزمتين القياسيتين fmt وlog؟"},{depth:2,id:"ما-الفرق-بين-الأعداد-العشوائية-التي-تنتجها-الحزمة-القياسية-mathrand-والحزمة-القياسية-cryptorand",text:"ما الفرق بين الأعداد العشوائية التي تنتجها الحزمة القياسية math/rand والحزمة القياسية crypto/rand؟"},{depth:2,id:"لماذا-لا-توجد-دالة-mathround",text:"لماذا لا توجد دالة math.Round؟"},{depth:2,id:"ما-الأنواع-التي-لا-تدعم-المقارنات",text:"ما الأنواع التي لا تدعم المقارنات؟"},{depth:2,id:"لماذا-لا-تكون-قيمتا-nil-متساويتين-أحيانا",text:"لماذا لا تكون قيمتا nil متساويتين أحيانًا؟"},{depth:2,id:"لماذا-لا-يتشارك-النوعان-t1-وt2-النوع-الأساسي-نفسه-حتى-إذا-كان-النوعان-المختلفان-t1-وt2-يتشاركان-النوع-الأساسي-نفسه",text:"لماذا لا يتشارك النوعان []T1 و[]T2 النوع الأساسي نفسه حتى إذا كان النوعان المختلفان T1 وT2 يتشاركان النوع الأساسي نفسه؟"},{depth:2,id:"ما-القيم-التي-يمكن-أخذ-عنوانها-وما-القيم-التي-لا-يمكن",text:"ما القيم التي يمكن أخذ عنوانها وما القيم التي لا يمكن؟"},{depth:2,id:"لماذا-لا-يمكن-أخذ-عنوان-عناصر-الخريطة",text:"لماذا لا يمكن أخذ عنوان عناصر الخريطة؟"},{depth:2,id:"لماذا-تكون-عناصر-شريحة-غير-nil-قابلة-لأخذ-العنوان-دائما-حتى-لو-كانت-الشريحة-نفسها-غير-قابلة-لأخذ-العنوان",text:"لماذا تكون عناصر شريحة غير nil قابلة لأخذ العنوان دائمًا، حتى لو كانت الشريحة نفسها غير قابلة لأخذ العنوان؟"},{depth:2,id:"لأي-نوع-t-غير-مؤشر-وغير-واجهة-لماذا-تكون-مجموعة-طرق-t-دائما-مجموعة-فائقة-لمجموعة-طرق-t-وليس-العكس",text:"لأي نوع T غير مؤشر وغير واجهة، لماذا تكون مجموعة طرق *T دائمًا مجموعة فائقة لمجموعة طرق T، وليس العكس؟"},{depth:2,id:"ما-الأنواع-التي-يمكننا-تنفيذ-طرق-لها",text:"ما الأنواع التي يمكننا تنفيذ طرق لها؟"},{depth:2,id:"كيف-تعرف-قيما-غير-قابلة-للتغيير-في-go",text:"كيف تعرّف قيمًا غير قابلة للتغيير في Go؟"},{depth:2,id:"لماذا-لا-يوجد-نوع-حاوية-set-مدمج",text:"لماذا لا يوجد نوع حاوية set مدمج؟"},{depth:2,id:"ما-هو-byte-وما-هو-rune-وكيف-تحول-قيم-byte-وrune-إلى-نصوص",text:"ما هو byte؟ وما هو rune؟ وكيف تحوّل قيم []byte و[]rune إلى نصوص؟"},{depth:2,id:"كيف-تتعامل-مع-قيم-المؤشرات-ذريا",text:"كيف تتعامل مع قيم المؤشرات ذريًّا؟"},{depth:2,id:"ماذا-يعني-iota",text:"ماذا يعني iota؟"},{depth:2,id:"لماذا-لا-توجد-دالة-مدمجة-closed-للتحقق-مما-إذا-كانت-القناة-مغلقة-أم-لا",text:"لماذا لا توجد دالة مدمجة closed للتحقق مما إذا كانت القناة مغلقة أم لا؟"},{depth:2,id:"هل-من-الآمن-أن-تعيد-دالة-مؤشرات-إلى-متغيرات-محلية",text:"هل من الآمن أن تعيد دالة مؤشرات إلى متغيرات محلية؟"},{depth:2,id:"ماذا-تعني-كلمة-gopher-في-مجتمع-go",text:"ماذا تعني كلمة gopher في مجتمع Go؟"}],l=`<p>(هذه أسئلة شائعة غير رسمية حول Go. الأسئلة الرسمية موجودة <a href="https://golang.org/doc/faq">هنا</a>.)</p>
<p>الفهرس:</p>
<ul>
<li>المصرِّف ووقت التشغيل - <a href="#error-non-name">ماذا تعني رسالة خطأ التصريف <code>non-name **	- on left side of :=</code>؟</a></li>
<li><a href="#error-missing-left-brace">ماذا تعني رسالة خطأ التصريف <code>unexpected newline, expecting { after if clause</code>؟</a></li>
<li><a href="#error-declared-not-used">ماذا تعني رسالة خطأ المصرِّف <code>declared and not used</code>؟</a></li>
<li><a href="#map-iteration-order">هل يحافظ وقت تشغيل Go على ترتيب التكرار في الخرائط؟</a></li>
<li><a href="#compiler-field-padding">هل تقوم مصرِّفات Go بالحشو (padding) لضمان محاذاة الحقول في أنواع البنى؟</a></li>
<li><a href="#final-zero-size-field">لماذا يسهم الحقل الأخير من نوع صفري الحجم في بنية في حجم البنية أحيانًا؟</a></li>
<li><a href="#new-function">هل <code>new(T)</code> مجرد سكر نحوي لـ <code>var t T; (&amp;t)</code>؟</a></li>
<li><a href="#fatal-error-deadlock">ماذا تعني رسالة خطأ وقت التشغيل <code>all goroutines are asleep - deadlock</code>؟</a></li>
<li><a href="#_64-bit-alignment">هل الأعداد الصحيحة ذات 64 بت مضمونة المحاذاة على 64 بت حتى يمكن الوصول إليها ذريًّا؟</a></li>
<li><a href="#atomical-assignment">هل إسنادات القيم عمليات ذرية؟</a></li>
<li><a href="#zero-values-zero-bytes">هل تتكوّن كل قيمة صفرية من سلسلة بايتات صفرية في الذاكرة؟</a></li>
<li><a href="#function-inline">هل يدعم مصرِّف Go القياسي تضمين الدوال؟</a></li>
<li><a href="#finalizers">هل يمكنني استخدام الدوال النهائية (finalizers) كمُدمِّرات للكائنات؟</a></li>
<li>الحزم القياسية - <a href="#get-days-of-month">كيف تحصل على عدد أيام أي شهر بأقل عدد ممكن من أسطر الشيفرة؟</a></li>
<li><a href="#time-sleep-after">ما الفرق بين استدعاء الدالة <code>time.Sleep(d)</code> وعملية استقبال القناة <code>&lt;-time.After(d)</code>؟</a></li>
<li><a href="#trim">غالبًا ما تعيد استدعاءات الدالتين <code>TrimLeft</code> و<code>TrimRight</code> في الحزمتين القياسيتين <code>strings</code> و<code>bytes</code> نتائج غير متوقعة، فهل توجد أخطاء في تطبيقات هذه الدوال؟</a></li>
<li><a href="#fmt-print-println">ما الفروق بين الدالتين <code>fmt.Print</code> و<code>fmt.Println</code>؟</a></li>
<li><a href="#log-print-println">هل يوجد أي فرق بين الدالتين <code>log.Print</code> و<code>log.Println</code>؟</a></li>
<li><a href="#fmt-print-synced">هل الدوال <code>fmt.Print</code> و<code>fmt.Println</code> و<code>fmt.Printf</code> متزامنة؟</a></li>
<li><a href="#print-builtin-fmt-log">ما الفروق بين الدالتين المدمجتين <code>print</code>/<code>println</code> ودوال الطباعة المقابلة لهما في الحزمتين القياسيتين <code>fmt</code> و<code>log</code>؟</a></li>
<li><a href="#math-crypto-rand">ما الفرق بين الأعداد العشوائية التي تنتجها الحزمة القياسية <code>math/rand</code> والحزمة القياسية <code>crypto/rand</code>؟</a></li>
<li><a href="#math-round">لماذا لا توجد دالة <code>math.Round</code>؟</a></li>
<li>نظام الأنواع - <a href="#incomparable-types">ما الأنواع التي لا تدعم المقارنات؟</a></li>
<li><a href="#nil-equality">لماذا لا تكون قيمتا <code>nil</code> متساويتين أحيانًا؟</a></li>
<li><a href="#slice-conversion">لماذا لا يتشارك النوعان <code>[]T1</code> و<code>[]T2</code> النوع الأساسي نفسه حتى إذا كان النوعان المختلفان <code>T1</code> و<code>T2</code> يتشاركان النوع الأساسي نفسه؟</a></li>
<li><a href="#unaddressable-values">ما القيم التي يمكن أخذ عنوانها وما القيم التي لا يمكن؟</a></li>
<li><a href="#map-elements-are-unaddressable">لماذا لا يمكن أخذ عنوان عناصر الخريطة؟</a></li>
<li><a href="#slice-elements-always-addressable">لماذا تكون عناصر شريحة غير nil قابلة لأخذ العنوان دائمًا، حتى لو كانت الشريحة نفسها غير قابلة لأخذ العنوان؟</a></li>
<li><a href="#method-set-relation">لأي نوع <code>T</code> غير مؤشر وغير واجهة، لماذا تكون مجموعة طرق <code>*T</code> دائمًا مجموعة فائقة لمجموعة طرق <code>T</code>، وليس العكس؟</a></li>
<li><a href="#types-can-have-methods">ما الأنواع التي يمكننا تنفيذ طرق لها؟</a></li>
<li><a href="#declare-immutables">كيف تعرّف قيمًا غير قابلة للتغيير في Go؟</a></li>
<li><a href="#set-container-type">لماذا لا يوجد نوع حاوية <code>set</code> مدمج؟</a></li>
<li><a href="#byte-rune-slice-string">ما هو byte؟ وما هو rune؟ وكيف تحوّل قيم <code>[]byte</code> و<code>[]rune</code> إلى نصوص؟</a></li>
<li><a href="#pointer-atomic">كيف تتعامل مع قيم المؤشرات ذريًّا؟</a></li>
<li>أخرى - <a href="#about-iota">ماذا يعني <code>iota</code>؟</a></li>
<li><a href="#check-if-channels-closed">لماذا لا توجد دالة مدمجة <code>closed</code> للتحقق مما إذا كانت القناة مغلقة أم لا؟</a></li>
<li><a href="#return-local-pointers">هل من الآمن أن تعيد دالة مؤشرات إلى متغيرات محلية؟</a></li>
<li><a href="#gopher">ماذا تعني كلمة gopher في مجتمع Go؟</a></li>
</ul>
<p>المصرِّف ووقت التشغيل</p>
<h2 id="ماذا-تعني-رسالة-خطأ-التصريف-non-name-on-left-side-of">ماذا تعني رسالة خطأ التصريف <code>non-name *** on left side of :=</code>؟</h2>
<p>حتى الآن (Go 1.25)، توجد <a href="https://golang.org/ref/spec#Short_variable_declarations">قاعدة إلزامية</a> لتعريفات المتغيرات القصيرة:</p>
<p>يجب أن تكون جميع العناصر على الجانب الأيسر من <code>:=</code> <a href="https://golang.org/ref/spec#Identifiers">معرّفات</a> خالصة، ويجب أن يكون واحد منها على الأقل اسم متغير جديد.</p>
<p>وهذا يعني أن عناصر الحاويات (<code>x[i]</code>) وحقول البنى (<code>x.f</code>) وإشارات إلغاء المؤشر (<code>*p</code>) والمعرّفات المؤهَّلة (<code>aPackage.Value</code>) لا يمكن أن تظهر على الجانب الأيسر من <code>:=</code>.</p>
<p>حاليًا، توجد <a href="https://github.com/golang/go/issues/377">مسألة مفتوحة</a> (دُمجت مع <a href="https://github.com/golang/go/issues/6842">أخرى أكثر ارتباطًا</a>) لهذه المشكلة. يبدو أن الفريق الأساسي لـ Go يريد <a href="https://github.com/golang/go/issues/30318">ترك هذه المشكلة دون حل حاليًا</a>.</p>
<h2 id="ماذا-تعني-رسالة-خطأ-التصريف-unexpected-newline-expecting">ماذا تعني رسالة خطأ التصريف <code>unexpected newline, expecting { ...</code>؟</h2>
<p>في Go، لا يمكننا كسر سطر شيفرة عند أي موضع عشوائي. اقرأ <a href="/article/fundamentals/line-break-rules">قواعد كسر الأسطر في Go</a> للتفاصيل. ووفقًا لهذه القواعد، عمومًا، لا يجوز كسر أسطر الشيفرة قبل الأقواس المعقوفة المفتوحة مباشرة.</p>
<p>على سبيل المثال، الشيفرة التالية</p>
<pre><code class="language-go">
<span class="hljs-keyword">if</span> <span class="hljs-literal">true</span>
{
}

<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++
{
}

<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>
{
	<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>
}
</code></pre>
<p>ستُفسَّر على أنها</p>
<pre><code class="language-go">
<span class="hljs-keyword">if</span> <span class="hljs-literal">true</span>;
{
}

<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++;
{
}

<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>;
{
	<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>;
}
</code></pre>
<p>ستُبلّغ مصرِّفات Go عن خطأ عند كل قوس معقوف مفتوح <code>{</code>. لتجنّب هذه الأخطاء، ينبغي أن نعيد كتابة الشيفرة أعلاه كما يلي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">if</span> <span class="hljs-literal">true</span> {
}

<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">10</span>; i++ {
}

<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span> {
	<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>,
}
</code></pre>
<h2 id="ماذا-تعني-رسالة-خطأ-المصرف-declared-and-not-used">ماذا تعني رسالة خطأ المصرِّف <code>declared and not used</code>؟</h2>
<p>بالنسبة لمصرِّف Go القياسي، يجب استخدام كل متغير معرَّف في كتل الشيفرة المحلية كقيمة r-value (أي قيمة على الجانب الأيمن) مرة واحدة على الأقل.</p>
<p>لذا تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(x <span class="hljs-type">bool</span>)</span></span> {
	<span class="hljs-keyword">var</span> y = <span class="hljs-number">1</span> <span class="hljs-comment">// y معرَّف لكنه غير مستخدم (كقيمة r-value)</span>
	<span class="hljs-keyword">if</span> x {
		y = <span class="hljs-number">2</span> <span class="hljs-comment">// هنا يُستخدم y كقيمة على الجانب الأيسر</span>
	}
}
</code></pre>
<h2 id="هل-يحافظ-وقت-تشغيل-go-على-ترتيب-التكرار-في-الخرائط">هل يحافظ وقت تشغيل Go على ترتيب التكرار في الخرائط؟</h2>
<p>لا. تقول <a href="https://golang.org/ref/spec#For_range">مواصفة Go 1</a> إن ترتيب التكرار على خريطة غير محدَّد وليس مضمونًا أن يكون نفسه من تكرار إلى آخر. وبالنسبة لمصرِّف Go القياسي، فإن ترتيبات تكرار الخرائط عشوائية جزئيًّا دائمًا بدرجات متفاوتة. وإذا كنت تحتاج إلى ترتيب تكرار مستقر لخريطة ما، فيجب أن تحافظ على الترتيب بنفسك. اقرأ <a href="https://go.dev/blog/maps#iteration-order">خرائط Go عمليًّا</a> لمزيد من المعلومات.</p>
<p>ومع ذلك، لاحظ أنه منذ Go 1.12، أصبح ترتيب المدخلات في نتيجة الطباعة لدوال الطباعة في الحزم القياسية مرتبًا دائمًا.</p>
<h2 id="هل-تقوم-مصرفات-go-بالحشو-لضمان-محاذاة-الحقول-في-أنواع-البنى">هل تقوم مصرِّفات Go بالحشو لضمان محاذاة الحقول في أنواع البنى؟</h2>
<p>على الأقل بالنسبة لمصرِّف Go القياسي وgccgo، الجواب نعم. وعدد البايتات التي ستُحشى يعتمد على نظام التشغيل والمصرِّف. اقرأ <a href="/article/fundamentals/memory-layout#size-and-padding">تخطيطات الذاكرة</a> للتفاصيل.</p>
<p>لن تعيد مصرِّفات Go ترتيب حقول البنية لتقليل أحجام قيم البنى. فقد يسبب فعل ذلك بعض النتائج غير المتوقعة. ومع ذلك، يمكن للمبرمجين تقليل الحشو بإعادة ترتيب الحقول يدويًّا.</p>
<h2 id="لماذا-يسهم-الحقل-الأخير-من-نوع-صفري-الحجم-في-بنية-في-حجم-البنية-أحيانا">لماذا يسهم الحقل الأخير من نوع صفري الحجم في بنية في حجم البنية أحيانًا؟</h2>
<p>في التطبيق الحالي لوقت تشغيل Go القياسي، ما دامت كتلة ذاكرة ما مُشارًا إليها من مؤشر نشط واحد على الأقل، فلن تُعتبر تلك الكتلة نفايات ولن تُجمع.</p>
<p>يمكن أخذ عناوين جميع حقول قيمة بنية قابلة لأخذ العنوان. وإذا كان حجم الحقل الأخير في قيمة بنية غير صفرية الحجم صفرًا، فإن أخذ عنوان الحقل الأخير في قيمة البنية سيعيد عنوانًا يقع خارج كتلة الذاكرة المخصَّصة لقيمة البنية. وقد يشير العنوان المُعاد إلى كتلة ذاكرة مخصَّصة أخرى تلي مباشرة الكتلة المخصَّصة لقيمة البنية غير صفرية الحجم. وما دام العنوان المُعاد مخزَّنًا في قيمة مؤشر نشطة، فلن تُجمع كتلة الذاكرة المخصَّصة الأخرى كنفايات، ما قد يسبب تسرّبًا في الذاكرة.</p>
<p>لتجنّب هذه الأنواع من مشكلات تسرّب الذاكرة، سيضمن مصرِّف Go القياسي أن أخذ عنوان الحقل الأخير في بنية غير صفرية الحجم لن يعيد أبدًا عنوانًا يقع خارج كتلة الذاكرة المخصَّصة للبنية. ويحقّق مصرِّف Go القياسي ذلك بحشو بعض البايتات بعد الحقل الأخير صفري الحجم عند الحاجة.</p>
<p>إذا كانت أنواع جميع الحقول في نوع بنية ما صفرية الحجم (بحيث تكون البنية أيضًا نوعًا صفري الحجم)، فلا حاجة إلى حشو بايتات في البنية، لأن مصرِّف Go القياسي يعامل كتل الذاكرة صفرية الحجم معاملة خاصة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;unsafe&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T1 <span class="hljs-keyword">struct</span> {
		a <span class="hljs-keyword">struct</span>{}
		x <span class="hljs-type">int64</span>
	}
	fmt.Println(unsafe.Sizeof(T1{})) <span class="hljs-comment">// 8</span>

	<span class="hljs-keyword">type</span> T2 <span class="hljs-keyword">struct</span> {
		x <span class="hljs-type">int64</span>
		a <span class="hljs-keyword">struct</span>{}
	}
	fmt.Println(unsafe.Sizeof(T2{})) <span class="hljs-comment">// 16</span>
}
</code></pre>
<p>انظر أيضًا <a href="https://go.dev/doc/faq#zero_size_types">هذا البند في الأسئلة الشائعة الرسمية</a>.</p>
<h2 id="هل-newt-مجرد-سكر-نحوي-لـ-var-t-t-ampt">هل <code>new(T)</code> مجرد سكر نحوي لـ <code>var t T; (&amp;t)</code>؟</h2>
<p>عمومًا يمكننا التفكير بذلك، رغم أنه قد تكون هناك بعض الفروق الدقيقة بين الاثنين حسب تطبيقات المصرِّفات. وقد تكون كتلة الذاكرة التي يخصّصها <code>new</code> على المكدس أو على الكومة.</p>
<h2 id="ماذا-تعني-رسالة-خطأ-وقت-التشغيل-all-goroutines-are-asleep-deadlock">ماذا تعني رسالة خطأ وقت التشغيل <code>all goroutines are asleep - deadlock</code>؟</h2>
<p>كلمة asleep ليست دقيقة هنا، فهي تعني في الواقع حالة الحجب.</p>
<p>وبما أن الـ goroutine المحجوبة لا يمكن تحريرها إلا بواسطة goroutine أخرى، فإذا دخلت جميع الـ goroutines في برنامج ما حالة الحجب، فستبقى كلها في حالة الحجب إلى الأبد. وهذا يعني أن البرنامج في حالة جمود. ولا يُتوقّع أبدًا أن يكون برنامج يعمل بشكل طبيعي في حالة جمود، لذا يجعل وقت تشغيل Go القياسي البرنامج ينهار ويخرج.</p>
<h2 id="هل-الأعداد-الصحيحة-ذات-64-بت-مضمونة-المحاذاة-على-64-بت-حتى-يمكن-الوصول-إليها-ذريا">هل الأعداد الصحيحة ذات 64 بت مضمونة المحاذاة على 64 بت حتى يمكن الوصول إليها ذريًّا؟</h2>
<p>يجب أن تكون العناوين التي تُمرَّر إلى دوال 64 بت في حزمة <code>sync/atomic</code> محاذاة على 64 بت، وإلا فقد تُسبّب استدعاءات هذه الدوال panic في وقت التشغيل.</p>
<p>بالنسبة لمصرِّف Go القياسي ومصرِّف gccgo، على معماريات 64 بت، الأعداد الصحيحة ذات 64 بت مضمونة المحاذاة على 64 بت. لذا يمكن الوصول إليها ذريًّا دائمًا دون أي مشكلات.</p>
<p>على معماريات 32 بت، الأعداد الصحيحة ذات 64 بت مضمونة المحاذاة على 32 بت فقط. لذا قد يسبب الوصول ذريًّا إلى كثير من الأعداد الصحيحة ذات 64 بت حدوث panics. ومع ذلك، توجد بعض الطرق لضمان إمكانية الاعتماد على محاذاة بعض الأعداد الصحيحة ذات 64 بت على 64 بت. اقرأ <a href="/article/fundamentals/memory-layout#64bit-atomic-operation">تخطيطات الذاكرة في Go</a> للتفاصيل.</p>
<h2 id="هل-إسنادات-القيم-عمليات-ذرية">هل إسنادات القيم عمليات ذرية؟</h2>
<p>لا بالنسبة لمصرِّف Go القياسي، حتى لو كانت أحجام القيم المُسنَدة بحجم الكلمات الأصلية للمعالج.</p>
<p>اقرأ <a href="https://golang.org/doc/faq#What_operations_are_atomic_What_about_mutexes">السؤال الرسمي</a> لمزيد من التفاصيل.</p>
<h2 id="هل-تتكون-كل-قيمة-صفرية-من-سلسلة-بايتات-صفرية-في-الذاكرة">هل تتكوّن كل قيمة صفرية من سلسلة بايتات صفرية في الذاكرة؟</h2>
<p>بالنسبة لمعظم الأنواع، هذا صحيح. لكن ينبغي أن نعلم أن هذا يعتمد على المصرِّف. فمثلاً، بالنسبة لمصرِّف Go القياسي، العبارة خاطئة في بعض القيم الصفرية لأنواع النصوص وأنواع الأعداد العشرية.</p>
<p>الدليل:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;unsafe&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// الحالة 1:</span>
	<span class="hljs-keyword">var</span> s = <span class="hljs-string">&quot;abc&quot;</span>[<span class="hljs-number">0</span>:<span class="hljs-number">0</span>]
	fmt.Println(s == <span class="hljs-string">&quot;&quot;</span>) <span class="hljs-comment">// true</span>
	<span class="hljs-keyword">var</span> addr = unsafe.StringData(s)
	fmt.Println(addr) <span class="hljs-comment">// &lt;a-non-zero-value&gt;</span>

	<span class="hljs-comment">// الحالة 2:</span>
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">0.0</span>
	<span class="hljs-keyword">var</span> y = -x
	fmt.Println(y == <span class="hljs-number">0</span>) <span class="hljs-comment">// true</span>
	<span class="hljs-keyword">var</span> n = *(*<span class="hljs-type">uintptr</span>)(unsafe.Pointer(&amp;y))
	fmt.Println(n) <span class="hljs-comment">// 9223372036854775808</span>
}
</code></pre>
<p>وبالعكس، بالنسبة لجميع المعماريات التي يدعمها مصرِّف Go القياسي حاليًا، إذا كانت جميع البايتات في قيمة ما صفرية، فيجب أن تكون القيمة قيمة صفرية لنوعها. ومع ذلك، لا تضمن مواصفة Go ذلك. سمعت أنه على بعض المعالجات القديمة جدًّا، لا تكون المؤشرات nil صفرية في الذاكرة.</p>
<h2 id="هل-يدعم-مصرف-go-القياسي-تضمين-الدوال">هل يدعم مصرِّف Go القياسي تضمين الدوال؟</h2>
<p>نعم، يدعم مصرِّف Go القياسي تضمين الدوال. وسيقوم المصرِّف تلقائيًّا بتضمين بعض الدوال القصيرة جدًّا التي تستوفي متطلبات معينة. وقد تتغيّر متطلبات التضمين المحددة من إصدار إلى آخر.</p>
<p>حاليًا (سلسلة أدوات Go 1.25)، بالنسبة لمصرِّف Go القياسي:</p>
<ul>
<li>لا توجد طرق صريحة لتحديد الدوال التي ينبغي تضمينها في برامج المستخدمين.</li>
<li>يعطّل خيار البناء <code>-gcflags &quot;-l&quot;</code> التضمين عالميًّا، ما يمنع توسيع جميع الدوال بالتضمين.</li>
<li>في برامج المستخدمين، لا توجد طرق رسمية لمنع تضمين دوال معينة. يمكنك إضافة توجيه <code>//go:noinline</code> في سطر قبل تعريف دالة لمنع تضمينها، لكن هذه الطريقة غير مضمونة العمل دائمًا في المستقبل.</li>
</ul>
<h2 id="هل-يمكنني-استخدام-الدوال-النهائية-كمدمرات-للكائنات">هل يمكنني استخدام الدوال النهائية كمُدمِّرات للكائنات؟</h2>
<p>في برامج Go، يمكننا تعيين دالة نهائية (finalizer) لكائن باستخدام الدالة <code>runtime.SetFinalizer</code>. عمومًا، ستُستدعى الدالة النهائية قبل جمع الكائن كنفايات. لكن الدوال النهائية لم يُقصد بها أبدًا أن تُستخدم كمُدمِّرات للكائنات. فالدوال النهائية المعيَّنة بواسطة <code>runtime.SetFinalizer</code> ليس مضمونًا أن تعمل. لذا لا ينبغي أن تعتمد على الدوال النهائية في صحة برنامجك.</p>
<p>الغرض الرئيسي من الدوال النهائية هو السماح لمسؤولي صيانة مكتبة ما بتعويض المشكلات الناتجة عن استخدام خاطئ للمكتبة. فمثلاً، إذا استخدم مبرمج <code>os.Open</code> لفتح ملفات كثيرة لكنه نسي إغلاقها بعد استخدامها، فسيحتفظ البرنامج بكثير من واصفات الملفات حتى يخرج البرنامج. وهذا مثال كلاسيكي على تسرّب الموارد. ولتجنّب احتفاظ البرنامج بعدد كبير جدًّا من واصفات الملفات، سيعيّن مسؤولو صيانة حزمة <code>os</code> دالة نهائية على كل كائن <code>os.File</code> يُنشأ. وستُغلق الدالة النهائية واصف الملف المخزَّن في كائن <code>os.File</code>. وكما ذُكر أعلاه، ليس مضمونًا استدعاء الدوال النهائية. فهي تُستخدم فقط لجعل نطاق تسرّب الموارد أصغر ما يمكن.</p>
<p>لإضافة أفضل الممارسات ومزيد من الحالات التي لا تعمل فيها الدالة النهائية.</p>
<p>لاحظ أن بعض الدوال النهائية لن تُستدعى أبدًا بالتأكيد، وأن تعيين الدوال النهائية بشكل غير صحيح سيمنع أحيانًا جمع بعض الكائنات كنفايات. اقرأ <a href="https://golang.org/pkg/runtime/#SetFinalizer">توثيق دالة runtime.SetFinalizer</a> للحصول على مزيد من التفاصيل.</p>
<p>الحزم القياسية</p>
<h2 id="كيف-تحصل-على-عدد-أيام-أي-شهر-بأقل-عدد-ممكن-من-الأسطر">كيف تحصل على عدد أيام أي شهر بأقل عدد ممكن من الأسطر؟</h2>
<p>افترض أن السنة والشهر المُدخَلين من التقويم الميلادي (يناير هو 1).</p>
<pre><code class="language-go">
days := time.Date(year, month+<span class="hljs-number">1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, time.UTC).Day()
</code></pre>
<p>بالنسبة لواجهات وقت Go البرمجية، النطاق المعتاد للشهر هو <code>[1, 12]</code> ويوم بداية كل شهر هو <code>1</code>. ووقت بداية الشهر <code>m</code> في السنة <code>y</code> هو <code>time.Date(y, m, 1, 0, 0, 0, 0, time.UTC)</code>. ويمكن أن تكون المعطيات المُمرَّرة إلى <code>time.Date</code> خارج نطاقاتها المعتادة وستُطبَّع أثناء التحويل. فمثلاً، سيُحوَّل 32 يناير إلى 1 فبراير.</p>
<p>إليك بعض أمثلة استخدام <code>time.Date</code> في Go:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;time&quot;</span>
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// 2017-02-01 00:00:00 +0000 UTC</span>
	fmt.Println(time.Date(<span class="hljs-number">2017</span>, <span class="hljs-number">1</span>, <span class="hljs-number">32</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, time.UTC))

	<span class="hljs-comment">// 2017-01-31 23:59:59.999999999 +0000 UTC</span>
	fmt.Println(time.Date(<span class="hljs-number">2017</span>, <span class="hljs-number">1</span>, <span class="hljs-number">32</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">-1</span>, time.UTC))

	<span class="hljs-comment">// 2017-01-31 00:00:00 +0000 UTC</span>
	fmt.Println(time.Date(<span class="hljs-number">2017</span>, <span class="hljs-number">2</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, time.UTC))

	<span class="hljs-comment">// 2016-12-31 00:00:00 +0000 UTC</span>
	fmt.Println(time.Date(<span class="hljs-number">2016</span>, <span class="hljs-number">13</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, time.UTC))

	<span class="hljs-comment">// 2017-02-01 00:00:00 +0000 UTC</span>
	fmt.Println(time.Date(<span class="hljs-number">2016</span>, <span class="hljs-number">13</span>, <span class="hljs-number">32</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, time.UTC))
}
</code></pre>
<h2 id="ما-الفرق-بين-استدعاء-الدالة-timesleepd-وعملية-استقبال-القناة-lt-timeafterd">ما الفرق بين استدعاء الدالة <code>time.Sleep(d)</code> وعملية استقبال القناة <code>&lt;-time.After(d)</code>؟</h2>
<p>كلا الاثنين سيوقفان تنفيذ الـ goroutine الحالية لمدة معينة. والفرق هو أن استدعاء الدالة <code>time.Sleep(d)</code> سيجعل الـ goroutine الحالية تدخل الحالة الفرعية للنوم، لكنها تبقى في <a href="/article/fundamentals/control-flows-more#states-of-goroutine">حالة التشغيل</a>، في حين أن عملية استقبال القناة <code>&lt;-time.After(d)</code> ستجعل الـ goroutine الحالية تدخل حالة الحجب.</p>
<h2 id="غالبا-ما-تعيد-استدعاءات-الدالتين-trimleft-وtrimright-في-الحزمتين-القياسيتين-strings-وbytes-نتائج-غير-متوقعة-فهل-توجد-أخطاء-في-تطبيقات-هذه-الدوال">غالبًا ما تعيد استدعاءات الدالتين <code>TrimLeft</code> و<code>TrimRight</code> في الحزمتين القياسيتين <code>strings</code> و<code>bytes</code> نتائج غير متوقعة، فهل توجد أخطاء في تطبيقات هذه الدوال؟</h2>
<p>آها، ربما توجد أخطاء في التطبيقات، لكن لم يُؤكَّد أي منها حتى الآن. وإذا كانت النتائج المُعادة غير متوقعة، فالأرجح أن توقعاتك غير صحيحة.</p>
<p>توجد دوال تقليم (trim) كثيرة في الحزمتين القياسيتين <code>strings</code> و<code>bytes</code>. ويمكن تصنيف هذه الدوال إلى مجموعتين:</p>
<ol>
<li><code>Trim</code> و<code>TrimLeft</code> و<code>TrimRight</code> و<code>TrimSpace</code> و<code>TrimFunc</code> و<code>TrimLeftFunc</code> و<code>TrimRightFunc</code>. ستقوم هذه الدوال بتقليم جميع نقاط شيفرة Unicode (المعروفة أيضًا بـ runes) المشفَّرة بـ UTF-8 البادئة أو اللاحقة التي تستوفي الشروط المحدَّدة أو الضمنية (<code>TrimSpace</code> تعني ضمنًا تقليم جميع أنواع المسافات البيضاء). وسيُفحص كل rune بادئ أو لاحق حتى يُعثر على rune لا يستوفي الشروط المحدَّدة أو الضمنية.</li>
<li><code>TrimPrefix</code> و<code>TrimSuffix</code>. ستقوم الدالتان بتقليم النصوص الفرعية (أو الشرائح الفرعية) للبادئة أو اللاحقة المحدَّدة كوحدة واحدة.</li>
</ol>
<p><a href="https://github.com/golang/go/issues/19172">بعض</a> <a href="https://github.com/golang/go/issues/18160">المبرمجين</a> <a href="https://github.com/golang/go/issues/14657">أساؤوا</a> <a href="https://github.com/golang/go/issues/19371">استخدام</a> الدالتين <code>TrimLeft</code> و<code>TrimRight</code> كدالتَي <code>TrimPrefix</code> و<code>TrimSuffix</code> عند استخدام دوال التقليم لأول مرة. وبالتأكيد، من المرجح جدًّا ألا تكون النتائج المُعادة كما هو متوقع.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;strings&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = <span class="hljs-string">&quot;abaay森z众xbbab&quot;</span>
	o := fmt.Println
	o(strings.TrimPrefix(s, <span class="hljs-string">&quot;ab&quot;</span>)) <span class="hljs-comment">// aay森z众xbbab</span>
	o(strings.TrimSuffix(s, <span class="hljs-string">&quot;ab&quot;</span>)) <span class="hljs-comment">// abaay森z众xbb</span>
	o(strings.TrimLeft(s, <span class="hljs-string">&quot;ab&quot;</span>))   <span class="hljs-comment">// y森z众xbbab</span>
	o(strings.TrimRight(s, <span class="hljs-string">&quot;ab&quot;</span>))  <span class="hljs-comment">// abaay森z众x</span>
	o(strings.Trim(s, <span class="hljs-string">&quot;ab&quot;</span>))       <span class="hljs-comment">// y森z众x</span>
	o(strings.TrimFunc(s, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(r <span class="hljs-type">rune</span>)</span></span> <span class="hljs-type">bool</span> {
		<span class="hljs-keyword">return</span> r &lt; <span class="hljs-number">128</span> <span class="hljs-comment">// تقليم جميع أحرف ascii</span>
	})) <span class="hljs-comment">// 森z众</span>
}
</code></pre>
<h2 id="ما-الفروق-بين-الدالتين-fmtprint-وfmtprintln">ما الفروق بين الدالتين <code>fmt.Print</code> و<code>fmt.Println</code>؟</h2>
<p>ستكتب الدالة <code>fmt.Println</code> دائمًا مسافة بين معطيين متجاورين، في حين أن الدالة <code>fmt.Print</code> ستكتب مسافة بين معطيين متجاورين فقط إذا لم يكن كلا المعطيين المتجاورين (أي قيمتيهما الملموستين) من نوع النص.</p>
<p>وثمة فرق آخر هو أن <code>fmt.Println</code> ستكتب محرف سطر جديد في النهاية، لكن الدالة <code>fmt.Print</code> لن تفعل ذلك.</p>
<h2 id="هل-يوجد-أي-فرق-بين-الدالتين-logprint-وlogprintln">هل يوجد أي فرق بين الدالتين <code>log.Print</code> و<code>log.Println</code>؟</h2>
<p>الفرق بين الدالتين <code>log.Print</code> و<code>log.Println</code> هو نفسه الفرق الأول بين الدالتين <code>fmt.Print</code> و<code>fmt.Println</code> المذكور في السؤال السابق.</p>
<p>ستكتب كلتا الدالتين محرف سطر جديد في النهاية.</p>
<h2 id="هل-الدوال-fmtprint-وfmtprintln-وfmtprintf-متزامنة">هل الدوال <code>fmt.Print</code> و<code>fmt.Println</code> و<code>fmt.Printf</code> متزامنة؟</h2>
<p>لا، هذه الدوال ليست متزامنة. استخدم بدلاً منها الدوال المقابلة في الحزمة القياسية <code>log</code> عند الحاجة إلى التزامن. ويمكنك استدعاء <code>log.SetFlags(0)</code> لإزالة البادئة من كل سطر سجل.</p>
<h2 id="ما-الفروق-بين-الدالتين-المدمجتين-printprintln-ودوال-الطباعة-المقابلة-لهما-في-الحزمتين-القياسيتين-fmt-وlog">ما الفروق بين الدالتين المدمجتين <code>print</code>/<code>println</code> ودوال الطباعة المقابلة لهما في الحزمتين القياسيتين <code>fmt</code> و<code>log</code>؟</h2>
<p>إلى جانب الفرق المذكور في السؤال السابق، توجد بعض الفروق الأخرى بين مجموعات الدوال الثلاث.</p>
<ol>
<li>ستكتب الدالتان المدمجتان <code>print</code>/<code>println</code> إلى الخطأ القياسي. وستكتب دوال الطباعة في الحزمة القياسية <code>fmt</code> إلى الخرج القياسي. وستكتب دوال الطباعة في الحزمة القياسية <code>log</code> إلى الخطأ القياسي افتراضيًّا، رغم أنه يمكن تغيير ذلك باستخدام الدالة <code>log.SetOutput</code>.</li>
<li>لا يمكن لاستدعاءات الدالتين المدمجتين <code>print</code>/<code>println</code> أن تأخذ معطيات من نوع مصفوفة أو بنية.</li>
<li>بالنسبة لمعطٍ من نوع مركّب، ستكتب الدالتان المدمجتان <code>print</code>/<code>println</code> عناوين أجزاء القيمة الأساسية للمعطى، في حين تحاول دوال الطباعة في الحزمتين القياسيتين <code>fmt</code> و<code>log</code> كتابة القيمة الحرفية للقيم الديناميكية لمعطيات الواجهة.</li>
<li>لن تجعل استدعاءات الدالتين المدمجتين <code>print</code>/<code>println</code> القيم المُشار إليها بواسطة معطيات الاستدعاءات تهرب إلى الكومة، في حين أن دوال الطباعة في الحزمتين القياسيتين <code>fmt</code> و<code>log</code> ستفعل ذلك.</li>
<li>إذا كان لمعطٍ ما طريقة <code>String() string</code> أو <code>Error() string</code>، فستحاول دوال الطباعة في الحزمتين القياسيتين <code>fmt</code> و<code>log</code> استدعاء تلك الطريقة عند كتابة المعطى، في حين أن الدالتين المدمجتين <code>print</code>/<code>println</code> ستتجاهلان طرق المعطيات.</li>
<li>ليس مضمونًا أن توجد الدالتان المدمجتان <code>print</code>/<code>println</code> في إصدارات Go المستقبلية.</li>
</ol>
<h2 id="ما-الفرق-بين-الأعداد-العشوائية-التي-تنتجها-الحزمة-القياسية-mathrand-والحزمة-القياسية-cryptorand">ما الفرق بين الأعداد العشوائية التي تنتجها الحزمة القياسية <code>math/rand</code> والحزمة القياسية <code>crypto/rand</code>؟</h2>
<p>الأعداد شبه العشوائية (pseudo random) التي تنتجها الحزمة القياسية <code>math/rand</code> حتمية بالنسبة لبذرة (seed) معطاة. والأعداد العشوائية المنتَجة ليست جيدة للسياقات الحساسة أمنيًّا. ولأغراض الأمان التشفيري، ينبغي أن نستخدم الأعداد شبه العشوائية التي تنتجها الحزمة القياسية <code>crypto/rand</code>.</p>
<h2 id="لماذا-لا-توجد-دالة-mathround">لماذا لا توجد دالة <code>math.Round</code>؟</h2>
<p>توجد دالة <code>math.Round</code>، لكن منذ Go 1.10 فقط. فقد أُضيفت دالتان جديدتان، <code>math.Round</code> و<code>math.RoundToEven</code>، منذ Go 1.10.</p>
<p>قبل Go 1.10، أُنفق الكثير من الوقت والجهد في <a href="https://github.com/golang/go/issues/4594">مناقشة</a> ما إذا كان ينبغي إضافة دالة <code>math.Round</code> إلى الحزمة القياسية أم لا. وفي النهاية، اعتُمد الاقتراح.</p>
<p>نظام الأنواع</p>
<h2 id="ما-الأنواع-التي-لا-تدعم-المقارنات">ما الأنواع التي لا تدعم المقارنات؟</h2>
<p>الأنواع التالية لا تدعم المقارنات:</p>
<ul>
<li>map</li>
<li>slice</li>
<li>function</li>
<li>أنواع البنى التي تحتوي على حقول غير قابلة للمقارنة</li>
<li>أنواع المصفوفات التي تكون أنواع عناصرها غير قابلة للمقارنة</li>
</ul>
<p>لا يمكن استخدام الأنواع التي لا تدعم المقارنات كنوع مفتاح لأنواع الخرائط.</p>
<p>لاحظ أنه:</p>
<ul>
<li>رغم أن أنواع الخرائط والشرائح والدوال لا تدعم المقارنات، يمكن مقارنة قيمها بالمعرّف المجرّد <code>nil</code>.</li>
<li><a href="/article/fundamentals/interface#comparison">مقارنة قيمتي واجهة</a> باستخدام <code>==</code> ستُسبّب panic في وقت التشغيل إذا كان النوعان الديناميكيان لقيمتي الواجهة متطابقين وغير قابلين للمقارنة.</li>
</ul>
<p>ولمعرفة سبب عدم دعم أنواع الشرائح والخرائط والدوال للمقارنة، اقرأ <a href="https://golang.org/doc/faq#map_keys">هذا الجواب</a> في الأسئلة الشائعة الرسمية لـ Go.</p>
<h2 id="لماذا-لا-تكون-قيمتا-nil-متساويتين-أحيانا">لماذا لا تكون قيمتا <code>nil</code> متساويتين أحيانًا؟</h2>
<p>(<a href="https://golang.org/doc/faq#nil_error">الجواب</a> في الأسئلة الشائعة الرسمية لـ Go قد يجيب أيضًا عن هذا السؤال.)</p>
<p>يمكن النظر إلى قيمة واجهة كصندوق يُستخدم لتغليف القيم غير الواجهية. ولا يمكن تغليف (تضمين) سوى القيم التي تنفّذ أنواعها نوع قيمة الواجهة داخل قيمة الواجهة. وفي Go، توجد عدة أنواع من الأنواع التي تُمثَّل قيمها الصفرية بالمعرّف المُعرَّف مسبقًا <code>nil</code>. وقيمة الواجهة التي لا تغلّف شيئًا هي قيمة واجهة صفرية، أي قيمة واجهة nil. غير أن قيمة الواجهة التي تغلّف قيمة غير واجهية تساوي nil تغلّف شيئًا ما، لذا فهي ليست قيمة واجهة nil ولا تساويها.</p>
<p>وعند مقارنة قيمة واجهة nil وقيمة غير واجهية تساوي nil (بافتراض إمكانية مقارنتهما)، ستُحوَّل القيمة غير الواجهية التي تساوي nil إلى نوع قيمة الواجهة nil قبل إجراء المقارنة. ونتيجة التحويل هي قيمة واجهة تغلّف نسخة من القيمة غير الواجهية. وقيمة الواجهة الناتجة تغلّف شيئًا ما، لذا فهي ليست قيمة الواجهة nil ولا تساويها.</p>
<p>اقرأ <a href="/article/fundamentals/interface">الواجهات في Go</a> و<a href="/article/fundamentals/nil">قيم nil في Go</a> للحصول على شروح مفصلة.</p>
<p>على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> pi *<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> pb *<span class="hljs-type">bool</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = pi
	<span class="hljs-keyword">var</span> y <span class="hljs-keyword">interface</span>{} = pb
	<span class="hljs-keyword">var</span> z <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">nil</span>

	fmt.Println(x == y)   <span class="hljs-comment">// false</span>
	fmt.Println(x == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// false</span>
	fmt.Println(y == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// false</span>
	fmt.Println(x == z)   <span class="hljs-comment">// false</span>
	fmt.Println(y == z)   <span class="hljs-comment">// false</span>
}
</code></pre>
<h2 id="لماذا-لا-يتشارك-النوعان-t1-وt2-النوع-الأساسي-نفسه-حتى-إذا-كان-النوعان-المختلفان-t1-وt2-يتشاركان-النوع-الأساسي-نفسه">لماذا لا يتشارك النوعان <code>[]T1</code> و<code>[]T2</code> النوع الأساسي نفسه حتى إذا كان النوعان المختلفان <code>T1</code> و<code>T2</code> يتشاركان النوع الأساسي نفسه؟</h2>
<p>(يبدو أن الأسئلة الشائعة الرسمية لـ Go أضافت أيضًا <a href="https://golang.org/doc/faq#convert_slice_with_same_underlying_type">سؤالاً مشابهًا</a> منذ وقت ليس ببعيد.)</p>
<p>في Go، لا يمكن تحويل قيم نوع شريحة إلى نوع شريحة آخر دون استخدام <a href="/article/fundamentals/unsafe">آليات <code>unsafe</code></a> إلا إذا كان نوعا الشريحتين يتشاركان <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الأساسي</a> نفسه. (<a href="/article/fundamentals/value-conversions-assignments-and-comparisons">هذا المقال</a> يسرد القائمة الكاملة لقواعد تحويل القيم.)</p>
<p>النوع الأساسي لنوع مركّب غير مسمّى هو النوع المركّب نفسه. لذا حتى إذا كان نوعان مختلفان <code>T1</code> و<code>T2</code> يتشاركان النوع الأساسي نفسه، فالنوعان <code>[]T1</code> و<code>[]T2</code> ما زالا نوعين مختلفين، لذا فإن نوعيهما الأساسيين مختلفان أيضًا، ما يعني أنه لا يمكن تحويل قيم أحدهما إلى الآخر.</p>
<p>وأسباب عدم تطابق النوعين الأساسيين لـ <code>[]T1</code> و<code>[]T2</code> هي:</p>
<ul>
<li>أن الحاجة إلى تحويل قيم <code>[]T1</code> و<code>[]T2</code> إحداهما إلى الأخرى ليست قوية عمليًّا.</li>
<li>لجعل <a href="/article/fundamentals/type-system-overview#underlying-type">قواعد تتبّع النوع الأساسي</a> أبسط.</li>
</ul>
<p>والأسباب نفسها تنطبق أيضًا على الأنواع المركّبة الأخرى. فمثلاً، النوعان <code>map[T]T1</code> و<code>map[T]T2</code> لا يتشاركان النوع الأساسي نفسه أيضًا حتى إذا كان <code>T1</code> و<code>T2</code> يتشاركان النوع الأساسي نفسه.</p>
<p>من الممكن تحويل قيم من النوع <code>[]T1</code> إلى <code>[]T2</code> باستخدام آليات <code>unsafe</code>، لكن لا يُوصى بذلك عمومًا:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>

	<span class="hljs-keyword">var</span> a = []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	<span class="hljs-keyword">var</span> b = *(*[]MyInt)(unsafe.Pointer(&amp;a))
	b[<span class="hljs-number">0</span>]= <span class="hljs-number">123</span>
	fmt.Println(a) <span class="hljs-comment">// [123 8 9]</span>
	fmt.Println(b) <span class="hljs-comment">// [123 8 9]</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, a) <span class="hljs-comment">// []int</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, b) <span class="hljs-comment">// []main.MyInt</span>
}
</code></pre>
<h2 id="ما-القيم-التي-يمكن-أخذ-عنوانها-وما-القيم-التي-لا-يمكن">ما القيم التي يمكن أخذ عنوانها وما القيم التي لا يمكن؟</h2>
<p>لا يمكننا أخذ عنوان القيم التالية:</p>
<ul>
<li>البايتات في النصوص</li>
<li>عناصر الخرائط</li>
<li>القيم الديناميكية لقيم الواجهات (المكشوفة بواسطة تأكيدات النوع)</li>
<li>القيم الثابتة (بما فيها الثوابت المسمّاة والقيم الحرفية)</li>
<li>دوال مستوى الحزمة</li>
<li>الطرق (المستخدمة كقيم دوال)</li>
<li>القيم الوسيطة - استدعاءات الدوال</li>
<li>تحويلات القيم الصريحة</li>
<li>جميع أنواع العمليات، باستثناء عمليات إلغاء المؤشر، ولكن بما فيها: - عمليات استقبال القنوات</li>
<li>عمليات النصوص الفرعية</li>
<li>عمليات الشرائح الفرعية</li>
<li>الجمع والطرح والضرب والقسمة، إلخ.</li>
</ul>
<p>لاحظ أن هناك سكرًا نحويًّا في Go، <code>&amp;T{}</code>، وهو صيغة مختصرة لـ <code>tmp := T{}; (&amp;tmp)</code>. ومع ذلك، رغم أن <code>&amp;T{}</code> قانوني، فإن القيمة الحرفية <code>T{}</code> ما زالت غير قابلة لأخذ العنوان.</p>
<p>ويمكن أخذ عنوان القيم التالية:</p>
<ul>
<li>المتغيرات</li>
<li>حقول البنى القابلة لأخذ العنوان</li>
<li>عناصر المصفوفات القابلة لأخذ العنوان</li>
<li>عناصر أي شرائح (سواء كانت الشرائح قابلة لأخذ العنوان أم لا)</li>
<li>عمليات إلغاء المؤشر</li>
</ul>
<h2 id="لماذا-لا-يمكن-أخذ-عنوان-عناصر-الخريطة">لماذا لا يمكن أخذ عنوان عناصر الخريطة؟</h2>
<p>السبب الأول هو أنه سيتعارض مع عملية إدارة الذاكرة الداخلية للخرائط. في Go، صُمِّمت الخريطة كحاوية يمكن أن تحتوي على عدد غير محدود من المدخلات إذا توافرت الذاكرة. ولضمان كفاءة جيدة في فهرسة عناصر الخريطة، يحافظ كل قيمة خريطة في تطبيق وقت تشغيل Go الرسمي على قطعة ذاكرة متصلة واحدة فقط لكامل المدخلات المخزَّنة في تلك الخريطة. لذلك، يحتاج وقت تشغيل Go إلى تخصيص قطع ذاكرة أكبر للخريطة من وقت لآخر عندما يُضاف المزيد والمزيد من المدخلات إلى الخريطة. وفي هذه العملية، ستُنقل المدخلات المخزَّنة على قطع الذاكرة الأقدم إلى قطع ذاكرة أحدث. وقد تكون هناك أيضًا بعض الأسباب الأخرى التي تسبب تحركات للمدخلات في الذاكرة. بعبارة أخرى، ستتغيّر عناوين عناصر الخريطة من وقت لآخر عند الحاجة. ولو كان مسموحًا بأخذ عناوين عناصر الخريطة، فعند نقل بعض مدخلات الخريطة، سيتعيّن على وقت تشغيل Go تحديث جميع المؤشرات التي تخزّن عناوين العناصر المنقولة، ما يجلب صعوبات كثيرة في تطبيق مصرِّفات Go وأوقات تشغيلها ويقلّل أداء التنفيذ تقليلًا كبيرًا. لذا، حاليًا، لا يمكن أخذ عناوين عناصر الخرائط.</p>
<p>ثانيًا، قد يعيد تعبير فهرسة الخريطة <code>aMap[key]</code> عنصرًا مخزَّنًا في الخريطة <code>aMap</code> أو لا، ما يعني أن <code>aMap[key]</code> قد يظل ناتجًا في قيمة صفرية بعد استدعاء <code>(&amp;aMap[key]).Modify()</code>. وهذا من شأنه أن يحير كثيرًا من الناس. (هنا تشير <code>Modify()</code> إلى طريقة افتراضية ستعدّل القيمة <code>aMap[key]</code>).</p>
<h2 id="لماذا-تكون-عناصر-شريحة-غير-nil-قابلة-لأخذ-العنوان-دائما-حتى-لو-كانت-الشريحة-نفسها-غير-قابلة-لأخذ-العنوان">لماذا تكون عناصر شريحة غير nil قابلة لأخذ العنوان دائمًا، حتى لو كانت الشريحة نفسها غير قابلة لأخذ العنوان؟</h2>
<p>النوع الداخلي للشرائح هو بنية مثل</p>
<pre><code class="language-go">
<span class="hljs-keyword">struct</span> {
	<span class="hljs-comment">// elements يشير إلى متتالية عناصر.</span>
	elements unsafe.Pointer
	length   <span class="hljs-type">int</span>
	capacity <span class="hljs-type">int</span>
}
</code></pre>
<p>تشير كل شريحة داخليًّا إشارة غير مباشرة إلى متتالية عناصر أساسية. ورغم أن شريحة غير nil ليست قابلة لأخذ العنوان، فإن متتالية عناصرها الداخلية مخصَّصة دائمًا في مكان ما ويجب أن تكون قابلة لأخذ العنوان. وأخذ عناوين عناصر شريحة هو في الواقع أخذ عناوين عناصر المتتالية الداخلية. ولهذا تكون عناصر الشرائح غير nil غير القابلة لأخذ العنوان قابلة لأخذ العنوان دائمًا.</p>
<h2 id="لأي-نوع-t-غير-مؤشر-وغير-واجهة-لماذا-تكون-مجموعة-طرق-t-دائما-مجموعة-فائقة-لمجموعة-طرق-t-وليس-العكس">لأي نوع <code>T</code> غير مؤشر وغير واجهة، لماذا تكون مجموعة طرق <code>*T</code> دائمًا مجموعة فائقة لمجموعة طرق <code>T</code>، وليس العكس؟</h2>
<p>كلا الحالتين تتضمنان سكرًا نحويًّا، لكن واحدة فقط منهما قاعدة جوهرية.</p>
<ul>
<li>يمكن لقيمة من النوع <code>T</code> أن تستدعي طرق النوع <code>*T</code>، لكن فقط إذا كانت قيمة <code>T</code> قابلة لأخذ العنوان. وستأخذ المصرِّفات عنوان قيمة <code>T</code> تلقائيًّا قبل استدعاء طرق المستقبِل المؤشري. ولأن النوع <code>T</code> يمكن أن يمتلك قيمًا غير قابلة لأخذ العنوان، فليست كل قيم النوع <code>T</code> قادرة على استدعاء طرق النوع <code>*T</code>. وهذه الميزة مجرد سكر نحوي، وليست قاعدة جوهرية.</li>
<li>يمكن لقيمة من النوع <code>*T</code> أن تستدعي طرق النوع <code>T</code> دائمًا. وذلك لأن إلغاء الإشارة إلى قيمة مؤشر قانوني دائمًا. وهذه الميزة ليست سكرًا نحويًّا فحسب، بل هي أيضًا قاعدة جوهرية.</li>
</ul>
<p>لذا، فمن المنطقي أن تكون مجموعة طرق <code>*T</code> دائمًا مجموعة فائقة لمجموعة طرق <code>T</code>، وليس العكس.</p>
<p>في الواقع، يمكنك التفكير في أنه لكل طريقة معرَّفة على النوع <code>T</code>، تُعرَّف تلقائيًّا على النوع <code>*T</code> طريقة ضمنية بالاسم نفسه والتوقيع نفسه. اقرأ <a href="/article/fundamentals/method#implicit-pointer-methods">الطرق</a> للتفاصيل.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> MethodX(v0 ParamType0, ...) (ResultType0, ...) {
	...
}

<span class="hljs-comment">// تُعرَّف تلقائيًّا طريقة ضمنية للنوع *T كما يلي</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(pt *T)</span></span> MethodX(v0 ParamType0, ...) (ResultType0, ...) {
	<span class="hljs-keyword">return</span> (*pt).MethodX(v0, ...)
}
</code></pre>
<p>اقرأ <a href="https://golang.org/doc/faq#different_method_sets">هذا الجواب</a> في الأسئلة الشائعة الرسمية لـ Go للحصول على مزيد من الشروح.</p>
<h2 id="ما-الأنواع-التي-يمكننا-تنفيذ-طرق-لها">ما الأنواع التي يمكننا تنفيذ طرق لها؟</h2>
<p>اقرأ <a href="/article/fundamentals/method">الطرق في Go</a> للتفاصيل.</p>
<h2 id="كيف-تعرف-قيما-غير-قابلة-للتغيير-في-go">كيف تعرّف قيمًا غير قابلة للتغيير في Go؟</h2>
<p>توجد ثلاثة تعريفات للقيم غير القابلة للتغيير:</p>
<ol>
<li>القيم التي لا عناوين لها (لذا فهي غير قابلة لأخذ العنوان).</li>
<li>القيم التي لها عناوين لكنها غير قابلة لأخذ العنوان (لا يُسمح بأخذ عناوينها في الصيغة).</li>
<li>القيم القابلة لأخذ العنوان لكن لا يُسمح بتعديل قيمها في الصيغة.</li>
</ol>
<p>في Go، حتى الآن (Go 1.25)، لا توجد قيم تستوفي التعريف الثالث. بعبارة أخرى، التعريف الثالث غير مدعوم. ومع ذلك، قد يُنظر إلى متغيرات الأنواع صفرية الحجم فعليًّا كقيم (قابلة لأخذ العنوان) غير قابلة للتغيير.</p>
<p>تستوفي قيم الثوابت المسمّاة التعريف الأول.</p>
<p>يمكن أيضًا النظر إلى الطرق ودوال مستوى الحزمة كقيم معرَّفة غير قابلة للتغيير. وهي تستوفي التعريف الثاني. وتستوفي عناصر النصوص (البايتات) وعناصر مدخلات الخرائط أيضًا التعريف الثاني.</p>
<p>لا توجد طرق لتعريف قيم مسمّاة مخصَّصة أخرى غير قابلة للتغيير في Go.</p>
<h2 id="لماذا-لا-يوجد-نوع-حاوية-set-مدمج">لماذا لا يوجد نوع حاوية <code>set</code> مدمج؟</h2>
<p>المجموعات (sets) ليست سوى خرائط لكنها لا تهتم بقيم العناصر. وفي Go، كثيرًا ما يُستخدم <code>map[Tkey]struct{}</code> كنوع مجموعة.</p>
<h2 id="ما-هو-byte-وما-هو-rune-وكيف-تحول-قيم-byte-وrune-إلى-نصوص">ما هو byte؟ وما هو rune؟ وكيف تحوّل قيم <code>[]byte</code> و<code>[]rune</code> إلى نصوص؟</h2>
<p>في Go، <code>byte</code> اسم مستعار للنوع <code>uint8</code>. بعبارة أخرى، <code>byte</code> و<code>uint8</code> هما النوع نفسه بعينه. والعلاقة نفسها تنطبق على <code>rune</code> و<code>int32</code>.</p>
<p>كثيرًا ما يُستخدم <code>rune</code> لتخزين نقطة شيفرة Unicode.</p>
<p>يمكن تحويل قيم <code>[]byte</code> و<code>[]rune</code> صراحةً ومباشرة إلى نصوص، والعكس صحيح.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s0 = <span class="hljs-string">&quot;Go&quot;</span>

	<span class="hljs-keyword">var</span> bs = []<span class="hljs-type">byte</span>(s0)
	<span class="hljs-keyword">var</span> s1 = <span class="hljs-type">string</span>(bs)

	<span class="hljs-keyword">var</span> rs = []<span class="hljs-type">rune</span>(s0)
	<span class="hljs-keyword">var</span> s2 = <span class="hljs-type">string</span>(rs)

	fmt.Println(s0 == s1) <span class="hljs-comment">// true</span>
	fmt.Println(s0 == s2) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>لمزيد من المعلومات عن النصوص، اقرأ <a href="/article/fundamentals/string">النصوص في Go</a>.</p>
<h2 id="كيف-تتعامل-مع-قيم-المؤشرات-ذريا">كيف تتعامل مع قيم المؤشرات ذريًّا؟</h2>
<p>اقرأ <a href="/article/fundamentals/concurrent-atomic-operation#pointer">العمليات الذرية للمؤشرات</a>.</p>
<p>أخرى</p>
<h2 id="ماذا-يعني-iota">ماذا يعني <code>iota</code>؟</h2>
<p>Iota هو الحرف التاسع من الأبجدية اليونانية. وفي Go، يُستخدم <code>iota</code> في تعريفات الثوابت. وفي كل مجموعة تعريف ثوابت، تكون قيمته <code>N</code> في المواصفة رقم N للثوابت في مجموعة تعريف الثوابت تلك. وهذا يسمح بـ<a href="https://golang.org/ref/spec#Iota">تعريف الثوابت المرتبطة</a> بسهولة.</p>
<h2 id="لماذا-لا-توجد-دالة-مدمجة-closed-للتحقق-مما-إذا-كانت-القناة-مغلقة-أم-لا">لماذا لا توجد دالة مدمجة <code>closed</code> للتحقق مما إذا كانت القناة مغلقة أم لا؟</h2>
<p>السبب هو أن نفع مثل هذه الدالة سيكون محدودًا جدًّا، في حين أن احتمال إساءة استخدامها مرتفع. وقد لا تكون نتيجة الإرجاع لاستدعاء مثل هذه الدالة قادرة على عكس أحدث حالة للقناة المعطى بها. لذا، ليس من الجيد اتخاذ قرارات بالاعتماد على نتيجة الإرجاع.</p>
<p>وإذا كنت تحتاج فعلاً إلى مثل هذه الدالة، فسيكون كتابتها بنفسك أمرًا سهلًا. اقرأ <a href="/article/fundamentals/channel-closing">هذا المقال</a> لتعرف كيف تكتب دوال <code>closed</code> وكيف تتجنّب استخدام مثل هذه الدالة.</p>
<h2 id="هل-من-الآمن-أن-تعيد-دالة-مؤشرات-إلى-متغيرات-محلية">هل من الآمن أن تعيد دالة مؤشرات إلى متغيرات محلية؟</h2>
<p>نعم، إنه آمن تمامًا في Go.</p>
<p>ستجري مصرِّفات Go التي تدعم المكدس تحليل الهروب (escape analysis). وبالنسبة لمصرِّف Go القياسي، إذا رأى محلّل الهروب أن كتلة ذاكرة ما ستُستخدم في الـ goroutine الحالية فقط بالتأكيد، فسيخصّص كتلة الذاكرة على المكدس. وإلا فستُخصَّص كتلة الذاكرة على الكومة. اقرأ <a href="/article/fundamentals/memory-block">كتلة الذاكرة</a> لمزيد من المعلومات.</p>
<h2 id="ماذا-تعني-كلمة-gopher-في-مجتمع-go">ماذا تعني كلمة gopher في مجتمع Go؟</h2>
<p>في مجتمع Go، تعني كلمة gopher مبرمج Go. وقد يكون هذا اللقب نابعًا من أن لغة Go اتخذت <a href="https://blog.golang.org/gopher">فأر حقل كرتونيًّا</a> تميمةً لها. بالمناسبة، صمّمت فأر الحقل الكرتوني هذا رينيه فرنش (Renee French)، وهي زوجة قائد مشروع Go (الأول)، روب بايك (Rob Pike).</p>
`,o={slug:n,group:s,title:a,headings:e,html:l};export{o as default,s as group,e as headings,l as html,n as slug,a as title};
