const s="0.3-memory-allocations",n="optimizations",a="تخصيصات الذاكرة",p=[{depth:2,id:"كتل-الذاكرة",text:"كتل الذاكرة"},{depth:2,id:"أماكن-تخصيص-الذاكرة",text:"أماكن تخصيص الذاكرة"},{depth:2,id:"حالات-تخصيص-الذاكرة",text:"حالات تخصيص الذاكرة"},{depth:2,id:"إهدار-الذاكرة-بسبب-تخصيص-كتل-ذاكرة-أكبر-من-اللازم",text:"إهدار الذاكرة بسبب تخصيص كتل ذاكرة أكبر من اللازم"},{depth:2,id:"تقليل-تخصيصات-الذاكرة-وتوفير-الذاكرة",text:"تقليل تخصيصات الذاكرة وتوفير الذاكرة"},{depth:2,id:"تجنب-التخصيصات-غير-الضرورية-بالتخصيص-المسبق-الكافي",text:"تجنّب التخصيصات غير الضرورية بالتخصيص المسبق الكافي"},{depth:2,id:"تجنب-التخصيصات-إن-أمكن",text:"تجنّب التخصيصات إن أمكن"},{depth:2,id:"توفير-الذاكرة-وتقليل-التخصيصات-بدمج-كتل-الذاكرة",text:"توفير الذاكرة وتقليل التخصيصات بدمج كتل الذاكرة"},{depth:2,id:"استخدام-حوض-ذاكرة-مؤقتة-للقيم-لتجنب-بعض-التخصيصات",text:"استخدام حوض ذاكرة مؤقتة للقيم لتجنّب بعض التخصيصات"}],l=`<h2 id="كتل-الذاكرة">كتل الذاكرة</h2>
<p>تُسمّى وحدات تخصيص الذاكرة الأساسية كتل الذاكرة. وكتلة الذاكرة مقطع ذاكرة متصل. وكما ذُكر سابقاً، يُستضاف جزء القيمة في وقت التشغيل على كتلة ذاكرة واحدة.</p>
<p>وقد تستضيف كتلة ذاكرة واحدة عدة أجزاء قيمة. ويجب ألا يكون حجم كتلة الذاكرة أصغر من حجم أي جزء قيمة تستضيفه.</p>
<p>وعندما تستضيف كتلة ذاكرة جزء قيمة، يمكننا القول إن جزء القيمة يشير إلى كتلة الذاكرة.</p>
<p>تستهلك عمليات تخصيص الذاكرة بعض موارد CPU للعثور على كتل الذاكرة المناسبة. لذا كلما أُنشئت كتل ذاكرة أكثر (من أجل تخصيصات الذاكرة)، استُهلكت موارد CPU أكثر. وفي البرمجة، ينبغي أن نحاول تجنّب تخصيصات الذاكرة غير الضرورية للحصول على أداء أفضل لتنفيذ الشيفرة.</p>
<h2 id="أماكن-تخصيص-الذاكرة">أماكن تخصيص الذاكرة</h2>
<p>قد يعثر وقت تشغيل Go على كتلة ذاكرة على المكدس (وهو أحد نوعي مناطق الذاكرة) الخاص بـ goroutine أو على الكومة (وهي النوع الآخر من مناطق الذاكرة) الخاصة بالبرنامج بأكمله لاستضافة بعض أجزاء القيمة. وتُسمى عملية العثور هذه تخصيصاً (للذاكرة).</p>
<p>تختلف أساليب إدارة الذاكرة في المكدس والكومة اختلافاً كبيراً. وفي معظم الحالات، يكون العثور على كتلة ذاكرة على المكدس أرخص بكثير من العثور عليها على الكومة.</p>
<p>كما أن جمع كتل ذاكرة المكدس أرخص بكثير من جمع كتل ذاكرة الكومة. في الواقع، لا تحتاج كتل ذاكرة المكدس إلى الجمع. ويمكن اعتبار مكدس goroutine في الواقع كتلة ذاكرة واحدة، وسيُجمع كاملاً عند خروج goroutine.</p>
<p>ومن ناحية أخرى، عندما لا تبقى جميع أجزاء القيمة المستضافة على كتلة ذاكرة على الكومة (أو بواسطتها) قيد الاستخدام (بعبارة أخرى، لم يعد أي جزء قيمة حيّ يشير إلى كتلة الذاكرة)، ستُعتبر كتلة الذاكرة نفايات وستُجمع تلقائياً في النهاية، خلال دورات جمع النفايات في وقت التشغيل، وهو ما قد يستهلك موارد CPU معينة (سيُشرح جمع النفايات بالتفصيل في فصل لاحق). وعموماً، كلما زادت كتل الذاكرة المخصَّصة على الكومة، زاد الضغط على جمع النفايات.</p>
<p>ولأن تخصيصات الكومة أغلى بكثير، فإن تخصيصات ذاكرة الكومة وحدها هي التي تدخل في مقاييس التخصيص في نتائج قياس أداء شيفرة Go. ولكن لاحظ أن التخصيص على المكدس لا يزال له كلفة، وإن كانت غالباً أصغر بكثير نسبياً.</p>
<p>يستطيع محلّل الهروب (escape analysis) في مصرِّف Go اكتشاف أن بعض أجزاء القيمة لن يستخدمها إلا goroutine واحد، ويحاول أن يجعل وقت التشغيل يخصّص أجزاء القيمة تلك على المكدس إذا تحققت شروط إضافية معينة. وستُشرح تخصيصات ذاكرة المكدس وتحليل الهروب بمزيد من التفصيل في الفصل التالي.</p>
<h2 id="حالات-تخصيص-الذاكرة">حالات تخصيص الذاكرة</h2>
<p>عموماً، ستُجري كل عملية من العمليات التالية تخصيصاً واحداً على الأقل.</p>
<ul>
<li>تعريف المتغيرات</li>
<li>استدعاء الدالة المدمجة <code>new</code>.</li>
<li>استدعاء الدالة المدمجة <code>make</code>.</li>
<li>تعديل الشرائح والخرائط بالقيم الحرفية المركّبة.</li>
<li>تحويل الأعداد الصحيحة إلى نصوص.</li>
<li>دمج النصوص باستخدام <code>+</code>.</li>
<li>التحويل بين النصوص وشرائح byte، والعكس.</li>
<li>تحويل النصوص إلى شرائح rune.</li>
<li>تغليف القيم في واجهات (تحويل القيم غير الواجهية إلى واجهات).</li>
<li>إلحاق عناصر بشريحة ولا تكون سعة الشريحة كبيرة بما يكفي.</li>
<li>إضافة مدخلات جديدة إلى الخرائط ولا تكون المصفوفة الكامنة (الخاصة بتخزين المدخلات) في الخريطة كبيرة بما يكفي لتخزين المدخلات الجديدة.</li>
</ul>
<p>ومع ذلك، يُجري المصرِّف القياسي الرسمي لـ Go بعض تحسينات الشيفرة الخاصة بحيث لا تُجري بعض العمليات المذكورة أعلاه تخصيصات في حالات معينة. وستُقدَّم هذه التحسينات لاحقاً في هذا الكتاب.</p>
<h2 id="إهدار-الذاكرة-بسبب-تخصيص-كتل-ذاكرة-أكبر-من-اللازم">إهدار الذاكرة بسبب تخصيص كتل ذاكرة أكبر من اللازم</h2>
<p>قد تختلف أحجام كتل الذاكرة المختلفة. لكنها ليست عشوائية. وفي تطبيق وقت التشغيل القياسي الرسمي لـ Go، بالنسبة إلى كتل الذاكرة المخصَّصة على الكومة،</p>
<ul>
<li>تُعرَّف مسبقاً بعض فئات أحجام كتل الذاكرة (التي لا يتجاوز حجمها 32768 بايت). واعتباراً من الإصدار 1.24.x من المصرِّف القياسي الرسمي لـ Go، أصغر فئات الأحجام هي 8 و16 و24 و32 و48 و64 و80 و96 بايت.</li>
<li>أما كتل الذاكرة الأكبر من 32768 بايت، فتتكوّن كل واحدة منها دائماً من عدة صفحات ذاكرة. وحجم صفحة الذاكرة المستخدم في وقت التشغيل القياسي الرسمي لـ Go (إصدارات 1.24) هو 8192 بايت.</li>
</ul>
<p>لذا،</p>
<ul>
<li>لتخصيص كتلة ذاكرة (على الكومة) لقيمة يقع حجمها في المدى [33, 48]، يكون حجم كتلة الذاكرة عموماً (ويجب أن يكون على الأقل) 48. بعبارة أخرى، قد يُهدر ما يصل إلى 15 بايت (إذا كان حجم القيمة 33).</li>
<li>ولإنشاء شريحة byte من 32769 عنصراً على الكومة، يكون حجم كتلة الذاكرة التي تستضيف عناصر الشريحة 40960 (32768 + 8192، أي 5 صفحات ذاكرة). بعبارة أخرى، يُهدر 8191 بايت.</li>
</ul>
<p>بعبارة أخرى، غالباً ما تكون كتل الذاكرة أكبر من اللازم. وقد وُضعت هذه الاستراتيجيات لإدارة الذاكرة بسهولة وكفاءة، لكنها قد تسبّب إهداراً قليلاً للذاكرة أحياناً (نعم، إنها مقايضة).</p>
<p>ويمكن إثبات ذلك بالبرنامج التالي:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-keyword">var</span> t *[<span class="hljs-number">5</span>]<span class="hljs-type">int64</span>
<span class="hljs-keyword">var</span> s []<span class="hljs-type">byte</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		t = &amp;[<span class="hljs-number">5</span>]<span class="hljs-type">int64</span>{}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		s = <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">32769</span>)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(unsafe.Sizeof(*t))      <span class="hljs-comment">// 40</span>
	rf := testing.Benchmark(f)
	<span class="hljs-built_in">println</span>(rf.AllocedBytesPerOp()) <span class="hljs-comment">// 48</span>
	rg := testing.Benchmark(g)
	<span class="hljs-built_in">println</span>(rg.AllocedBytesPerOp()) <span class="hljs-comment">// 40960</span>
}
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">var</span> s = []<span class="hljs-type">byte</span>{<span class="hljs-number">32</span>: <span class="hljs-string">&#x27;b&#x27;</span>} <span class="hljs-comment">// len(s) == 33</span>
<span class="hljs-keyword">var</span> r <span class="hljs-type">string</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Concat</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		r = <span class="hljs-type">string</span>(s) + <span class="hljs-type">string</span>(s)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	br := testing.Benchmark(Concat)
	<span class="hljs-built_in">println</span>(br.AllocsPerOp())       <span class="hljs-comment">// 3</span>
	<span class="hljs-built_in">println</span>(br.AllocedBytesPerOp()) <span class="hljs-comment">// 176</span>
}
</code></pre>
<p>تُجري الدالة <code>Concat</code> ثلاثة تخصيصات. اثنان منها ناتجان عن تحويلي شريحة byte إلى نص <code>string(s)</code>، وحجم كتلتَي الذاكرة اللتين تستضيفان البايتات الكامنة للنصين الناتجين هو 48 لكل منهما (وهي أصغر فئة أحجام لا تقل عن 33). أما التخصيص الثالث فنتج عن دمج النصوص، وحجم كتلة الذاكرة الناتجة هو 80 (أصغر فئة أحجام لا تقل عن 66). وتخصّص التخصيصات الثلاثة 176 (48+48+80) بايت إجمالاً. وفي النهاية، يُهدر 14 بايت. كما يُهدر 44 (15 + 15 + 14) بايت أثناء تنفيذ الدالة <code>Concat</code>.</p>
<p>في المثال أعلاه، تُستخدم نتائج تحويلات <code>string(s)</code> مؤقتاً في عملية دمج النصوص. ووفقاً لتطبيق المصرِّف ووقت التشغيل القياسيين الرسميين الحاليين لـ Go (إصدارات 1.24)، تُخصَّص بايتات النص على الكومة (انظر الأقسام أدناه للتفاصيل). وبعد اكتمال الدمج، تتحوّل كتلتا الذاكرة اللتان تستضيفان بايتات النص إلى نفايات ذاكرة وستُجمعان في النهاية لاحقاً.</p>
<h2 id="تقليل-تخصيصات-الذاكرة-وتوفير-الذاكرة">تقليل تخصيصات الذاكرة وتوفير الذاكرة</h2>
<p>كلما قلّت تخصيصات (كتل) الذاكرة، قلّ استهلاك موارد CPU، وقلّ الضغط على جمع النفايات.</p>
<p>الذاكرة رخيصة هذه الأيام، لكن هذا لا ينطبق على الذاكرة التي تبيعها مزوّدات الحوسبة السحابية. لذا إذا شغّلنا برامج على خوادم سحابية، فكلما وفّرت برامج Go ذاكرة أكثر، وفّرنا مالاً أكثر.</p>
<p>فيما يلي بعض الاقتراحات لتقليل تخصيصات الذاكرة وتوفير الذاكرة أثناء البرمجة.</p>
<h2 id="تجنب-التخصيصات-غير-الضرورية-بالتخصيص-المسبق-الكافي">تجنّب التخصيصات غير الضرورية بالتخصيص المسبق الكافي</h2>
<p>كثيراً ما نستخدم الدالة المدمجة <code>append</code> لإضافة بعض عناصر الشريحة. وفي الجملة <code>r = append(s, elements...)</code>، إذا لم تكن السعة الحرة لـ <code>s</code> كبيرة بما يكفي لاستيعاب جميع العناصر الملحقة، فسيخصّص وقت تشغيل Go كتلة ذاكرة جديدة لاستيعاب جميع عناصر الشريحة الناتجة <code>r</code>.</p>
<p>وإذا احتجنا إلى استدعاء الدالة <code>append</code> عدة مرات لإضافة بعض العناصر، فمن الأفضل ضمان أن تكون للشريحة الأساسية سعة كبيرة بما يكفي، لتجنّب عدة تخصيصات غير ضرورية في عملية الإضافة بأكملها.</p>
<p>مثلاً، لدمج عدة شرائح في شريحة واحدة، يكون التطبيق <code>MergeWithTwoLoops</code> الموضح أدناه أكثر كفاءة من التطبيق <code>MergeWithOneLoop</code>، لأن الأول يُجري تخصيصات أقل وينسخ قيماً أقل.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> allocations

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">getData</span><span class="hljs-params">()</span></span> [][]<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> [][]<span class="hljs-type">int</span>{
		{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>},
		{<span class="hljs-number">9</span>, <span class="hljs-number">10</span>, <span class="hljs-number">11</span>},
		{<span class="hljs-number">6</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">7</span>},
		{<span class="hljs-number">11</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">12</span>, <span class="hljs-number">16</span>},
		{<span class="hljs-number">8</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>},
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MergeWithOneLoop</span><span class="hljs-params">(data ...[]<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> r []<span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> data {
		r = <span class="hljs-built_in">append</span>(r, s...)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MergeWithTwoLoops</span><span class="hljs-params">(data ...[]<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	n := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> data {
		n += <span class="hljs-built_in">len</span>(s)
	}
	r := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, n)
	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> data {
		r = <span class="hljs-built_in">append</span>(r, s...)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_MergeWithOneLoop</span><span class="hljs-params">(b *testing.B)</span></span> {
	data := getData()
	b.ResetTimer()
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = MergeWithOneLoop(data...)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_MergeWithTwoLoops</span><span class="hljs-params">(b *testing.B)</span></span> {
	data := getData()
	b.ResetTimer()
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = MergeWithTwoLoops(data...)
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_MergeWithOneLoop-4   636.6 ns/op  352 B/op  4 allocs/op
Benchmark_MergeWithTwoLoops-4  268.4 ns/op  144 B/op  1 allocs/op

</code></pre>
<p>تُظهر نتائج قياس الأداء أن التخصيصات تؤثر كثيراً في أداء تنفيذ الشيفرة.</p>
<p>لنطبع بعض السجلات لنرى متى يحدث كل تخصيص من التخصيصات الأربعة في نداء الدالة <code>MergeWithOneLoop</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">getData</span><span class="hljs-params">()</span></span> [][]<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> [][]<span class="hljs-type">int</span>{
		{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>},
		{<span class="hljs-number">9</span>, <span class="hljs-number">10</span>, <span class="hljs-number">11</span>},
		{<span class="hljs-number">6</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">7</span>},
		{<span class="hljs-number">11</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">12</span>, <span class="hljs-number">16</span>},
		{<span class="hljs-number">8</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>},
	}
}

<span class="hljs-keyword">const</span> format = <span class="hljs-string">&quot;Allocate from %v to %v (when append slice#%v).\\n&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MergeWithOneLoop</span><span class="hljs-params">(data [][]<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> oldCap <span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> r []<span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> i, s := <span class="hljs-keyword">range</span> data {
		r = <span class="hljs-built_in">append</span>(r, s...)
		<span class="hljs-keyword">if</span> oldCap == <span class="hljs-built_in">cap</span>(r) {
			<span class="hljs-keyword">continue</span>
		}
		fmt.Printf(format, oldCap, <span class="hljs-built_in">cap</span>(r), i)
		oldCap = <span class="hljs-built_in">cap</span>(r)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	MergeWithOneLoop(getData())
}
</code></pre>
<p>المخرجات (للمصرِّف القياسي الرسمي لـ Go v1.24.n):</p>
<pre><code>Allocate from 0 to 2 (when append slice#0).
Allocate from 2 to 6 (when append slice#1).
Allocate from 6 to 12 (when append slice#2).
Allocate from 12 to 24 (when append slice#3).
</code></pre>
<p>من المخرجات، يمكننا أن نستنتج أن نداء <code>append</code> الأخير فقط لا يُجري تخصيصاً.</p>
<p>في الواقع، يمكن أن تكون الدالة <code>Merge_TwoLoops</code> أسرع من ذلك نظرياً. واعتباراً من الإصدار 1.24 من المصرِّف القياسي الرسمي لـ Go، سيصفّر نداء <code>make</code> في الدالة <code>Merge_TwoLoop</code> جميع العناصر المُنشأة للتو، <a href="/article/blog/2022-12-30-go-builtin-slice-manipulations-are-incomplete">وهو أمر غير ضروري في الواقع</a>. وقد تتجنّب تحسينات المصرِّف في الإصدارات المستقبلية عملية التصفير هذه.</p>
<p>بالمناسبة، في التطبيق أعلاه للدالة <code>Merge_TwoLoops</code> نقص. فهو لا يتعامل مع حالة طفح الأعداد الصحيحة. وفيما يلي تطبيق أفضل.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Merge_TwoLoops</span><span class="hljs-params">(data ...[][]<span class="hljs-type">byte</span>)</span></span> []<span class="hljs-type">byte</span> {
	n := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, s := <span class="hljs-keyword">range</span> data {
		<span class="hljs-keyword">if</span> k := n + <span class="hljs-built_in">len</span>(s); k &lt; n {
			<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;slice length overflows&quot;</span>)
		} <span class="hljs-keyword">else</span> {
			n = k
		}
	}
	r := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, n)
	...
}
</code></pre>
<h2 id="تجنب-التخصيصات-إن-أمكن">تجنّب التخصيصات إن أمكن</h2>
<p>التخصيص الأقل أفضل، لكن عدم التخصيص إطلاقاً هو الأفضل.</p>
<p>فيما يلي مثال آخر يوضّح فروق الأداء بين تطبيقين. أحدهما لا يُجري أي تخصيص، والآخر يُجري تخصيصاً واحداً.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> allocations

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">buildOriginalData</span><span class="hljs-params">()</span></span> []<span class="hljs-type">int</span> {
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">1024</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> s {
		s[i] = i
	}
	<span class="hljs-keyword">return</span> s
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">check</span><span class="hljs-params">(v <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> v%<span class="hljs-number">2</span> == <span class="hljs-number">0</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">FilterOneAllocation</span><span class="hljs-params">(data []<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> r = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(data))
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> data {
		<span class="hljs-keyword">if</span> check(v) {
			r = <span class="hljs-built_in">append</span>(r, v)
		}
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">FilterNoAllocations</span><span class="hljs-params">(data []<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> k = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> data {
		<span class="hljs-keyword">if</span> check(v) {
			data[i] = data[k]
			data[k] = v
			k++
		}
	}
	<span class="hljs-keyword">return</span> data[:k]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_FilterOneAllocation</span><span class="hljs-params">(b *testing.B)</span></span> {
	data := buildOriginalData()
	b.ResetTimer()
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = FilterOneAllocation(data)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_FilterNoAllocations</span><span class="hljs-params">(b *testing.B)</span></span> {
	data := buildOriginalData()
	b.ResetTimer()
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = FilterNoAllocations(data)
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_FilterOneAllocation-4  3711 ns/op   8192 B/op  1 allocs/op
Benchmark_FilterNoAllocations-4   903.3 ns/op    0 B/op  0 allocs/op
</code></pre>
<p>من نتائج قياس الأداء، يمكننا أن نستنتج أن التطبيق <code>FilterNoAllocations</code> أعلى أداءً. (وبالطبع، إذا لم يُسمح بتعديل البيانات المُدخلة، فعلينا اختيار تطبيق يُجري تخصيصات.)</p>
<h2 id="توفير-الذاكرة-وتقليل-التخصيصات-بدمج-كتل-الذاكرة">توفير الذاكرة وتقليل التخصيصات بدمج كتل الذاكرة</h2>
<p>أحياناً، يمكننا تخصيص كتلة ذاكرة كبيرة واحدة لاستضافة أجزاء قيمة كثيرة بدلاً من تخصيص كتلة ذاكرة صغيرة لكل جزء قيمة. وسيؤدي فعل ذلك إلى تقليل تخصيصات الذاكرة كثيراً، فيُستهلك قدر أقل من موارد CPU ويُخفَّف ضغط GC إلى حد ما. وأحياناً، قد يقلّل فعل ذلك من إهدار الذاكرة، لكن هذا ليس صحيحاً دائماً.</p>
<p>لنطّلع على مثال:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> allocations

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">const</span> N = <span class="hljs-number">100</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	Title  <span class="hljs-type">string</span>
	Author <span class="hljs-type">string</span>
	Pages  <span class="hljs-type">int</span>
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CreateBooksOnOneLargeBlock</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []*Book {
	books := <span class="hljs-built_in">make</span>([]Book, n)
	pbooks := <span class="hljs-built_in">make</span>([]*Book, n)
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> pbooks {
		pbooks[i] = &amp;books[i]
	}
	<span class="hljs-keyword">return</span> pbooks
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CreateBooksOnManySmallBlocks</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> []*Book {
	books := <span class="hljs-built_in">make</span>([]*Book, n)
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> books {
		books[i] = <span class="hljs-built_in">new</span>(Book)
	}
	<span class="hljs-keyword">return</span> books
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_CreateBooksOnOneLargeBlock</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = CreateBooksOnOneLargeBlock(N)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_CreateBooksOnManySmallBlocks</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		_ = CreateBooksOnManySmallBlocks(N)
	}
}
</code></pre>
<p>نشغّل قياسات الأداء، فنحصل على:</p>
<pre><code>Benchmark_CreateOnOneLargeBlock-4     4372 ns/op  4992 B/op    2 allocs/op
Benchmark_CreateOnManySmallBlocks-4  18017 ns/op  5696 B/op  101 allocs/op
</code></pre>
<p>من النتائج، يمكننا أن نستنتج أن تخصيص أجزاء قيمة صغيرة كثيرة على كتلة ذاكرة كبيرة واحدة</p>
<ol>
<li>يستهلك وقت CPU أقل بكثير.</li>
<li>يستهلك ذاكرة أقل قليلاً.</li>
</ol>
<p>الاستنتاج الأول سهل الفهم. فعملية تخصيص اثنتين تستهلك وقتاً أقل بكثير من 101 عملية تخصيص.</p>
<p>أما الاستنتاج الثاني فقد شُرح فعلاً سابقاً. وكما ذُكر أعلاه، عندما لا يطابق حجم قيمة (جزء قيمة) صغيرة تماماً أي فئة من فئات كتل الذاكرة التي يدعمها وقت التشغيل القياسي الرسمي لـ Go، فستُخصَّص للقيمة (جزء القيمة) الصغيرة كتلة ذاكرة أكبر قليلاً من اللازم إذا أُنشئت القيمة (جزء القيمة) الصغيرة منفردة. وحجم النوع <code>Book</code> هو 40 بايت (على المعماريات 64-بت)، بينما حجم أصغر فئة أحجام لكتل الذاكرة أكبر من 40 هو 48. لذا سيؤدي تخصيص قيمة <code>Book</code> منفردة إلى إهدار 8 بايت.</p>
<p>في الواقع، لا يصح الاستنتاج الثاني إلا في ظروف معينة. وتحديداً، لا يصح الاستنتاج عندما تكون قيمة N في المدى من 820 إلى 852. وعلى وجه الخصوص، عندما N == 820، تُظهر نتائج قياس الأداء أن تخصيص أجزاء قيمة صغيرة كثيرة على كتلة ذاكرة كبيرة واحدة يستهلك ذاكرة أكثر بنسبة 3.5%.</p>
<pre><code>Benchmark_CreateOnOneLargeBlock-4     30491 ns/op  47744 B/op    2 allocs/op
Benchmark_CreateOnManySmallBlocks-4  145204 ns/op  46144 B/op  821 allocs/op
</code></pre>
<p>لماذا تستهلك الدالة <code>CreateBooksOnOneLargeBlock</code> ذاكرة أكثر عندما N == 820؟ لأنها تحتاج إلى تخصيص كتلة ذاكرة لا يقل حجمها الأدنى عن 32800 (820 * 40)، وهو أكبر من أكبر فئة صغيرة لكتل الذاكرة 32768. لذا تحتاج كتلة الذاكرة إلى 5 صفحات ذاكرة، وحجمها الإجمالي 40960 (8192 * 5). بعبارة أخرى، يُهدر 8160 (40960 - 32800) بايت.</p>
<p>ورغم أنه يهدر ذاكرة أكثر أحياناً، فإن تخصيص أجزاء قيمة صغيرة كثيرة على كتلة ذاكرة كبيرة واحدة أفضل نسبياً، بوجه عام، من تخصيص كل واحد منها على كتلة ذاكرة منفصلة. ويصح هذا خصوصاً عندما تكون أعمار أجزاء القيمة الصغيرة متقاربة، إذ يمكن في هذه الحالة أن يتجنّب تخصيص أجزاء قيمة صغيرة كثيرة على كتلة ذاكرة كبيرة واحدة تفتّت الذاكرة بفعالية في كثير من الأحيان.</p>
<h2 id="استخدام-حوض-ذاكرة-مؤقتة-للقيم-لتجنب-بعض-التخصيصات">استخدام حوض ذاكرة مؤقتة للقيم لتجنّب بعض التخصيصات</h2>
<p>أحياناً، نحتاج إلى تخصيص قيم من نوع محدد والتخلّص منها بشكل متكرر من وقت لآخر. ومن الفكرة الجيدة إعادة استخدام القيم المخصَّصة لتجنّب عدد كبير من التخصيصات.</p>
<p>مثلاً، توجد شخصيات غير لاعبين (NPC) كثيرة في ألعاب RTS. وسيُنشأ عدد كبير من شخصيات NPC وتُدمَّر من وقت لآخر خلال جلسة اللعب. والشيفرة المتعلقة بذلك مثل</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> NPC <span class="hljs-keyword">struct</span> {
	name       [<span class="hljs-number">64</span>]<span class="hljs-type">byte</span>
	nameLen    <span class="hljs-type">uint16</span>
	blood      <span class="hljs-type">uint16</span>
	properties <span class="hljs-type">uint32</span>
	x, y       <span class="hljs-type">float64</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SpawnNPC</span><span class="hljs-params">(name <span class="hljs-type">string</span>, x, y <span class="hljs-type">float64</span>)</span></span> *NPC {
	<span class="hljs-keyword">var</span> npc = newNPC()
	npc.nameLen = <span class="hljs-type">uint16</span>(<span class="hljs-built_in">copy</span>(npc.name[:], name))
	npc.x = x
	npc.y = y
	<span class="hljs-keyword">return</span> npc
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">newNPC</span><span class="hljs-params">()</span></span> *NPC {
	<span class="hljs-keyword">return</span> &amp;NPC{}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">releaseNPC</span><span class="hljs-params">(npc *NPC)</span></span> {
}
</code></pre>
<p>ولأن Go يدعم جمع النفايات التلقائي، قد لا تفعل الدالة <code>releaseNPC</code> شيئاً. غير أن مثل هذا التطبيق سيؤدي إلى عدد كبير من التخصيصات أثناء اللعب ويسبّب ضغطاً كبيراً على جمع النفايات، بحيث يصعب ضمان معدل FPS جيد للعبة (إطاراً في الثانية).</p>
<p>ويمكننا بدلاً من ذلك استخدام حوض ذاكرة مؤقتة لتقليل التخصيصات، كما في الشيفرة الموضحة أدناه.</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> <span class="hljs-string">&quot;container/list&quot;</span>

<span class="hljs-keyword">var</span> npcPool = <span class="hljs-keyword">struct</span> {
	sync.Mutex
	*list.List
}{
	List: list.New(),
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">newNPC</span><span class="hljs-params">()</span></span> *NPC {
	npcPool.Lock()
	<span class="hljs-keyword">defer</span> npcPool.Unlock()
	<span class="hljs-keyword">if</span> npcPool.Len() == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> &amp;NPC{}
	}
	<span class="hljs-keyword">return</span> npcPool.Remove(npcPool.Front()).(*NPC)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">releaseNPC</span><span class="hljs-params">(npc *NPC)</span></span> {
	npcPool.Lock()
	<span class="hljs-keyword">defer</span> npcPool.Unlock()
	*npc = NPC{} <span class="hljs-comment">// تصفير NPC المحرَّرة</span>
	npcPool.PushBack(npc)
}
</code></pre>
<p>وباستخدام الحوض (ويسمى أيضاً القائمة الحرة)، ستقلّ تخصيصات قيم <code>NPC</code> كثيراً، وهو أمر مفيد جداً للحفاظ على معدل FPS سلس (إطاراً في الثانية) أثناء اللعب.</p>
<p>وإذا كان حوض الذاكرة المؤقتة يُستخدم في goroutine واحد فقط، فلا حاجة إلى مزامنات التزامن في التطبيق.</p>
<p>ويمكننا أيضاً تحديد حجم أقصى للحوض لتجنّب أن يشغل الحوض ذاكرة كبيرة جداً.</p>
<p>توفّر الحزمة القياسية <code>sync</code> نوع <code>Pool</code> لتقديم وظائف مشابهة، لكن مع عدة فروق في التصميم:</p>
<ul>
<li>سيُجمع أي كائن حر في <code>sync.Pool</code> تلقائياً كنفايات إذا وُجد أنه غير مستخدم في دورتَي جمع نفايات متتاليتين. وهذا يعني أن الحجم الأقصى لـ <code>sync.Pool</code> ديناميكي ويعتمد على الطلب في وقت التشغيل.</li>
<li>يمكن أن تختلف أنواع الكائنات وأحجامها في <code>sync.Pool</code> نفسه. لكن أفضل ممارسة هي ضمان أن الكائنات الموضوعة في <code>sync.Pool</code> نفسه من النوع نفسه ولها الحجم نفسه.</li>
</ul>
<p>شخصياً، أجد أن تصميم <code>sync.Pool</code> قلّما يلبّي الاحتياجات عملياً. لذا كثيراً ما أستخدم تطبيقات مخصّصة لحوض ذاكرة مؤقتة للقيم في مشاريع Go الخاصة بي.</p>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
