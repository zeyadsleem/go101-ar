const s="pointer",n="fundamentals",a="المؤشرات في Go",p=[{depth:2,id:"عناوين-الذاكرة",text:"عناوين الذاكرة"},{depth:2,id:"عناوين-القيم",text:"عناوين القيم"},{depth:2,id:"ما-هي-المؤشرات",text:"ما هي المؤشرات؟"},{depth:2,id:"أنواع-المؤشرات-وقيمها-في-go",text:"أنواع المؤشرات وقيمها في Go"},{depth:2,id:"حول-كلمة-quotreferencequot",text:"حول كلمة &quot;reference&quot;"},{depth:2,id:"كيف-نحصل-على-قيمة-مؤشر-وما-هي-القيم-القابلة-للعنونة",text:"كيف نحصل على قيمة مؤشر وما هي القيم القابلة للعنونة؟"},{depth:2,id:"فك-إشارة-المؤشر",text:"فك إشارة المؤشر"},{depth:2,id:"لماذا-نحتاج-إلى-المؤشرات",text:"لماذا نحتاج إلى المؤشرات؟"},{depth:2,id:"إرجاع-مؤشرات-المتغيرات-المحلية-آمن-في-go",text:"إرجاع مؤشرات المتغيرات المحلية آمن في Go"},{depth:2,id:"القيود-على-المؤشرات-في-go",text:"القيود على المؤشرات في Go"},{depth:3,id:"قيم-المؤشرات-في-go-لا-تدعم-العمليات-الحسابية",text:"قيم المؤشرات في Go لا تدعم العمليات الحسابية"},{depth:3,id:"لا-يمكن-تحويل-قيمة-مؤشر-إلى-نوع-مؤشر-اعتباطي",text:"لا يمكن تحويل قيمة مؤشر إلى نوع مؤشر اعتباطي"},{depth:3,id:"لا-يمكن-مقارنة-قيمة-مؤشر-بقيم-من-نوع-مؤشر-اعتباطي",text:"لا يمكن مقارنة قيمة مؤشر بقيم من نوع مؤشر اعتباطي"},{depth:3,id:"لا-يمكن-إسناد-قيمة-مؤشر-إلى-قيم-مؤشرات-من-أنواع-مؤشرات-أخرى",text:"لا يمكن إسناد قيمة مؤشر إلى قيم مؤشرات من أنواع مؤشرات أخرى"},{depth:2,id:"من-الممكن-كسر-قيود-المؤشرات-في-go",text:"من الممكن كسر قيود المؤشرات في Go"}],e=`<p>على الرغم من أن Go تستوعب ميزات كثيرة من جميع أنواع اللغات الأخرى، فإن Go تُنظر إليها أساسًا على أنها لغة من عائلة C. ومن الأدلة على ذلك أن Go تدعم المؤشرات أيضًا. وتتشابه مؤشرات Go ومؤشرات C كثيرًا في جوانب عديدة، لكن توجد أيضًا بعض الاختلافات بين مؤشرات Go ومؤشرات C. وستسرد هذه المقالة جميع أنواع المفاهيم والتفاصيل المتعلقة بالمؤشرات في Go.</p>
<h2 id="عناوين-الذاكرة">عناوين الذاكرة</h2>
<p>يعني عنوان الذاكرة موضعًا محددًا في الذاكرة في البرمجة.</p>
<p>عمومًا، يُخزَّن عنوان الذاكرة في كلمة أصلية (native word) غير سالبة من نوع عدد صحيح. وحجم الكلمة الأصلية هو 4 (بايت) على معماريات 32-بت و8 (بايت) على معماريات 64-بت. لذا فإن الحجم النظري الأقصى لمساحة الذاكرة هو 2<sup>32</sup> بايت، أي 4GB (1GB == 2<sup>30</sup> بايت)، على معماريات 32-بت، وهو 2<sup>64</sup> بايت أي 16EB (1EB == 1024PB، 1PB == 1024TB، 1TB == 1024GB)، على معماريات 64-بت.</p>
<p>غالبًا ما تُمثَّل عناوين الذاكرة بقيم حرفية صحيحة ست عشرية، مثل <code>0x1234CDEF</code>.</p>
<h2 id="عناوين-القيم">عناوين القيم</h2>
<p>يعني عنوان القيمة عنوان البداية لمقطع الذاكرة الذي يشغله <a href="/article/fundamentals/value-part">الجزء المباشر</a> من القيمة.</p>
<h2 id="ما-هي-المؤشرات">ما هي المؤشرات؟</h2>
<p>المؤشر نوع من الأنواع في Go. وتُستخدم قيمة المؤشر لتخزين عنوان ذاكرة، وهو عمومًا عنوان قيمة أخرى.</p>
<p>وعلى خلاف لغة C، وُضعت لأسباب تتعلق بالأمان بعض القيود على مؤشرات Go. يرجى قراءة الأقسام التالية للتفاصيل.</p>
<h2 id="أنواع-المؤشرات-وقيمها-في-go">أنواع المؤشرات وقيمها في Go</h2>
<p>في Go، يمكن تمثيل نوع مؤشر غير مسمّى بـ <code>*T</code>، حيث يمكن أن يكون <code>T</code> نوعًا اعتباطيًا. ويُسمّى النوع <code>T</code> النوع الأساس (base type) لنوع المؤشر <code>*T</code>.</p>
<p>يمكننا تعريف أنواع مؤشرات مسمّاة، لكن لا يُنصح عمومًا باستخدام أنواع المؤشرات المسمّاة، لأن لأنواع المؤشرات غير المسمّاة قابلية قراءة أفضل.</p>
<p>إذا كان <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الكامن</a> لنوع مؤشر مسمّى هو <code>*T</code>، فإن النوع الأساس لنوع المؤشر المسمّى هو <code>T</code>.</p>
<p>نوعا مؤشر غير مسمّيين لهما النوع الأساس نفسه هما النوع نفسه.</p>
<p>مثال:</p>
<pre><code class="language-go">
*<span class="hljs-type">int</span>  <span class="hljs-comment">// نوع مؤشر غير مسمّى نوعه الأساس int.</span>
**<span class="hljs-type">int</span> <span class="hljs-comment">// نوع مؤشر غير مسمّى نوعه الأساس *int.</span>

<span class="hljs-comment">// Ptr نوع مؤشر مسمّى نوعه الأساس int.</span>
<span class="hljs-keyword">type</span> Ptr *<span class="hljs-type">int</span>
<span class="hljs-comment">// PP نوع مؤشر مسمّى نوعه الأساس Ptr.</span>
<span class="hljs-keyword">type</span> PP *Ptr
</code></pre>
<p>تُمثَّل القيم الصفرية لأي أنواع مؤشرات بالمعرَّف المعلَن مسبقًا <code>nil</code>. ولا تُخزَّن أي عناوين في قيم المؤشرات nil.</p>
<p>لا يمكن لقيمة من نوع مؤشر نوعه الأساس <code>T</code> إلا تخزين عناوين قيم من النوع <code>T</code>.</p>
<h2 id="حول-كلمة-quotreferencequot">حول كلمة &quot;reference&quot;</h2>
<p>في Go 101، تشير كلمة &quot;reference&quot; إلى علاقة. فمثلًا، إذا خزّنت قيمة مؤشر عنوان قيمة أخرى، فيمكننا القول إن قيمة المؤشر تُشير (مباشرةً) إلى القيمة الأخرى، وإن للقيمة الأخرى مرجعًا واحدًا على الأقل. واستخدامات كلمة &quot;reference&quot; في Go 101 متوافقة مع مواصفات Go.</p>
<p>وعندما تحمل قيمة مؤشر مرجعًا إلى قيمة أخرى، كثيرًا ما نقول أيضًا إن قيمة المؤشر تُشير إلى القيمة الأخرى.</p>
<h2 id="كيف-نحصل-على-قيمة-مؤشر-وما-هي-القيم-القابلة-للعنونة">كيف نحصل على قيمة مؤشر وما هي القيم القابلة للعنونة؟</h2>
<p>هناك طريقتان للحصول على قيمة مؤشر غير nil.</p>
<ol>
<li>يمكن استخدام الدالة المدمجة <code>new</code> لتخصيص ذاكرة لقيمة من أي نوع. ستخصّص <code>new(T)</code> ذاكرة لقيمة <code>T</code> (متغير مجهول) وتُرجع عنوان القيمة <code>T</code>. والقيمة المخصَّصة هي قيمة صفرية من النوع <code>T</code>. ويُنظر إلى العنوان المُرجَع على أنه قيمة مؤشر من النوع <code>*T</code>.</li>
<li>يمكننا أيضًا أخذ عناوين القيم القابلة للعنونة في Go. فبالنسبة لقيمة قابلة للعنونة <code>t</code> من النوع <code>T</code>، يمكننا استخدام التعبير <code>&amp;t</code> لأخذ عنوان <code>t</code>، حيث <code>&amp;</code> هو المعامل المستخدم لأخذ عناوين القيم. ويُنظر إلى نوع <code>&amp;t</code> على أنه <code>*T</code>.</li>
</ol>
<p>بوجه عام، تعني القيمة القابلة للعنونة قيمة مُستضافة في مكان ما في الذاكرة. ولا نحتاج حاليًا إلا إلى معرفة أن جميع المتغيرات قابلة للعنونة، بينما الثوابت واستدعاءات الدوال ونتائج التحويل الصريح كلها غير قابلة للعنونة. وعند تعريف متغير، سيخصّص وقت تشغيل Go قطعة ذاكرة للمتغير. وعنوان البداية لتلك القطعة من الذاكرة هو عنوان المتغير.</p>
<p>سنتعلّم لاحقًا قيمًا أخرى قابلة للعنونة وغير قابلة للعنونة من مقالات أخرى. وإذا كنت ملمًّا بالفعل بـ Go، فيمكنك قراءة <a href="/article/fundamentals/summaries#not-addressable">هذا الملخص</a> للحصول على قوائم القيم القابلة للعنونة وغير القابلة للعنونة في Go.</p>
<p>سيعرض القسم التالي مثالًا على كيفية الحصول على قيم المؤشرات.</p>
<h2 id="فك-إشارة-المؤشر">فك إشارة المؤشر</h2>
<p>بإعطاء قيمة مؤشر <code>p</code> من نوع مؤشر نوعه الأساس <code>T</code>، كيف يمكنك الحصول على القيمة الموجودة عند العنوان المخزَّن في المؤشر (أي القيمة التي يُشير إليها المؤشر)؟ ما عليك إلا استخدام التعبير <code>*p</code>، حيث يُسمّى <code>*</code> معامل فك الإشارة. ويُسمّى <code>*p</code> فك إشارة المؤشر <code>p</code>. وفك إشارة المؤشر هو العملية العكسية لأخذ العنوان. ونتيجة <code>*p</code> قيمة من النوع <code>T</code> (النوع الأساس لنوع <code>p</code>).</p>
<p>يؤدي فك إشارة مؤشر nil إلى panic في وقت التشغيل.</p>
<p>يعرض البرنامج التالي بعض الأمثلة على أخذ العناوين وفك إشارة المؤشرات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	p0 := <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)   <span class="hljs-comment">// p0 يشير إلى قيمة int صفرية.</span>
	fmt.Println(p0)  <span class="hljs-comment">// (نص عنوان ست عشري)</span>
	fmt.Println(*p0) <span class="hljs-comment">// 0</span>

	<span class="hljs-comment">// x نسخة من القيمة الموجودة في</span>
	<span class="hljs-comment">// العنوان المخزَّن في p0.</span>
	x := *p0
	<span class="hljs-comment">// كلاهما يأخذ عنوان x.</span>
	<span class="hljs-comment">// x و*p1 و*p2 تمثّل القيمة نفسها.</span>
	p1, p2 := &amp;x, &amp;x
	fmt.Println(p1 == p2) <span class="hljs-comment">// true</span>
	fmt.Println(p0 == p1) <span class="hljs-comment">// false</span>
	p3 := &amp;*p0 <span class="hljs-comment">// &lt;=&gt; p3 := &amp;(*p0) &lt;=&gt; p3 := p0</span>
	<span class="hljs-comment">// الآن، يخزّن p3 وp0 العنوان نفسه.</span>
	fmt.Println(p0 == p3) <span class="hljs-comment">// true</span>
	*p0, *p1 = <span class="hljs-number">123</span>, <span class="hljs-number">789</span>
	fmt.Println(*p2, x, *p3) <span class="hljs-comment">// 789 789 123</span>

	fmt.Printf(<span class="hljs-string">&quot;%T, %T \\n&quot;</span>, *p0, x) <span class="hljs-comment">// int, int</span>
	fmt.Printf(<span class="hljs-string">&quot;%T, %T \\n&quot;</span>, p0, p1) <span class="hljs-comment">// *int, *int</span>
}
</code></pre>
<p>تصوّر الصورة التالية علاقات القيم المستخدمة في البرنامج أعلاه.</p>
<p><img src="/images/go101/fundamentals/pointer.png" alt=""></p>
<h2 id="لماذا-نحتاج-إلى-المؤشرات">لماذا نحتاج إلى المؤشرات؟</h2>
<p>لننظر أولًا إلى مثال.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">double</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
	x += x
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = <span class="hljs-number">3</span>
	double(a)
	fmt.Println(a) <span class="hljs-comment">// 3</span>
}
</code></pre>
<p>يُتوقَّع من الدالة <code>double</code> في المثال أعلاه أن تعدّل المعطى المُدخَل بمضاعفته. لكنها تفشل في ذلك. لماذا؟ لأن جميع إسنادات القيم، بما فيها تمرير معطيات الدوال، هي نسخ للقيم في Go. وما عدّلته الدالة <code>double</code> هو نسخة (<code>x</code>) من المتغير <code>a</code> وليس المتغير <code>a</code>.</p>
<p>أحد الحلول لإصلاح الدالة <code>double</code> أعلاه هو جعلها تُرجع نتيجة التعديل. ولا يصلح هذا الحل دائمًا لجميع الحالات. ويعرض المثال التالي حلًا آخر باستخدام وسيط مؤشر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">double</span><span class="hljs-params">(x *<span class="hljs-type">int</span>)</span></span> {
	*x += *x
	x = <span class="hljs-literal">nil</span> <span class="hljs-comment">// هذا السطر للتوضيح فقط</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = <span class="hljs-number">3</span>
	double(&amp;a)
	fmt.Println(a) <span class="hljs-comment">// 6</span>
	p := &amp;a
	double(p)
	fmt.Println(a, p == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// 12 false</span>
}
</code></pre>
<p>يمكننا أن نجد أنه بتغيير الوسيط إلى نوع مؤشر، فإن معطى المؤشر الممرَّر <code>&amp;a</code> ونسخته <code>x</code> المستخدمة في جسم الدالة يُشيران معًا إلى القيمة نفسها، لذا فإن التعديل على <code>*x</code> مكافئ لتعديل على <code>*p</code>، أي المتغير <code>a</code>. بعبارة أخرى، يمكن الآن أن ينعكس التعديل الحاصل في جسم الدالة <code>double</code> خارج الدالة.</p>
<p>وبالطبع، لا يزال تعديل نسخة معطى المؤشر الممرَّر نفسه غير قادر على الانعكاس على معطى المؤشر الممرَّر. فبعد الاستدعاء الثاني للدالة <code>double</code>، لا يُعدَّل المؤشر المحلي <code>p</code> إلى <code>nil</code>.</p>
<p>باختصار، توفّر المؤشرات طرقًا غير مباشرة للوصول إلى بعض القيم. ولا تمتلك لغات عديدة مفهوم المؤشرات. ومع ذلك، فالمؤشرات مخفية فحسب تحت مفاهيم أخرى في تلك اللغات.</p>
<h2 id="إرجاع-مؤشرات-المتغيرات-المحلية-آمن-في-go">إرجاع مؤشرات المتغيرات المحلية آمن في Go</h2>
<p>على خلاف لغة C، فإن Go لغة تدعم جمع النفايات، لذا فإرجاع عنوان متغير محلي آمن تمامًا في Go.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">newInt</span><span class="hljs-params">()</span></span> *<span class="hljs-type">int</span> {
	a := <span class="hljs-number">3</span>
	<span class="hljs-keyword">return</span> &amp;a
}
</code></pre>
<h2 id="القيود-على-المؤشرات-في-go">القيود على المؤشرات في Go</h2>
<p>لأسباب أمنية، تفرض Go بعض القيود على المؤشرات (مقارنةً بمؤشرات لغة C). وبتطبيق هذه القيود، تحافظ Go على فوائد المؤشرات وتتجنّب في الوقت نفسه خطورة المؤشرات.</p>
<h3 id="قيم-المؤشرات-في-go-لا-تدعم-العمليات-الحسابية">قيم المؤشرات في Go لا تدعم العمليات الحسابية</h3>
<p>في Go، لا يمكن للمؤشرات إجراء عمليات حسابية. فبالنسبة لمؤشر <code>p</code>، يُعدّ <code>p++</code> و<code>p-2</code> غير قانونيين كلاهما.</p>
<p>وإذا كان <code>p</code> مؤشرًا إلى قيمة عددية، فسيرى المصرِّف أن <code>*p++</code> جملة قانونية ويعاملها على أنها <code>(*p)++</code>. بعبارة أخرى، أسبقية معامل فك إشارة المؤشر <code>*</code> أعلى من أسبقية معامل الزيادة <code>++</code> ومعامل النقصان <code>--</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := <span class="hljs-type">int64</span>(<span class="hljs-number">5</span>)
	p := &amp;a

	<span class="hljs-comment">// السطران التاليان لا يُصرَّفان.</span>
	<span class="hljs-comment">/*
	p++
	p = (&amp;a) + 8
	*/</span>

	*p++
	fmt.Println(*p, a)   <span class="hljs-comment">// 6 6</span>
	fmt.Println(p == &amp;a) <span class="hljs-comment">// true</span>

	*&amp;a++
	*&amp;*&amp;a++
	**&amp;p++
	*&amp;*p++
	fmt.Println(*p, a) <span class="hljs-comment">// 10 10</span>
}
</code></pre>
<h3 id="لا-يمكن-تحويل-قيمة-مؤشر-إلى-نوع-مؤشر-اعتباطي">لا يمكن تحويل قيمة مؤشر إلى نوع مؤشر اعتباطي</h3>
<p>في Go، لا يمكن تحويل قيمة مؤشر من نوع المؤشر <code>T1</code> مباشرةً وبشكل صريح إلى نوع مؤشر آخر <code>T2</code> إلا إذا تحقق أحد الشرطين التاليين.</p>
<ol>
<li>أن يكون النوعان الكامنان للنوعين <code>T1</code> و<code>T2</code> متماثلين (بإهمال وسوم البنيات (struct tags))، وبوجه خاص إذا كان أحد النوعين <code>T1</code> و<code>T2</code> <a href="/article/fundamentals/type-system-overview#named-type">غير مسمّى</a> وكان نوعاهما الكامنان متماثلين (مع مراعاة وسوم البنيات)، فيمكن أن يكون التحويل ضمنيًا. وستُشرح أنواع البنيات وقيمها في <a href="/article/fundamentals/struct">المقال التالي</a>.</li>
<li>أن يكون النوعان <code>T1</code> و<code>T2</code> كليهما نوعي مؤشر غير مسمّيين وأن يكون النوعان الكامنان لنوعيهما الأساسيين متماثلين (بإهمال وسوم البنيات).</li>
</ol>
<p>فمثلًا، بالنسبة لأنواع المؤشرات المعروضة أدناه:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int64</span>
<span class="hljs-keyword">type</span> Ta    *<span class="hljs-type">int64</span>
<span class="hljs-keyword">type</span> Tb    *MyInt
</code></pre>
<p>توجد الحقائق التالية:</p>
<ol>
<li>يمكن تحويل قيم من النوع <code>*int64</code> ضمنيًا إلى النوع <code>Ta</code>، والعكس صحيح، لأن نوعيهما الكامنين هما <code>*int64</code>.</li>
<li>يمكن تحويل قيم من النوع <code>*MyInt</code> ضمنيًا إلى النوع <code>Tb</code>، والعكس صحيح، لأن نوعيهما الكامنين هما <code>*MyInt</code>.</li>
<li>يمكن تحويل قيم من النوع <code>*MyInt</code> صراحةً إلى النوع <code>*int64</code>، والعكس صحيح، لأنهما غير مسمّيين والنوعان الكامنان لنوعيهما الأساسيين هما <code>int64</code>.</li>
<li>لا يمكن تحويل قيم من النوع <code>Ta</code> مباشرةً إلى النوع <code>Tb</code>، حتى ولو بشكل صريح. لكن بفضل الحقائق الثلاث الأولى المذكورة للتو، يمكن تحويل قيمة <code>pa</code> من النوع <code>Ta</code> بشكل غير مباشر إلى النوع <code>Tb</code> بتداخل ثلاثة تحويلات صريحة، <code>Tb((*MyInt)((*int64)(pa)))</code>.</li>
</ol>
<p>ولا يمكن تحويل أي من أنواع المؤشرات هذه إلى النوع <code>*uint64</code> بأي من الطرق الآمنة.</p>
<h3 id="لا-يمكن-مقارنة-قيمة-مؤشر-بقيم-من-نوع-مؤشر-اعتباطي">لا يمكن مقارنة قيمة مؤشر بقيم من نوع مؤشر اعتباطي</h3>
<p>في Go، يمكن مقارنة المؤشرات بالمعاملين <code>==</code> و<code>!=</code>. ولا يمكن مقارنة قيمتي مؤشر في Go إلا إذا تحقق أحد الشروط الثلاثة التالية.</p>
<ol>
<li>أن يكون نوعا المؤشرين في Go متماثلين.</li>
<li>أن يمكن تحويل إحدى قيمتي المؤشر ضمنيًا إلى نوع المؤشر الآخر. بعبارة أخرى، يجب أن يكون النوعان الكامنان للنوعين متماثلين وأن يكون أحد نوعي المؤشرين في Go نوعًا غير مسمّى.</li>
<li>أن يكون واحد فقط من المؤشرين ممثَّلًا بالمعرّف العاري (غير المنسوب إلى نوع) <code>nil</code>.</li>
</ol>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int64</span>
	<span class="hljs-keyword">type</span> Ta    *<span class="hljs-type">int64</span>
	<span class="hljs-keyword">type</span> Tb    *MyInt

	<span class="hljs-comment">// 4 مؤشرات nil من أنواع مختلفة.</span>
	<span class="hljs-keyword">var</span> pa0 Ta
	<span class="hljs-keyword">var</span> pa1 *<span class="hljs-type">int64</span>
	<span class="hljs-keyword">var</span> pb0 Tb
	<span class="hljs-keyword">var</span> pb1 *MyInt

	<span class="hljs-comment">// الأسطر الستة التالية تُصرَّف كلها بنجاح.</span>
	<span class="hljs-comment">// نتائج المقارنات كلها true.</span>
	_ = pa0 == pa1
	_ = pb0 == pb1
	_ = pa0 == <span class="hljs-literal">nil</span>
	_ = pa1 == <span class="hljs-literal">nil</span>
	_ = pb0 == <span class="hljs-literal">nil</span>
	_ = pb1 == <span class="hljs-literal">nil</span>

	<span class="hljs-comment">// لا يُصرَّف أي من الأسطر الثلاثة التالية بنجاح.</span>
	<span class="hljs-comment">/*
	_ = pa0 == pb0
	_ = pa1 == pb1
	_ = pa0 == Tb(nil)
	*/</span>
}
</code></pre>
<h3 id="لا-يمكن-إسناد-قيمة-مؤشر-إلى-قيم-مؤشرات-من-أنواع-مؤشرات-أخرى">لا يمكن إسناد قيمة مؤشر إلى قيم مؤشرات من أنواع مؤشرات أخرى</h3>
<p>شروط إسناد قيمة مؤشر إلى قيمة مؤشر أخرى هي نفس شروط مقارنة قيمة مؤشر بقيمة مؤشر أخرى، المذكورة أعلاه.</p>
<h2 id="من-الممكن-كسر-قيود-المؤشرات-في-go">من الممكن كسر قيود المؤشرات في Go</h2>
<p>كما ذُكر في بداية هذه المقالة، يمكن استخدام الآليات (وتحديدًا النوع <code>unsafe.Pointer</code>) التي توفّرها <a href="/article/fundamentals/unsafe">حزمة <code>unsafe</code> القياسية</a> لكسر القيود المفروضة على المؤشرات في Go. والنوع <code>unsafe.Pointer</code> شبيه بـ <code>void*</code> في C. وعمومًا لا يُنصح باستخدام الطرق غير الآمنة.</p>
`,c={slug:s,group:n,title:a,headings:p,html:e};export{c as default,n as group,p as headings,e as html,s as slug,a as title};
