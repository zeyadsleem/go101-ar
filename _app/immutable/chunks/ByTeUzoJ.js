const s="unsafe",n="fundamentals",a="المؤشرات غير الآمنة من حيث النوع",p=[{depth:2,id:"عن-الحزمة-القياسية-unsafe",text:"عن الحزمة القياسية unsafe"},{depth:2,id:"قواعد-التحويل-المتعلقة-بالمؤشرات-غير-الآمنة",text:"قواعد التحويل المتعلقة بالمؤشرات غير الآمنة"},{depth:2,id:"بعض-الحقائق-في-go-التي-ينبغي-أن-نعرفها",text:"بعض الحقائق في Go التي ينبغي أن نعرفها"},{depth:3,id:"الحقيقة-1-المؤشرات-غير-الآمنة-مؤشرات-وقيم-uintptr-أعداد-صحيحة",text:"الحقيقة 1: المؤشرات غير الآمنة مؤشرات وقيم uintptr أعداد صحيحة"},{depth:3,id:"الحقيقة-2-قد-تجمع-كتل-الذاكرة-غير-المستخدمة-في-أي-وقت",text:"الحقيقة 2: قد تُجمع كتل الذاكرة غير المستخدمة في أي وقت"},{depth:3,id:"الحقيقة-3-قد-تتغير-عناوين-بعض-القيم-في-وقت-التشغيل",text:"الحقيقة 3: قد تتغير عناوين بعض القيم في وقت التشغيل"},{depth:3,id:"الحقيقة-4-قد-لا-يكون-مدى-حياة-قيمة-في-وقت-التشغيل-كبيرا-كما-يبدو-في-الشيفرة",text:"الحقيقة 4: قد لا يكون مدى حياة قيمة في وقت التشغيل كبيراً كما يبدو في الشيفرة"},{depth:3,id:"الحقيقة-5-unsafepointer-نوع-مؤشر-آمن-عام",text:"الحقيقة 5: *unsafe.Pointer نوع مؤشر آمن عام"},{depth:2,id:"كيف-نستخدم-المؤشرات-غير-الآمنة-استخداما-صحيحا",text:"كيف نستخدم المؤشرات غير الآمنة استخداماً صحيحاً؟"},{depth:3,id:"النمط-1-حول-قيمة-t1-إلى-مؤشر-غير-آمن-ثم-حول-قيمة-المؤشر-غير-الآمن-إلى-t2",text:"النمط 1: حوّل قيمة *T1 إلى مؤشر غير آمن، ثم حوّل قيمة المؤشر غير الآمن إلى *T2."},{depth:3,id:"النمط-2-حول-مؤشرا-غير-آمن-إلى-uintptr-ثم-استخدم-قيمة-uintptr",text:"النمط 2: حوّل مؤشراً غير آمن إلى uintptr، ثم استخدم قيمة uintptr."},{depth:3,id:"النمط-3-حول-مؤشرا-غير-آمن-إلى-uintptr-وأجر-عمليات-حسابية-بقيمة-uintptr-ثم-أرجعه",text:"النمط 3: حوّل مؤشراً غير آمن إلى uintptr، وأجرِ عمليات حسابية بقيمة uintptr، ثم أرجعه"},{depth:3,id:"النمط-4-حول-المؤشرات-غير-الآمنة-إلى-قيم-uintptr-كمعطيات-لاستدعاءات-syscallsyscall",text:"النمط 4: حوّل المؤشرات غير الآمنة إلى قيم uintptr كمعطيات لاستدعاءات syscall.Syscall."},{depth:3,id:"النمط-5-حول-نتيجة-uintptr-من-استدعاء-الطريقة-reflectvaluepointer-أو-reflectvalueunsafeaddr-إلى-مؤشر-غير-آمن",text:"النمط 5: حوّل نتيجة uintptr من استدعاء الطريقة reflect.Value.Pointer أو reflect.Value.UnsafeAddr إلى مؤشر غير آمن"},{depth:3,id:"النمط-6-حول-الحقل-reflectsliceheaderdata-أو-reflectstringheaderdata-إلى-مؤشر-غير-آمن-والعكس",text:"النمط 6: حوّل الحقل reflect.SliceHeader.Data أو reflect.StringHeader.Data إلى مؤشر غير آمن، والعكس."},{depth:2,id:"كلمات-أخيرة",text:"كلمات أخيرة"}],t=`<p>تعلّمنا مؤشرات Go من مقال <a href="/article/fundamentals/pointer">المؤشرات في Go</a>. ومن ذلك المقال، نعلم أنه مقارنةً بمؤشرات C، هناك قيود كثيرة مفروضة على مؤشرات Go. على سبيل المثال، لا يمكن لمؤشرات Go المشاركة في العمليات الحسابية، وبالنسبة لأي نوعين عشوائيين من أنواع المؤشرات، فمن المحتمل جداً ألاّ يمكن تحويل قيم أحدهما إلى الأخرى.</p>
<p>المؤشرات المشروحة في ذلك المقال تُسمّى في الواقع مؤشرات آمنة من حيث النوع (type-safe pointers). وعلى الرغم من أن القيود المفروضة على المؤشرات الآمنة من حيث النوع تمكّننا فعلاً من كتابة شيفرة Go آمنة بسهولة، فإنها تضع أيضاً بعض العقبات أمام كتابة شيفرة فعّالة في بعض السيناريوهات.</p>
<p>في الواقع، تدعم Go أيضاً المؤشرات غير الآمنة من حيث النوع (type-unsafe pointers)، وهي مؤشرات بلا القيود المفروضة على المؤشرات الآمنة. وتُسمّى المؤشرات غير الآمنة من حيث النوع أيضاً المؤشرات غير الآمنة في Go. وتشبه المؤشرات غير الآمنة في Go مؤشرات C كثيراً؛ فهي قوية وخطيرة في آنٍ واحد. وفي بعض الحالات يمكننا كتابة شيفرة أكثر كفاءة بمساعدة المؤشرات غير الآمنة. ومن ناحية أخرى، باستخدام المؤشرات غير الآمنة يسهل كتابة شيفرة سيئة تكون أدقّ من أن تُكشف في الوقت المناسب.</p>
<p>خطر كبير آخر لاستخدام المؤشرات غير الآمنة ينبع من كون آلية unsafe غير محمية بـ <a href="https://golang.org/doc/go1compat">إرشادات التوافق مع Go 1</a>. فالشيفرة التي تعتمد على المؤشرات غير الآمنة وتعمل اليوم قد تتعطل بدءاً من إصدار Go لاحق.</p>
<p>إذا كنت ترغب حقاً في تحسينات كفاءة الشيفرة باستخدام المؤشرات غير الآمنة لأي سبب، فلا ينبغي أن تعرف المخاطر المذكورة أعلاه فحسب، بل عليك أيضاً اتباع الإرشادات المكتوبة في توثيق Go الرسمي وفهم تأثير كل استخدام للمؤشرات غير الآمنة فهماً واضحاً، حتى تتمكن من كتابة شيفرة Go آمنة باستخدام المؤشرات غير الآمنة.</p>
<h2 id="عن-الحزمة-القياسية-unsafe">عن الحزمة القياسية <code>unsafe</code></h2>
<p>توفّر Go <a href="/article/fundamentals/type-system-overview#type-kinds">صنفاً خاصاً من الأنواع</a> للمؤشرات غير الآمنة. ويجب علينا استيراد <a href="https://golang.org/pkg/unsafe/">الحزمة القياسية <code>unsafe</code></a> لاستخدام المؤشرات غير الآمنة. ويُعرَّف النوع <code>unsafe.Pointer</code> كما يلي</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Pointer *ArbitraryType
</code></pre>
<p>من المؤكد أنه ليس تعريف نوع معتاداً. وهنا يشير <code>ArbitraryType</code> فقط إلى أنه يمكن تحويل قيمة <code>unsafe.Pointer</code> إلى أي قيم مؤشرات آمنة في Go (والعكس صحيح). بعبارة أخرى، <code>unsafe.Pointer</code> يشبه <code>void*</code> في لغة C.</p>
<p>تعني المؤشرات غير الآمنة في Go الأنواع التي تكون أنواعها الكامنة هي <code>unsafe.Pointer</code>.</p>
<p>تُمثَّل القيم الصفرية للمؤشرات غير الآمنة أيضاً بالمعرّف <code>nil</code> المعرَّف مسبقاً.</p>
<p>قبل Go 1.17، كانت الحزمة القياسية <code>unsafe</code> قد قدّمت بالفعل ثلاث دوال.</p>
<ul>
<li><code>func Alignof(variable ArbitraryType) uintptr</code>، وتُستخدم للحصول على محاذاة عنوان قيمة. لاحظ أن المحاذاة لقيم حقول البنية والقيم غير الحقلية من النوع نفسه قد تختلف، رغم أنها متطابقة دائماً في المصرِّف القياسي لـ Go. أما في مصرِّف gccgo فقد تختلف.</li>
<li><code>func Offsetof(selector ArbitraryType) uintptr</code>، وتُستخدم للحصول على إزاحة عنوان حقل في قيمة بنية. وتكون الإزاحة نسبةً إلى عنوان قيمة البنية. وينبغي أن تكون نتائج الإرجاع متطابقة دائماً للحقل المقابل نفسه في قيم النوع البنيوي نفسه في البرنامج نفسه.</li>
<li><code>func Sizeof(variable ArbitraryType) uintptr</code>، وتُستخدم للحصول على حجم قيمة (أي حجم نوع القيمة). وينبغي أن تكون نتائج الإرجاع متطابقة دائماً لجميع قيم النوع نفسه في البرنامج نفسه.</li>
</ul>
<p>لاحظ،</p>
<ul>
<li>أنواع نتائج الإرجاع للدوال الثلاث كلها <code>uintptr</code>. وسنتعلم أدناه أنه يمكن تحويل قيم uintptr إلى مؤشرات غير آمنة (والعكس صحيح).</li>
<li>على الرغم من أن نتائج الإرجاع لاستدعاءات أي من الدوال الثلاث متسقة في البرنامج نفسه، فقد تختلف عبر أنظمة التشغيل والمعماريات والمصرِّفات وإصدارات المصرِّفات.</li>
<li>تُقيَّم استدعاءات الدوال الثلاث دائماً في وقت التصريف. ونتائج التقييم ثوابت ذات نوع <code>uintptr</code>.</li>
<li>يجب أن تكون المعطاة الممرَّرة إلى استدعاء الدالة <code>unsafe.Offsetof</code> على صيغة محدِّد حقل البنية <code>value.field</code>. وقد يدل المحدِّد على حقل مضمَّن، لكن يجب أن يكون الحقل قابلاً للوصول دون إشارات غير مباشرة ضمنية عبر المؤشرات.</li>
</ul>
<p>مثال على استخدام الدوال الثلاث.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">struct</span> {
		a <span class="hljs-type">int64</span>
		b <span class="hljs-type">bool</span>
		c <span class="hljs-type">string</span>
	}
	<span class="hljs-keyword">const</span> M, N = unsafe.Sizeof(x.c), unsafe.Sizeof(x)
	fmt.Println(M, N) <span class="hljs-comment">// 16 32</span>

	fmt.Println(unsafe.Alignof(x.a)) <span class="hljs-comment">// 8</span>
	fmt.Println(unsafe.Alignof(x.b)) <span class="hljs-comment">// 1</span>
	fmt.Println(unsafe.Alignof(x.c)) <span class="hljs-comment">// 8</span>

	fmt.Println(unsafe.Offsetof(x.a)) <span class="hljs-comment">// 0</span>
	fmt.Println(unsafe.Offsetof(x.b)) <span class="hljs-comment">// 8</span>
	fmt.Println(unsafe.Offsetof(x.c)) <span class="hljs-comment">// 16</span>
}
</code></pre>
<p>مثال يوضّح الملاحظة الأخيرة المذكورة أعلاه.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
		c <span class="hljs-type">string</span>
	}
	<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
		b <span class="hljs-type">bool</span>
	}
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">struct</span> {
		a <span class="hljs-type">int64</span>
		*S
		T
	}

	fmt.Println(unsafe.Offsetof(x.a)) <span class="hljs-comment">// 0</span>

	fmt.Println(unsafe.Offsetof(x.S)) <span class="hljs-comment">// 8</span>
	fmt.Println(unsafe.Offsetof(x.T)) <span class="hljs-comment">// 16</span>

	<span class="hljs-comment">// هذا السطر يُصرَّف، لأن c يمكن الوصول إليه</span>
	<span class="hljs-comment">// دون إشارات غير مباشرة ضمنية عبر المؤشرات.</span>
	fmt.Println(unsafe.Offsetof(x.c)) <span class="hljs-comment">// 16</span>

	<span class="hljs-comment">// هذا السطر لا يُصرَّف، لأن b يجب الوصول إليه</span>
	<span class="hljs-comment">// عبر حقل المؤشر الضمني S.</span>
	<span class="hljs-comment">//fmt.Println(unsafe.Offsetof(x.b)) // خطأ</span>

	<span class="hljs-comment">// هذا السطر يُصرَّف. لكنه يطبع إزاحة</span>
	<span class="hljs-comment">// الحقل b في القيمة x.S.</span>
	fmt.Println(unsafe.Offsetof(x.S.b)) <span class="hljs-comment">// 0</span>
}
</code></pre>
<p>لاحظ أن نتائج الطباعة المعروضة في التعليقات هي للمصرِّف القياسي لـ Go الإصدار 1.25.n على معمارية Linux AMD64.</p>
<p>لا تبدو الدوال الثلاث الموفَّرة في الحزمة <code>unsafe</code> خطيرة كثيراً. وتوقيعات هذه الدوال <a href="https://groups.google.com/g/golang-nuts/c/Pi7VveWDUPc">من المستبعد جداً تغييرها في إصدارات Go 1 المستقبلية</a>. بل إن Rob Pike <a href="https://github.com/golang/go/issues/5602">قدّم اقتراحاً لنقل الدوال الثلاث إلى مكان آخر</a>. ومعظم ما في الحزمة <code>unsafe</code> من انعدام أمان يأتي من المؤشرات غير الآمنة. فهي خطيرة كخطورة مؤشرات C، وهو ما تحاول مؤشرات Go الآمنة تجنّبه دائماً.</p>
<p>يقدّم Go 1.17 نوعاً جديداً ودالتين جديدتين إلى الحزمة <code>unsafe</code>. النوع الجديد هو <code>IntegerType</code>، وتعريفه كما يلي. لا يدل هذا النوع على نوع محدَّد. إنه يمثّل فقط أي نوع عدد صحيح عشوائي. ويمكننا اعتباره نوعاً جنيساً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> IntegerType <span class="hljs-type">int</span>
</code></pre>
<p>الدالتان المقدَّمتان في Go 1.17 هما:</p>
<ul>
<li><code>func Add(ptr Pointer, len IntegerType) Pointer</code>. تضيف هذه الدالة إزاحة إلى العنوان الذي يمثّله مؤشر غير آمن وتُرجع مؤشراً غير آمناً جديداً يمثّل العنوان الجديد. وتغطي هذه الدالة جزئياً استخدامات نمط استخدام المؤشرات غير الآمنة رقم 3 المقدَّم أدناه.</li>
<li><code>func Slice(ptr *ArbitraryType, len IntegerType) []ArbitraryType</code>. تُستخدم هذه الدالة لاشتقاق شريحة بالطول المحدَّد من مؤشر آمن، حيث <code>ArbitraryType</code> هو نوع عناصر الشريحة الناتجة.</li>
</ul>
<p>ثم قدّم Go 1.20 ثلاث دوال أخرى:</p>
<ul>
<li><code>func String(ptr *byte, len IntegerType) string</code>. تُستخدم هذه الدالة لاشتقاق نص بالطول المحدَّد من مؤشر <code>byte</code> آمن.</li>
<li><code>func StringData(str string) *byte</code>. تُستخدم هذه الدالة للحصول على المؤشر إلى تسلسل البايتات الكامن لنص. لاحظ، لا تمرّر نصوصاً فارغة كمعطيات إلى هذه الدالة.</li>
<li><code>func SliceData(slice []ArbitraryType) *ArbitraryType</code>. تُستخدم هذه الدالة للحصول على المؤشر إلى تسلسل العناصر الكامن لشريحة.</li>
</ul>
<p>لهذه الدوال المقدَّمة منذ Go 1.17 خطورة معيّنة. ويجب استخدامها بحذر. وفيما يلي مثال يستخدم الدالتين المقدَّمتين في Go 1.17.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">16</span>]<span class="hljs-type">int</span>{<span class="hljs-number">3</span>: <span class="hljs-number">3</span>, <span class="hljs-number">9</span>: <span class="hljs-number">9</span>, <span class="hljs-number">11</span>: <span class="hljs-number">11</span>}
	fmt.Println(a)
	eleSize := <span class="hljs-type">int</span>(unsafe.Sizeof(a[<span class="hljs-number">0</span>]))
	p9 := &amp;a[<span class="hljs-number">9</span>]
	up9 := unsafe.Pointer(p9)
	p3 := (*<span class="hljs-type">int</span>)(unsafe.Add(up9, <span class="hljs-number">-6</span> * eleSize))
	fmt.Println(*p3) <span class="hljs-comment">// 3</span>
	s := unsafe.Slice(p9, <span class="hljs-number">5</span>)[:<span class="hljs-number">3</span>]
	fmt.Println(s) <span class="hljs-comment">// [9 0 11]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 3 5</span>

	t := unsafe.Slice((*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>), <span class="hljs-number">0</span>)
	fmt.Println(t == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// true</span>

	<span class="hljs-comment">// الاستدعاءان التاليان خطران.</span>
	<span class="hljs-comment">// فهما يجعلان النتائج تشير إلى</span>
	<span class="hljs-comment">// كتل ذاكرة مجهولة.</span>
	_ = unsafe.Add(up9, <span class="hljs-number">7</span> * eleSize)
	_ = unsafe.Slice(p9, <span class="hljs-number">8</span>)
}
</code></pre>
<p>قد تُستخدم الدالتان التاليتان لإجراء تحويلات بين النصوص وشرائح البايتات، بطرق غير آمنة من حيث النوع. ومقارنةً بالطرق الآمنة من حيث النوع، لا تُكرّر الطرق غير الآمنة من حيث النوع تسلسلات البايتات الكامنة للنصوص وشرائح البايتات، لذا فهي أعلى أداءً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">String2ByteSlice</span><span class="hljs-params">(str <span class="hljs-type">string</span>)</span></span> []<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">if</span> str == <span class="hljs-string">&quot;&quot;</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
	}
	<span class="hljs-keyword">return</span> unsafe.Slice(unsafe.StringData(str), <span class="hljs-built_in">len</span>(str))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ByteSlice2String</span><span class="hljs-params">(bs []<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(bs) == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;&quot;</span>
	}
	<span class="hljs-keyword">return</span> unsafe.String(unsafe.SliceData(bs), <span class="hljs-built_in">len</span>(bs))
}
</code></pre>
<h2 id="قواعد-التحويل-المتعلقة-بالمؤشرات-غير-الآمنة">قواعد التحويل المتعلقة بالمؤشرات غير الآمنة</h2>
<p>حالياً (Go 1.25)، تسمح مصرِّفات Go بالتحويلات الصريحة التالية.</p>
<ul>
<li>يمكن تحويل مؤشر آمن صراحةً إلى مؤشر غير آمن، والعكس صحيح.</li>
<li>يمكن تحويل قيمة uintptr صراحةً إلى مؤشر غير آمن، والعكس صحيح. لكن لاحظ أنه لا ينبغي تحويل قيمة <code>unsafe.Pointer</code> تساوي nil إلى uintptr ثم إرجاعها مع عمليات حسابية.</li>
</ul>
<p>باستخدام هذه التحويلات، يمكننا تحويل قيمة مؤشر آمن إلى أي نوع مؤشر آمن عشوائي.</p>
<p>لكن، وعلى الرغم من أن هذه التحويلات كلها قانونية في وقت التصريف، فليست كلها صالحة (آمنة) في وقت التشغيل. فهذه التحويلات تُبطل أمان الذاكرة الذي يحاول نظام الأنواع كله في Go (باستثناء الجزء غير الآمن) الحفاظ عليه. ويجب علينا اتباع الإرشادات المذكورة في قسم لاحق أدناه لكتابة شيفرة Go صالحة باستخدام المؤشرات غير الآمنة.</p>
<h2 id="بعض-الحقائق-في-go-التي-ينبغي-أن-نعرفها">بعض الحقائق في Go التي ينبغي أن نعرفها</h2>
<p>قبل تقديم أنماط استخدام المؤشرات غير الآمنة الصالحة، نحتاج إلى معرفة بعض الحقائق في Go.</p>
<h3 id="الحقيقة-1-المؤشرات-غير-الآمنة-مؤشرات-وقيم-uintptr-أعداد-صحيحة">الحقيقة 1: المؤشرات غير الآمنة مؤشرات وقيم uintptr أعداد صحيحة</h3>
<p>كل مؤشر آمن أو غير آمن لا يساوي nil يشير إلى قيمة أخرى. أما قيم uintptr فلا تشير إلى أي قيم، بل هي مجرد أعداد صحيحة عادية، وإن كانت كل واحدة منها غالباً تخزّن عدداً صحيحاً يمكن استخدامه لتمثيل عنوان ذاكرة.</p>
<p>Go لغة تدعم جمع النفايات التلقائي. فعند تشغيل برنامج Go، <a href="/article/fundamentals/memory-block#when-to-collect">ستتحقق بيئة تشغيل Go من كتل الذاكرة التي لم تعد تستخدمها أي قيمة وتجمع الذاكرة</a> المخصَّصة لهذه الكتل غير المستخدمة، من وقت لآخر. وتؤدي المؤشرات دوراً مهماً في عملية التحقق. فإذا كانت كتلة ذاكرة غير قابلة للوصول من (أو غير مشار إليها بواسطة) أي قيم لا تزال قيد الاستخدام، فستعتبر بيئة تشغيل Go أنها قيمة غير مستخدمة ويمكن جمعها كنفايات بأمان.</p>
<p>وبما أن قيم uintptr أعداد صحيحة، فيمكنها المشاركة في العمليات الحسابية.</p>
<p>يوضّح المثال في القسم الفرعي التالي الفروق بين المؤشرات وقيم uintptr.</p>
<h3 id="الحقيقة-2-قد-تجمع-كتل-الذاكرة-غير-المستخدمة-في-أي-وقت">الحقيقة 2: قد تُجمع كتل الذاكرة غير المستخدمة في أي وقت</h3>
<p>في وقت التشغيل، قد يعمل جامع النفايات في وقت غير محدد، وقد تستمر كل عملية جمع نفايات لمدة غير محددة. لذا عندما تصبح كتلة ذاكرة غير مستخدمة، فقد <a href="/article/fundamentals/memory-block#when-can-collect">تُجمع في وقت غير محدد</a>.</p>
<p>على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-comment">// لنفترض أن createInt لن تُضمَّن inline.</span>
<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">createInt</span><span class="hljs-params">()</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	p0, y, z := createInt(), createInt(), createInt()
	<span class="hljs-keyword">var</span> p1 = unsafe.Pointer(y)
	<span class="hljs-keyword">var</span> p2 = <span class="hljs-type">uintptr</span>(unsafe.Pointer(z))

	<span class="hljs-comment">// في هذه اللحظة، حتى لو كان عنوان قيمة int</span>
	<span class="hljs-comment">// المشار إليها بواسطة z لا يزال مخزَّناً في p2،</span>
	<span class="hljs-comment">// فقد أصبحت قيمة int غير مستخدمة بالفعل، لذا</span>
	<span class="hljs-comment">// يمكن لجامع النفايات جمع الذاكرة المخصَّصة لها</span>
	<span class="hljs-comment">// الآن. ومن ناحية أخرى، فإن قيم int المشار</span>
	<span class="hljs-comment">// إليها بواسطة p0 وp1 لا تزال قيد الاستخدام.</span>

	<span class="hljs-comment">// يمكن لـ uintptr المشاركة في العمليات الحسابية.</span>
	p2 += <span class="hljs-number">2</span>; p2--; p2--

	*p0 = <span class="hljs-number">1</span>                         <span class="hljs-comment">// لا بأس</span>
	*(*<span class="hljs-type">int</span>)(p1) = <span class="hljs-number">2</span>                 <span class="hljs-comment">// لا بأس</span>
	*(*<span class="hljs-type">int</span>)(unsafe.Pointer(p2)) = <span class="hljs-number">3</span> <span class="hljs-comment">// خطر!</span>
}
</code></pre>
<p>في المثال أعلاه، لا تضمن حقيقة أن القيمة <code>p2</code> لا تزال قيد الاستخدام أن كتلة الذاكرة التي استضافت قيمة <code>int</code> المشار إليها بواسطة <code>z</code> لم تُجمع كنفايات بعد. بعبارة أخرى، عند تنفيذ <code>*(*int)(unsafe.Pointer(p2)) = 3</code>، قد تكون كتلة الذاكرة قد جُمعت أو لا. ومن الخطر إلغاء الإشارة إلى العنوان المخزَّن في القيمة <code>p2</code> للحصول على قيمة <code>int</code>، لأنه من الممكن أن تكون كتلة الذاكرة قد أُعيد تخصيصها لقيمة أخرى (حتى لبرنامج آخر).</p>
<h3 id="الحقيقة-3-قد-تتغير-عناوين-بعض-القيم-في-وقت-التشغيل">الحقيقة 3: قد تتغير عناوين بعض القيم في وقت التشغيل</h3>
<p>يرجى قراءة مقال <a href="/article/fundamentals/memory-block#where-to-allocate">كتل الذاكرة</a> للتفاصيل (انظر نهاية القسم المرتبط). هنا، يكفي أن نعرف أنه عندما يتغير حجم مكدس goroutine، ستُنقل كتل الذاكرة المخصَّصة على المكدس. بعبارة أخرى، ستتغير عناوين القيم المستضافة على كتل الذاكرة هذه.</p>
<h3 id="الحقيقة-4-قد-لا-يكون-مدى-حياة-قيمة-في-وقت-التشغيل-كبيرا-كما-يبدو-في-الشيفرة">الحقيقة 4: قد لا يكون مدى حياة قيمة في وقت التشغيل كبيراً كما يبدو في الشيفرة</h3>
<p>في المثال التالي، لا تضمن حقيقة أن القيمة <code>t</code> لا تزال قيد الاستخدام أن القيم المشار إليها بواسطة القيمة <code>t.y</code> لا تزال قيد الاستخدام.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span>
	y *[<span class="hljs-number">1</span>&lt;&lt;<span class="hljs-number">23</span>]<span class="hljs-type">byte</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">()</span></span> {
	t := T{y: <span class="hljs-built_in">new</span>([<span class="hljs-number">1</span>&lt;&lt;<span class="hljs-number">23</span>]<span class="hljs-type">byte</span>)}
	p := <span class="hljs-type">uintptr</span>(unsafe.Pointer(&amp;t.y[<span class="hljs-number">0</span>]))

	... <span class="hljs-comment">// استخدم T.x وT.y</span>

	<span class="hljs-comment">// يمكن لمصرِّف ذكي أن يكتشف أن القيمة</span>
	<span class="hljs-comment">// t.y لن تُستخدم مرة أخرى أبداً ويعتبر أن</span>
	<span class="hljs-comment">// كتلة الذاكرة التي تستضيف t.y يمكن جمعها الآن.</span>

	<span class="hljs-comment">// استخدام *(*byte)(unsafe.Pointer(p)))</span>
	<span class="hljs-comment">// خطر هنا.</span>

	<span class="hljs-comment">// واصل استخدام القيمة t، لكن استخدم حقلها x فقط.</span>
	<span class="hljs-built_in">println</span>(t.x)
}
</code></pre>
<h3 id="الحقيقة-5-unsafepointer-نوع-مؤشر-آمن-عام">الحقيقة 5: <code>*unsafe.Pointer</code> نوع مؤشر آمن عام</h3>
<p>نعم، <code>*unsafe.Pointer</code> نوع مؤشر آمن. ونوعه الأساس هو <code>unsafe.Pointer</code>. وبما أنه مؤشر آمن، ووفق قواعد التحويل المذكورة أعلاه، يمكن تحويله إلى النوع <code>unsafe.Pointer</code> والعكس صحيح.</p>
<p>على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	x := <span class="hljs-number">123</span>                <span class="hljs-comment">// من النوع int</span>
	p := unsafe.Pointer(&amp;x) <span class="hljs-comment">// من النوع unsafe.Pointer</span>
	pp := &amp;p                <span class="hljs-comment">// من النوع *unsafe.Pointer</span>
	p = unsafe.Pointer(pp)
	pp = (*unsafe.Pointer)(p)
}
</code></pre>
<h2 id="كيف-نستخدم-المؤشرات-غير-الآمنة-استخداما-صحيحا">كيف نستخدم المؤشرات غير الآمنة استخداماً صحيحاً؟</h2>
<p>يسرد توثيق الحزمة القياسية <code>unsafe</code> <a href="https://golang.org/pkg/unsafe/#Pointer">ستة أنماط لاستخدام المؤشرات غير الآمنة</a>. وفيما يلي سنقدّمها ونشرحها واحدة واحدة.</p>
<h3 id="النمط-1-حول-قيمة-t1-إلى-مؤشر-غير-آمن-ثم-حول-قيمة-المؤشر-غير-الآمن-إلى-t2">النمط 1: حوّل قيمة <code>*T1</code> إلى مؤشر غير آمن، ثم حوّل قيمة المؤشر غير الآمن إلى <code>*T2</code>.</h3>
<p>كما ذُكر أعلاه، باستخدام قواعد تحويل المؤشرات غير الآمنة السابقة، يمكننا تحويل قيمة من <code>*T1</code> إلى النوع <code>*T2</code>، حيث <code>T1</code> و<code>T2</code> نوعان عشوائيان. لكن ينبغي أن نجري مثل هذه التحويلات فقط إذا لم يكن حجم <code>T1</code> أصغر من <code>T2</code>، وفقط إذا كانت التحويلات ذات معنى.</p>
<p>ونتيجة لذلك، يمكننا أيضاً تحقيق التحويلات بين النوعين <code>T1</code> و<code>T2</code> باستخدام هذا النمط.</p>
<p>أحد الأمثلة على ذلك الدالة <code>math.Float64bits</code>، التي تحوّل قيمة <code>float64</code> إلى قيمة <code>uint64</code> دون تغيير أي بت في قيمة <code>float64</code>. وتقوم الدالة <code>math.Float64frombits</code> بالتحويلات العكسية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Float64bits</span><span class="hljs-params">(f <span class="hljs-type">float64</span>)</span></span> <span class="hljs-type">uint64</span> {
	<span class="hljs-keyword">return</span> *(*<span class="hljs-type">uint64</span>)(unsafe.Pointer(&amp;f))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Float64frombits</span><span class="hljs-params">(b <span class="hljs-type">uint64</span>)</span></span> <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">return</span> *(*<span class="hljs-type">float64</span>)(unsafe.Pointer(&amp;b))
}
</code></pre>
<p>لاحظ أن نتيجة إرجاع استدعاء الدالة <code>math.Float64bits(aFloat64)</code> تختلف عن نتيجة التحويل الصريح <code>uint64(aFloat64)</code>.</p>
<p>في المثال التالي، نستخدم هذا النمط لتحويل شريحة <code>[]MyString</code> إلى النوع <code>[]string</code> والعكس صحيح. وتتشارك الشريحة الناتجة والشريحة الأصلية العناصر الكامنة. ومثل هذه التحويلات مستحيلة بالطرق الآمنة،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> MyString <span class="hljs-type">string</span>
	ms := []MyString{<span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-string">&quot;C++&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>}
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, ms)  <span class="hljs-comment">// [C C++ Go]</span>
	<span class="hljs-comment">// ss := ([]string)(ms) // خطأ تصريف</span>
	ss := *(*[]<span class="hljs-type">string</span>)(unsafe.Pointer(&amp;ms))
	ss[<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;Zig&quot;</span>
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, ms) <span class="hljs-comment">// [C Zig Go]</span>
	<span class="hljs-comment">// ms = []MyString(ss) // خطأ تصريف</span>
	ms = *(*[]MyString)(unsafe.Pointer(&amp;ss))

	<span class="hljs-comment">// منذ Go 1.17، يمكننا أيضاً استخدام</span>
	<span class="hljs-comment">// الدالة unsafe.Slice لإجراء التحويلات.</span>
	ss = unsafe.Slice((*<span class="hljs-type">string</span>)(&amp;ms[<span class="hljs-number">0</span>]), <span class="hljs-built_in">len</span>(ms))
	ms = unsafe.Slice((*MyString)(&amp;ss[<span class="hljs-number">0</span>]), <span class="hljs-built_in">len</span>(ms))
}
</code></pre>
<p>بالمناسبة، منذ Go 1.17، يمكننا أيضاً استخدام الدالة <code>unsafe.Slice</code> لإجراء التحويلات:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	...

	ss = unsafe.Slice((*<span class="hljs-type">string</span>)(&amp;ms[<span class="hljs-number">0</span>]), <span class="hljs-built_in">len</span>(ms))
	ms = unsafe.Slice((*MyString)(&amp;ss[<span class="hljs-number">0</span>]), <span class="hljs-built_in">len</span>(ss))
}
</code></pre>
<p>من الممارسات العملية باستخدام هذا النمط تحويل شريحة بايتات لن تُستخدم بعد التحويل إلى نص، كما توضّح الشيفرة التالية. وفي هذا التحويل، يُتجنَّب تكرار تسلسل البايتات الكامن.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ByteSlice2String</span><span class="hljs-params">(bs []<span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> *(*<span class="hljs-type">string</span>)(unsafe.Pointer(&amp;bs))
}
</code></pre>
<p>هذا هو التطبيق المعتمد في الطريقة <code>String</code> للنوع <code>Builder</code> المدعوم منذ Go 1.10 في الحزمة القياسية <code>strings</code>. فحجم شريحة البايتات أكبر من حجم النص، و<a href="/article/fundamentals/value-part#internal-definitions">بنيتهما الداخلية</a> متشابهة، لذا فالتحويل صالح (بالنسبة للمصرِّفات الرئيسية لـ Go). لكن، ورغم أن هذا التطبيق قد يُستخدم بأمان في الحزم القياسية الآن، لا يُنصح باستخدامه في شيفرة المستخدم العامة. ومنذ Go 1.20، ينبغي أن نحاول في شيفرة المستخدم العامة استخدام التطبيق الذي يستعمل الدالة <code>unsafe.String</code> المذكورة أعلاه في هذا المقال.</p>
<p>أما العكس، أي تحويل نص إلى شريحة بايتات بالطريقة المشابهة، فهو غير صالح، لأن حجم النص أصغر من حجم شريحة البايتات.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">String2ByteSlice</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> []<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> *(*[]<span class="hljs-type">byte</span>)(unsafe.Pointer(&amp;s)) <span class="hljs-comment">// خطر!</span>
}
</code></pre>
<p>وفي قسم النمط 6 أدناه، يُقدَّم تطبيق صالح للقيام بالمهمة نفسها.</p>
<p>ملاحظة: عند استخدام الطريقة غير الآمنة المقدَّمة للتو لتحويل شريحة بايتات إلى نص، يرجى التأكد من عدم تعديل البايتات في شريحة البايتات إذا كان النص الناتج لا يزال موجوداً.</p>
<h3 id="النمط-2-حول-مؤشرا-غير-آمن-إلى-uintptr-ثم-استخدم-قيمة-uintptr">النمط 2: حوّل مؤشراً غير آمن إلى uintptr، ثم استخدم قيمة uintptr.</h3>
<p>هذا النمط ليس مفيداً كثيراً. فعادةً نطبع قيم uintptr الناتجة للتحقق من عناوين الذاكرة المخزَّنة فيها. لكن توجد طرق أخرى آمنة وأقل إسهاباً للقيام بهذه المهمة. لذا فهذا النمط ليس مفيداً كثيراً.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{a <span class="hljs-type">int</span>}
	<span class="hljs-keyword">var</span> t T
	fmt.Printf(<span class="hljs-string">&quot;%p\\n&quot;</span>, &amp;t)                          <span class="hljs-comment">// 0xc6233120a8</span>
	<span class="hljs-built_in">println</span>(&amp;t)                                     <span class="hljs-comment">// 0xc6233120a8</span>
	fmt.Printf(<span class="hljs-string">&quot;%x\\n&quot;</span>, <span class="hljs-type">uintptr</span>(unsafe.Pointer(&amp;t))) <span class="hljs-comment">// c6233120a8</span>
}
</code></pre>
<p>قد تختلف العناوين المطبوعة في كل تشغيل.</p>
<h3 id="النمط-3-حول-مؤشرا-غير-آمن-إلى-uintptr-وأجر-عمليات-حسابية-بقيمة-uintptr-ثم-أرجعه">النمط 3: حوّل مؤشراً غير آمن إلى uintptr، وأجرِ عمليات حسابية بقيمة uintptr، ثم أرجعه</h3>
<p>في هذا النمط، يجب أن يظل المؤشر غير الآمن الناتج يشير إلى كتلة الذاكرة الأصلية المخصَّصة. على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">bool</span>
	y [<span class="hljs-number">3</span>]<span class="hljs-type">int16</span>
}

<span class="hljs-keyword">const</span> N = unsafe.Offsetof(T{}.y)
<span class="hljs-keyword">const</span> M = unsafe.Sizeof(T{}.y[<span class="hljs-number">0</span>])

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := T{y: [<span class="hljs-number">3</span>]<span class="hljs-type">int16</span>{<span class="hljs-number">123</span>, <span class="hljs-number">456</span>, <span class="hljs-number">789</span>}}
	p := unsafe.Pointer(&amp;t)
	<span class="hljs-comment">// &quot;uintptr(p)+N+M+M&quot; هو عنوان t.y[2].</span>
	ty2 := (*<span class="hljs-type">int16</span>)(unsafe.Pointer(<span class="hljs-type">uintptr</span>(p)+N+M+M))
	fmt.Println(*ty2) <span class="hljs-comment">// 789</span>
}
</code></pre>
<p>في الواقع، منذ Go 1.17، يُوصى أكثر باستخدام الدالة <code>unsafe.Add</code> المقدَّمة أعلاه لإجراء عمليات إزاحة العناوين هذه.</p>
<p>لاحظ أنه في هذا المثال تحديداً، لا ينبغي تقسيم التحويل <code>unsafe.Pointer(uintptr(p) + N + M + M)</code> إلى سطرين، كما توضّح الشيفرة التالية. يرجى قراءة التعليقات في الشيفرة لمعرفة السبب.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := T{y: [<span class="hljs-number">3</span>]<span class="hljs-type">int16</span>{<span class="hljs-number">123</span>, <span class="hljs-number">456</span>, <span class="hljs-number">789</span>}}
	p := unsafe.Pointer(&amp;t)
	<span class="hljs-comment">// ty2 := (*int16)(unsafe.Pointer(uintptr(p)+N+M+M))</span>
	addr := <span class="hljs-type">uintptr</span>(p) + N + M + M

	<span class="hljs-comment">// ... (بعض العمليات الأخرى)</span>

	<span class="hljs-comment">// الآن تصبح القيمة t غير مستخدمة، وقد تُجمع</span>
	<span class="hljs-comment">// ذاكرتها كنفايات في هذه اللحظة. لذا قد يصبح</span>
	<span class="hljs-comment">// استخدام عنوان t.y[2] التالي غير صالح وخطيراً!</span>
	<span class="hljs-comment">// وهناك خطر محتمل آخر: إذا جعلت بعض العمليات</span>
	<span class="hljs-comment">// المكدس ينمو أو يتقلص هنا، فقد يتغير عنوان t،</span>
	<span class="hljs-comment">// وبذلك يصبح العنوان المحفوظ في addr غير صالح</span>
	<span class="hljs-comment">// (الحقيقة 3).</span>
	ty2 := (*<span class="hljs-type">int16</span>)(unsafe.Pointer(addr))
	fmt.Println(*ty2)
}
</code></pre>
<p>مثل هذه الأخطاء دقيقة جداً ويصعب كشفها، ولهذا فإن استخدامات المؤشرات غير الآمنة خطيرة.</p>
<p>وقد تشارك قيمة uintptr الوسيطة أيضاً في عمليات المسح على مستوى البتات <code>&amp;^</code> لإجراء محاذاة العناوين، ما دام المؤشر غير الآمن الناتج والمؤشر الأصلي يشيران إلى كتلة الذاكرة المخصَّصة نفسها.</p>
<p>وثمة تفصيل آخر ينبغي ملاحظته أيضاً، وهو أنه لا يُنصح بتخزين حد النهاية لكتلة ذاكرة في مؤشر (سواء آمن أو غير آمن). فسيؤدي ذلك إلى منع كتلة ذاكرة أخرى تلي كتلة الذاكرة السابقة مباشرة من الجمع كنفايات، أو إلى انهيار البرنامج إذا لم يكن عنوان الحد هذا صالحاً لأي كتل ذاكرة مخصَّصة (وهذا يعتمد على تطبيقات المصرِّفات). يرجى قراءة <a href="/article/fundamentals/unofficial-faq#final-zero-size-field">بند الأسئلة الشائعة هذا</a> للحصول على مزيد من التوضيحات.</p>
<h3 id="النمط-4-حول-المؤشرات-غير-الآمنة-إلى-قيم-uintptr-كمعطيات-لاستدعاءات-syscallsyscall">النمط 4: حوّل المؤشرات غير الآمنة إلى قيم <code>uintptr</code> كمعطيات لاستدعاءات <code>syscall.Syscall</code>.</h3>
<p>من الشروح الواردة للنمط الأخير، نعلم أن الدالة التالية خطيرة.</p>
<pre><code class="language-go">
<span class="hljs-comment">// لنفترض أن هذه الدالة لن تُضمَّن inline.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">DoSomething</span><span class="hljs-params">(addr <span class="hljs-type">uintptr</span>)</span></span> {
	<span class="hljs-comment">// اقرأ أو اكتب القيم عند العنوان الممرَّر ...</span>
}
</code></pre>
<p>سبب خطورة الدالة أعلاه هو أن الدالة نفسها لا تستطيع ضمان أن كتلة الذاكرة الموجودة عند العنوان الممرَّر كمعطاة لم تُجمع كنفايات بعد. فإذا جُمعت كتلة الذاكرة أو أُعيد تخصيصها لقيم أخرى، فستكون العمليات المنفَّذة في جسم الدالة خطيرة.</p>
<p>لكن نموذج تعريف الدالة <code>Syscall</code> في الحزمة القياسية <code>syscall</code> هو كما يلي</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Syscall</span><span class="hljs-params">(trap, a1, a2, a3 <span class="hljs-type">uintptr</span>)</span></span> (r1, r2 <span class="hljs-type">uintptr</span>, err Errno)
</code></pre>
<p>كيف تضمن هذه الدالة أن كتل الذاكرة عند العناوين الممرَّرة <code>a1</code> و<code>a2</code> و<code>a3</code> لم تُجمع كنفايات بعد داخل الدالة؟ لا تستطيع الدالة ضمان ذلك. في الواقع، المصرِّفات هي التي تقدّم هذا الضمان. فهو امتياز خاص باستدعاءات الدوال الشبيهة بـ <code>syscall.Syscall</code>.</p>
<p>يمكننا التفكير في الأمر هكذا: ستُدرج المصرِّفات تلقائياً بعض التعليمات لكل معطاة من معطيات المؤشرات غير الآمنة المحوَّلة إلى <code>uintptr</code>، مثل المعطاة الثالثة في استدعاء <code>syscall.Syscall</code> التالي، لمنع كتلة الذاكرة المشار إليها بتلك المعطاة من الجمع كنفايات أو من النقل.</p>
<p>لاحظ أنه قبل Go 1.15، كان لا بأس في أن تكون تعبيرات التحويل <code>uintptr(anUnsafePointer)</code> تعبيرات فرعية للمعطيات المذكورة. ومنذ Go 1.15، أصبح الشرط أكثر صرامة قليلاً: يجب أن تظهر المعطيات المذكورة تماماً على الصيغة <code>uintptr(anUnsafePointer)</code>.</p>
<p>الاستدعاء التالي آمن:</p>
<pre><code class="language-go">
syscall.Syscall(SYS_READ, <span class="hljs-type">uintptr</span>(fd),
			<span class="hljs-type">uintptr</span>(unsafe.Pointer(p)), <span class="hljs-type">uintptr</span>(n))
</code></pre>
<p>لكن الاستدعاءات التالية خطيرة:</p>
<pre><code class="language-go">
u := <span class="hljs-type">uintptr</span>(unsafe.Pointer(p))
<span class="hljs-comment">// في هذه اللحظة، قد تكون القيمة المشار إليها بواسطة p</span>
<span class="hljs-comment">// قد أصبحت غير مستخدمة وجُمعت بالفعل، أو تغيّر</span>
<span class="hljs-comment">// عنوان القيمة.</span>
syscall.Syscall(SYS_READ, <span class="hljs-type">uintptr</span>(fd), u, <span class="hljs-type">uintptr</span>(n))

<span class="hljs-comment">// يجب أن تكون المعطيات على الصيغة</span>
<span class="hljs-comment">// &quot;uintptr(anUnsafePointer)&quot;.</span>
<span class="hljs-comment">// في الواقع، كان الاستدعاء آمناً قبل Go 1.15.</span>
<span class="hljs-comment">// لكن Go 1.15 غيّرت القاعدة قليلاً.</span>
syscall.Syscall(SYS_XXX, <span class="hljs-type">uintptr</span>(<span class="hljs-type">uintptr</span>(fd)),
			<span class="hljs-type">uint</span>(<span class="hljs-type">uintptr</span>(unsafe.Pointer(p))), <span class="hljs-type">uintptr</span>(n))
</code></pre>
<p>ملاحظة: ينطبق هذا النمط أيضاً على الطريقتين <a href="https://golang.org/pkg/syscall/?GOOS=windows#Proc.Call">syscall.Proc.Call</a> و<a href="https://golang.org/pkg/syscall/?GOOS=windows#LazyProc.Call">syscall.LazyProc.Call</a> على Windows.</p>
<p>ومرة أخرى، لا تستخدم هذا النمط أبداً عند استدعاء دوال أخرى.</p>
<h3 id="النمط-5-حول-نتيجة-uintptr-من-استدعاء-الطريقة-reflectvaluepointer-أو-reflectvalueunsafeaddr-إلى-مؤشر-غير-آمن">النمط 5: حوّل نتيجة <code>uintptr</code> من استدعاء الطريقة <code>reflect.Value.Pointer</code> أو <code>reflect.Value.UnsafeAddr</code> إلى مؤشر غير آمن</h3>
<p>تُرجع الطريقتان <code>Pointer</code> و<code>UnsafeAddr</code> للنوع <code>Value</code> في الحزمة القياسية <code>reflect</code> نتيجة من النوع <code>uintptr</code> بدلاً من <code>unsafe.Pointer</code>. وهذا تصميم متعمَّد، هدفه تجنّب تحويل نتائج الاستدعاءات (للطريقتين) إلى أي أنواع مؤشرات آمنة دون استيراد الحزمة القياسية <code>unsafe</code>.</p>
<p>ويتطلب هذا التصميم تحويل نتيجة إرجاع استدعاء أي من الطريقتين إلى مؤشر غير آمن فور إجراء الاستدعاء. وإلا فستوجد نافذة زمنية صغيرة قد تفقد فيها كتلة الذاكرة المخصَّصة عند العنوان المخزَّن في النتيجة كل المراجع وتُجمع كنفايات.</p>
<p>على سبيل المثال، الاستدعاء التالي آمن.</p>
<pre><code class="language-go">
p := (*<span class="hljs-type">int</span>)(unsafe.Pointer(reflect.ValueOf(<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)).Pointer()))
</code></pre>
<p>ومن ناحية أخرى، الاستدعاء التالي خطير.</p>
<pre><code class="language-go">
u := reflect.ValueOf(<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)).Pointer()
<span class="hljs-comment">// في هذه اللحظة، قد تكون كتلة الذاكرة عند العنوان</span>
<span class="hljs-comment">// المخزَّن في u قد جُمعت بالفعل.</span>
p := (*<span class="hljs-type">int</span>)(unsafe.Pointer(u))
</code></pre>
<p>لاحظ أن Go 1.19 يقدّم طريقة جديدة هي <code>reflect.Value.UnsafePointer()</code>، وتُرجع قيمة <code>unsafe.Pointer</code> ويُفضَّل استخدامها على الدالتين المذكورتين للتو. وهذا يعني أن التصميم المتعمَّد القديم يُعتبر الآن غير جيد.</p>
<h3 id="النمط-6-حول-الحقل-reflectsliceheaderdata-أو-reflectstringheaderdata-إلى-مؤشر-غير-آمن-والعكس">النمط 6: حوّل الحقل <code>reflect.SliceHeader.Data</code> أو <code>reflect.StringHeader.Data</code> إلى مؤشر غير آمن، والعكس.</h3>
<p>للسبب نفسه المذكور في القسم الفرعي الأخير، يُعلَن الحقلان <code>Data</code> للنوعين البنيويين <code>SliceHeader</code> و<code>StringHeader</code> في الحزمة القياسية <code>reflect</code> بالنوع <code>uintptr</code> بدلاً من <code>unsafe.Pointer</code>.</p>
<p>يمكننا تحويل مؤشر نص إلى قيمة مؤشر <code>*reflect.StringHeader</code>، حتى نتمكن من التلاعب بالبنية الداخلية للنص. وبالمثل، يمكننا تحويل مؤشر شريحة إلى قيمة مؤشر <code>*reflect.SliceHeader</code>، حتى نتمكن من التلاعب بالبنية الداخلية للشريحة.</p>
<p>مثال على استخدام <code>reflect.StringHeader</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [...]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27;o&#x27;</span>, <span class="hljs-string">&#x27;l&#x27;</span>, <span class="hljs-string">&#x27;a&#x27;</span>, <span class="hljs-string">&#x27;n&#x27;</span>, <span class="hljs-string">&#x27;g&#x27;</span>}
	s := <span class="hljs-string">&quot;Java&quot;</span>
	hdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;s))
	hdr.Data = <span class="hljs-type">uintptr</span>(unsafe.Pointer(&amp;a))
	hdr.Len = <span class="hljs-built_in">len</span>(a)
	fmt.Println(s) <span class="hljs-comment">// Golang</span>
	<span class="hljs-comment">// الآن يتشارك s وa تسلسل البايتات نفسه، ما يجعل</span>
	<span class="hljs-comment">// البايتات في النص s قابلة للتعديل.</span>
	a[<span class="hljs-number">2</span>], a[<span class="hljs-number">3</span>], a[<span class="hljs-number">4</span>], a[<span class="hljs-number">5</span>] = <span class="hljs-string">&#x27;o&#x27;</span>, <span class="hljs-string">&#x27;g&#x27;</span>, <span class="hljs-string">&#x27;l&#x27;</span>, <span class="hljs-string">&#x27;e&#x27;</span>
	fmt.Println(s) <span class="hljs-comment">// Google</span>
}
</code></pre>
<p>مثال على استخدام <code>reflect.SliceHeader</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">6</span>]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27;o&#x27;</span>, <span class="hljs-string">&#x27;1&#x27;</span>, <span class="hljs-string">&#x27;0&#x27;</span>, <span class="hljs-string">&#x27;1&#x27;</span>}
	bs := []<span class="hljs-type">byte</span>(<span class="hljs-string">&quot;Golang&quot;</span>)
	hdr := (*reflect.SliceHeader)(unsafe.Pointer(&amp;bs))
	hdr.Data = <span class="hljs-type">uintptr</span>(unsafe.Pointer(&amp;a))

	hdr.Len = <span class="hljs-number">2</span>
	hdr.Cap = <span class="hljs-built_in">len</span>(a)
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, bs) <span class="hljs-comment">// Go</span>
	bs = bs[:<span class="hljs-built_in">cap</span>(bs)]
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, bs) <span class="hljs-comment">// Go101</span>
}
</code></pre>
<p>عموماً، ينبغي أن نحصل فقط على قيمة مؤشر <code>*reflect.StringHeader</code> من نص فعلي (موجود بالفعل)، أو على قيمة مؤشر <code>*reflect.SliceHeader</code> من شريحة فعلية (موجودة بالفعل). ولا ينبغي أن نفعل العكس، مثل إنشاء نص من <code>StringHeader</code> مخصَّص جديد، أو إنشاء شريحة من <code>SliceHeader</code> مخصَّص جديد. على سبيل المثال، الشيفرة التالية خطيرة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> hdr reflect.StringHeader
hdr.Data = <span class="hljs-type">uintptr</span>(unsafe.Pointer(<span class="hljs-built_in">new</span>([<span class="hljs-number">5</span>]<span class="hljs-type">byte</span>)))
<span class="hljs-comment">// الآن فقدت مصفوفة البايتات المخصَّصة للتو كل</span>
<span class="hljs-comment">// المراجع ويمكن جمعها كنفايات الآن.</span>
hdr.Len = <span class="hljs-number">5</span>
s := *(*<span class="hljs-type">string</span>)(unsafe.Pointer(&amp;hdr)) <span class="hljs-comment">// خطر!</span>
</code></pre>
<p>فيما يلي مثال يوضّح كيفية تحويل نص إلى شريحة بايتات بالطريقة غير الآمنة. وخلافاً للتحويل الآمن من نص إلى شريحة بايتات، لا تخصّص الطريقة غير الآمنة تسلسل بايتات كامناً جديداً للشريحة الناتجة في كل تحويل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
	<span class="hljs-string">&quot;strings&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">String2ByteSlice</span><span class="hljs-params">(str <span class="hljs-type">string</span>)</span></span> (bs []<span class="hljs-type">byte</span>) {
	strHdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;str))
	sliceHdr := (*reflect.SliceHeader)(unsafe.Pointer(&amp;bs))
	sliceHdr.Data = strHdr.Data
	sliceHdr.Cap = strHdr.Len
	sliceHdr.Len = strHdr.Len
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// str := &quot;Golang&quot;</span>
	<span class="hljs-comment">// بالنسبة للمصرِّف القياسي الرسمي، سيجعل السطر أعلاه</span>
	<span class="hljs-comment">// البايتات في str مخصَّصة في منطقة ذاكرة غير قابلة</span>
	<span class="hljs-comment">// للتعديل. لذا نستخدم السطر التالي بدلاً منه.</span>
	str := strings.Join([]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;land&quot;</span>}, <span class="hljs-string">&quot;&quot;</span>)
	s := String2ByteSlice(str)
	fmt.Printf(<span class="hljs-string">&quot;%s\\n&quot;</span>, s) <span class="hljs-comment">// Goland</span>
	s[<span class="hljs-number">5</span>] = <span class="hljs-string">&#x27;g&#x27;</span>
	fmt.Println(str) <span class="hljs-comment">// Golang</span>
}
</code></pre>
<p>ملاحظة، عند استخدام الطريقة غير الآمنة المقدَّمة للتو لتحويل نص إلى شريحة بايتات، يرجى التأكد من عدم تعديل البايتات في شريحة البايتات الناتجة إذا كان النص لا يزال موجوداً (ولأغراض العرض، يخالف المثال أعلاه هذا المبدأ).</p>
<p>ومن الممكن أيضاً تحويل شريحة بايتات إلى نص بطريقة مشابهة، وهي أكثر أماناً قليلاً (لكنها أبطأ قليلاً) من الطريقة المعروضة في النمط 1.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ByteSlice2String</span><span class="hljs-params">(bs []<span class="hljs-type">byte</span>)</span></span> (str <span class="hljs-type">string</span>) {
	sliceHdr := (*reflect.SliceHeader)(unsafe.Pointer(&amp;bs))
	strHdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;str))
	strHdr.Data = sliceHdr.Data
	strHdr.Len = sliceHdr.Len
	<span class="hljs-keyword">return</span>
}
</code></pre>
<p>وبالمثل، يرجى التأكد من عدم تعديل البايتات في شريحة البايتات المعطاة إذا كان النص الناتج لا يزال موجوداً.</p>
<p>بالمناسبة، لنستعرض مثالاً سيئاً يخالف مبدأ النمط 3 (المثال مأخوذ من تعليق على Slack نشره Bryan C. Mills):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Example_Bad</span><span class="hljs-params">()</span></span> *<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">var</span> str = <span class="hljs-string">&quot;godoc&quot;</span>
	hdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;str))
	pbyte := (*<span class="hljs-type">byte</span>)(unsafe.Pointer(hdr.Data + <span class="hljs-number">2</span>))
	<span class="hljs-keyword">return</span> pbyte <span class="hljs-comment">// *pbyte == &#x27;d&#x27;</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-type">string</span>(*Example_Bad()))
}
</code></pre>
<p>تطبيقان صحيحان:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Example_Good1</span><span class="hljs-params">()</span></span> *<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">var</span> str = <span class="hljs-string">&quot;godoc&quot;</span>
	hdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;str))
	pbyte := (*<span class="hljs-type">byte</span>)(unsafe.Pointer(
		<span class="hljs-type">uintptr</span>(unsafe.Pointer(hdr.Data)) + <span class="hljs-number">2</span>))
	<span class="hljs-keyword">return</span> pbyte
}

<span class="hljs-comment">// يعمل منذ Go 1.17.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Example_Good2</span><span class="hljs-params">()</span></span> *<span class="hljs-type">byte</span> {
	<span class="hljs-keyword">var</span> str = <span class="hljs-string">&quot;godoc&quot;</span>
	hdr := (*reflect.StringHeader)(unsafe.Pointer(&amp;str))
	pbyte := (*<span class="hljs-type">byte</span>)(unsafe.Add(unsafe.Pointer(hdr.Data), <span class="hljs-number">2</span>))
	<span class="hljs-keyword">return</span> pbyte
}
</code></pre>
<p>هل الأمر خادع؟ نعم.</p>
<p><a href="https://golang.org/pkg/reflect/#SliceHeader">يتشابه توثيق</a> النوعين <code>SliceHeader</code> و<code>StringHeader</code> في الحزمة القياسية <code>reflect</code> من حيث قولهما إن تمثيلي هذين النوعين البنيويين قد يتغيران في إصدار لاحق. لذا قد تصبح الأمثلة الصالحة أعلاه التي تستخدم النوعين غير صالحة حتى لو بقيت قواعد unsafe دون تغيير. لحسن الحظ، حالياً (Go 1.25)، يتعرّف المصرِّفان الرئيسيان المتاحان لـ Go (المصرِّف القياسي لـ Go ومصرِّف gccgo) على تمثيلي النوعين المعلَنين في الحزمة القياسية <code>reflect</code>.</p>
<p>كما أدرك فريق تطوير نواة Go أن النوعين غير مريحين ومعرَّضان للخطأ، لذا لم يُعد يُوصى بالنوعين منذ Go 1.20 وصارا مهجورين منذ Go 1.21. وبدلاً منهما، ينبغي أن نحاول استخدام الدوال <code>unsafe.String</code> و<code>unsafe.StringData</code> و<code>unsafe.Slice</code> و<code>unsafe.SliceData</code> المشروحة سابقاً في هذا المقال.</p>
<h2 id="كلمات-أخيرة">كلمات أخيرة</h2>
<p>من المحتويات أعلاه، نعلم أنه في بعض الحالات يمكن لآلية unsafe أن تساعدنا في كتابة شيفرة Go أكثر كفاءة. لكن، من السهل جداً إدخال بعض الأخطاء الدقيقة التي تكون احتمالات ظهورها منخفضة جداً عند استخدام آلية unsafe. وقد يعمل برنامج يحتوي على هذه الأخطاء جيداً لمدة طويلة، لكنه يتصرف فجأة بشكل غير طبيعي بل وينهار في وقت لاحق. ومثل هذه الأخطاء يصعب جداً كشفها وتصحيحها.</p>
<p>ينبغي أن نستخدم آلية unsafe فقط عند الضرورة، وأن نستخدمها بحذر شديد. وعلى وجه الخصوص، ينبغي أن نتبع الإرشادات الموضّحة أعلاه.</p>
<p>ومرة أخرى، ينبغي أن ندرك أن آلية unsafe المقدَّمة أعلاه قد تتغير بل وقد تصبح غير صالحة تماماً في إصدارات Go لاحقة، رغم عدم وجود أدلة على أن ذلك سيحدث قريباً. فإذا تغيرت قواعد آلية unsafe، فقد تصبح أنماط استخدام المؤشرات غير الآمنة الصالحة المقدَّمة أعلاه غير صالحة. لذا يرجى الحرص على أن يبقى الانتقال مرة أخرى إلى التطبيقات الآمنة سهلاً في شيفرتك التي تعتمد على آلية unsafe.</p>
<p>وفي الختام، يجدر بالذكر أن خيار مصرِّف للتحليل الديناميكي <code>-gcflags=all=-d=checkptr</code> مدعوم منذ سلسلة أدوات Go 1.14 (ويُوصى باستخدام هذا الخيار على Windows مع سلسلة أدوات Go 1.15+). وعند استخدام هذا الخيار، ستُكشف بعض استخدامات المؤشرات غير الآمنة غير الصحيحة (وليس كلها) في وقت التشغيل. وبمجرد كشف استخدام غير صحيح كهذا، سيحدث panic. والشكر لـ Matthew Dempsky على تطبيق هذه <a href="https://github.com/golang/go/issues/22218">الميزة الرائعة</a>!</p>
`,l={slug:s,group:n,title:a,headings:p,html:t};export{l as default,n as group,p as headings,t as html,s as slug,a as title};
