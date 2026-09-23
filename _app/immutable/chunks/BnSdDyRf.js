const s="6-map",n="optimizations",a="الخرائط",p=[{depth:2,id:"تفريغ-مدخلات-الخريطة",text:"تفريغ مدخلات الخريطة"},{depth:2,id:"amapkey-أكثر-كفاءة-من-amapkey-amapkey-1",text:"aMap[key]++ أكثر كفاءة من aMap[key] = aMap[key] + 1"},{depth:2,id:"المؤشرات-في-الخرائط",text:"المؤشرات في الخرائط"},{depth:2,id:"استخدام-مصفوفات-byte-بدلا-من-النصوص-القصيرة-كمفاتيح",text:"استخدام مصفوفات byte بدلاً من النصوص القصيرة كمفاتيح"},{depth:2,id:"تقليل-تكرار-تعديل-عناصر-الخريطة",text:"تقليل تكرار تعديل عناصر الخريطة"},{depth:2,id:"حاول-تنمية-الخريطة-في-خطوة-واحدة",text:"حاول تنمية الخريطة في خطوة واحدة"},{depth:2,id:"استخدام-جداول-الفهارس-بدلا-من-الخرائط-التي-لا-تملك-أنواع-مفاتيحها-إلا-مجموعة-صغيرة-من-القيم-الممكنة",text:"استخدام جداول الفهارس بدلاً من الخرائط التي لا تملك أنواع مفاتيحها إلا مجموعة صغيرة من القيم الممكنة"}],l=`<p>في Go، سعة الخريطة غير محدودة نظرياً، ولا يحدّها إلا الذاكرة المتاحة. ولهذا لا تنطبق الدالة المدمجة <code>cap</code> على الخرائط.</p>
<p>في تطبيق وقت التشغيل القياسي الرسمي لـ Go، تُطبَّق الخرائط داخلياً كجداول تجزئة (hashtables). ويحتفظ كل جدول تجزئة (خريطة) بمصفوفة داعمة (backing array) لتخزين مدخلات الخريطة (أزواج المفتاح-القيمة). وبإضافة المزيد والمزيد من المدخلات إلى خريطة، قد يُرى أن حجم المصفوفة الداعمة صغير جداً لتخزين مزيد من المدخلات، فتُخصَّص مصفوفة داعمة جديدة أكبر وتُنقل المدخلات الحالية (في المصفوفة الداعمة القديمة) إليها، ثم تُهمل المصفوفة الداعمة القديمة.</p>
<p>في تطبيق وقت التشغيل القياسي الرسمي لـ Go، لن تتقلّص المصفوفة الداعمة لخريطة أبداً، حتى إذا حُذفت جميع المدخلات من الخريطة. وهذا شكل من أشكال إهدار الذاكرة. لكنه قلّما يمثّل مشكلة عملياً، بل كثيراً ما يكون مفيداً لأداء البرنامج.</p>
<h2 id="تفريغ-مدخلات-الخريطة">تفريغ مدخلات الخريطة</h2>
<p>يمكننا استخدام الحلقة التالية لتفريغ جميع مدخلات خريطة:</p>
<pre><code class="language-go">	<span class="hljs-keyword">for</span> key := <span class="hljs-keyword">range</span> aMap {
		<span class="hljs-built_in">delete</span>(aMap, key)
	}
</code></pre>
<p>الحلقة مُحسَّنة تحسيناً خاصاً (إلا إذا وُجدت مدخلات بمفاتيح NaN) بحيث يكون تنفيذها سريعاً جداً. ولكن لاحظ أنه، كما ذُكر أعلاه، لا تتقلّص المصفوفة الداعمة للخريطة المفرَّغة بعد الحلقة. فكيف نحرّر المصفوفة الداعمة للخريطة؟ هناك طريقتان:</p>
<pre><code class="language-go">	aMap = <span class="hljs-literal">nil</span>
	<span class="hljs-comment">// أو</span>
	aMap = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[K]V)
</code></pre>
<p>إذا لم تُشِر أي جهة أخرى إلى المصفوفة الداعمة للخريطة، فستُجمع المصفوفة الداعمة في النهاية بعد تحريرها.</p>
<p>إذا كانت ستُضاف مدخلات جديدة كثيرة إلى الخريطة بعد تفريغها، فتُفضَّل الطريقة الأولى؛ وإلا، فتُفضَّل الطريقة الثانية (طريقة التحرير).</p>
<p>منذ Go 1.21، توجد طريقة أفضل لإنجاز هذه المهمة. فقد قدّم Go 1.21 دالة مدمجة جديدة، <code>clear</code>، يمكن استخدامها لتفريغ جميع مدخلات خريطة، بما فيها المدخلات ذات المفاتيح NaN.</p>
<p>ملاحظة: حالياً (سلسلة أدوات Go 1.24)، يستغرق استخدام الدالة المدمجة <code>clear</code> لتفريغ خريطة فيها مدخل واحد على الأقل وقتاً يتناسب مع حجم المصفوفة الداعمة للخريطة.</p>
<h2 id="amapkey-أكثر-كفاءة-من-amapkey-amapkey-1"><code>aMap[key]++</code> أكثر كفاءة من <code>aMap[key] = aMap[key] + 1</code></h2>
<p>في الجملة <code>aMap[key] = aMap[key] + 1</code>، تُحسب تجزئة <code>key</code> مرتين، لكن في الجملة <code>aMap[key]++</code>، تُحسب تجزئته مرة واحدة فقط.</p>
<p>وبالمثل، <code>aMap[key] += value</code> أكثر كفاءة من <code>aMap[key] = aMap[key] + value</code>.</p>
<p>ويمكن إثبات ذلك بشيفرة قياس الأداء التالية:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> maps

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_increment</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		m[<span class="hljs-number">99</span>]++
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_plusone</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		m[<span class="hljs-number">99</span>] += <span class="hljs-number">1</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_addition</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		m[<span class="hljs-number">99</span>] = m[<span class="hljs-number">99</span>] + <span class="hljs-number">1</span>
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_increment-4  11.31 ns/op
Benchmark_plusone-4    11.21 ns/op
Benchmark_addition-4   16.10 ns/op
</code></pre>
<h2 id="المؤشرات-في-الخرائط">المؤشرات في الخرائط</h2>
<p>إذا لم يحتوي نوع مفتاح خريطة ونوع عناصرها على مؤشرات، فلن يفحص جامع النفايات مدخلات الخريطة في مرحلة المسح من دورة GC. وقد يوفّر هذا وقتاً كثيراً.</p>
<p>وتنطبق هذه النصيحة أيضاً على أنواع الحاويات الأخرى في Go، مثل الشرائح والمصفوفات والقنوات.</p>
<h2 id="استخدام-مصفوفات-byte-بدلا-من-النصوص-القصيرة-كمفاتيح">استخدام مصفوفات byte بدلاً من النصوص القصيرة كمفاتيح</h2>
<p>يحتوي كل نص داخلياً على مؤشر يشير إلى البايتات الكامنة لذلك النص. لذا إذا كان نوع مفتاح خريطة أو نوع عناصرها نوع نص، فيجب فحص جميع مدخلات الخريطة في دورات GC.</p>
<p>إذا استطعنا ضمان أن لقيم النصوص المستخدمة في مدخلات خريطة طولاً أقصى، وأن هذا الطول الأقصى صغير، فيمكننا استخدام نوع المصفوفة <code>[N]byte</code> بدلاً من أنواع النصوص (حيث <code>N</code> هو الطول الأقصى للنص). وسيوفّر فعل ذلك وقتاً كثيراً من مسح جمع النفايات إذا كان عدد مدخلات الخريطة كبيراً جداً.</p>
<p>مثلاً، في الشيفرة التالية، لا تحتوي مدخلات <code>mapB</code> على مؤشرات، لكن مفاتيح <code>mapA</code> (النصية) تحتوي على مؤشرات. لذا سيتخطى جامع النفايات <code>mapB</code> في مرحلة المسح من دورة GC.</p>
<pre><code class="language-go">	<span class="hljs-keyword">var</span> mapA = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>, <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">16</span>)
	<span class="hljs-keyword">var</span> mapB = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[[<span class="hljs-number">32</span>]<span class="hljs-type">byte</span>]<span class="hljs-type">int</span>, <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">16</span>)
</code></pre>
<p>ولاحظ أن المصرِّف القياسي الرسمي يُجري تحسينات خاصة على تجزئة مفاتيح الخرائط التي أحجامها 4 أو 8 بايت. لذا، من وجهة نظر توفير CPU، من الأفضل استخدام <code>map[[8]byte]V</code> بدلاً من <code>map[[5]byte]V</code>، ومن الأفضل استخدام <code>map[int32]V</code> بدلاً من <code>map[int16]V</code>.</p>
<h2 id="تقليل-تكرار-تعديل-عناصر-الخريطة">تقليل تكرار تعديل عناصر الخريطة</h2>
<p>ذُكر في فصل «النصوص وشرائح البايت» السابق أن <a href="/category/optimizations#bytes-2-string-as-map-retrieval-key">تحويل شريحة byte إلى نص يظهر كمفتاح فهرس في تعبير استرجاع عنصر خريطة لا يُجري تخصيصاً</a>، لكن مثل هذه التحويلات في تعبيرات فهرس عنصر خريطة قيمة وجهة تُجري تخصيصات.</p>
<p>لذا يمكننا أحياناً تقليل تكرار استخدام مثل هذه التحويلات في تعبيرات فهرس عنصر خريطة قيمة وجهة لتحسين أداء البرنامج.</p>
<p>في المثال التالي، الطريقة B (طريقة العناصر المؤشرة) أعلى أداءً من الطريقة A. والسبب أن الطريقة B نادراً ما تعدّل قيم العناصر. فالعناصر في الطريقة B مؤشرات، وبمجرد إنشائها لا تتغير أبداً.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> maps

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">var</span> wordCounterA = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)
<span class="hljs-keyword">var</span> wordCounterB = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]*<span class="hljs-type">int</span>)
<span class="hljs-keyword">var</span> key = <span class="hljs-built_in">make</span>([]<span class="hljs-type">byte</span>, <span class="hljs-number">64</span>)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IncA</span><span class="hljs-params">(w []<span class="hljs-type">byte</span>)</span></span> {
	wordCounterA[<span class="hljs-type">string</span>(w)]++
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IncB</span><span class="hljs-params">(w []<span class="hljs-type">byte</span>)</span></span> {
	p := wordCounterB[<span class="hljs-type">string</span>(w)]
	<span class="hljs-keyword">if</span> p == <span class="hljs-literal">nil</span> {
		p = <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)
		wordCounterB[<span class="hljs-type">string</span>(w)] = p
	}
	*p++
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_A</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> key {
			IncA(key[:i])
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_B</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> key {
			IncB(key[:i])
		}
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_A-4  11600 ns/op  2336 B/op  62 allocs/op
Benchmark_B-4   1543 ns/op     0 B/op   0 allocs/op
</code></pre>
<p>رغم أن الطريقة B (طريقة العناصر المؤشرة) تستهلك CPU أقل، فإنها تنشئ مؤشرات كثيرة، ما يزيد عبء مسح المؤشرات في دورة GC. لكن الطريقة B أكثر كفاءة عموماً.</p>
<p>ويمكننا استخدام جدول عدّادات إضافي (شريحة) وجعل الخريطة تسجّل فهارس إلى الجدول، لتجنّب إجراء تخصيصات كثيرة وإنشاء مؤشرات كثيرة، كما توضّح الشيفرة التالية:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> wordIndexes = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)
<span class="hljs-keyword">var</span> wordCounters []<span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IncC</span><span class="hljs-params">(w []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">if</span> i, ok := wordIndexes[<span class="hljs-type">string</span>(w)]; ok {
		wordCounters[i]++
	} <span class="hljs-keyword">else</span> {
		wordIndexes[<span class="hljs-type">string</span>(w)] = <span class="hljs-built_in">len</span>(wordCounters)
		wordCounters = <span class="hljs-built_in">append</span>(wordCounters, <span class="hljs-number">1</span>)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_C</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> key {
			IncC(key[:i])
		}
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_A-4  11600 ns/op  2336 B/op  62 allocs/op
Benchmark_B-4   1543 ns/op     0 B/op   0 allocs/op
Benchmark_C-4   1609 ns/op     0 B/op   0 allocs/op
</code></pre>
<p>من منظور قصير المدى، تكاد الطريقة C تضاهي الطريقة B في الأداء، لكنها، لأنها تستخدم مؤشرات أقل بكثير، أكثر كفاءة فعلاً من الطريقة B من منظور طويل المدى.</p>
<p>لاحظ أن نتائج قياس الأداء أعلاه تُظهر أن الطريقتين الأخيرتين تُجريان صفر تخصيصات. وهذا غير صحيح في الواقع. فالأمر مجرد أن كل تشغيل من تشغيلي قياس الأداء الأخيرين يُجري أقل من تخصيص واحد في المتوسط، وقد قُطعت النتيجة إلى صفر. وهذا <a href="https://github.com/golang/go/issues/24631">تصميم متعمَّد</a> لتقارير قياس الأداء في الحزم القياسية.</p>
<h2 id="حاول-تنمية-الخريطة-في-خطوة-واحدة">حاول تنمية الخريطة في خطوة واحدة</h2>
<p>إذا استطعنا التنبؤ بالعدد الأقصى للمدخلات التي ستُضاف إلى خريطة وقت كتابة الشيفرة، فينبغي إنشاء الخريطة بالدالة <code>make</code> وتمرير العدد الأقصى كمعطى <code>size</code> لنداء <code>make</code>، لتجنّب تنمية الخريطة على عدة خطوات لاحقاً.</p>
<h2 id="استخدام-جداول-الفهارس-بدلا-من-الخرائط-التي-لا-تملك-أنواع-مفاتيحها-إلا-مجموعة-صغيرة-من-القيم-الممكنة">استخدام جداول الفهارس بدلاً من الخرائط التي لا تملك أنواع مفاتيحها إلا مجموعة صغيرة من القيم الممكنة</h2>
<p>يحب بعض المبرمجين استخدام خريطة بمفتاح منطقي لتقليل استخدام كتل شيفرة <code>if-else</code> المطوَّلة. مثلاً، الشيفرة التالية</p>
<pre><code class="language-go">	<span class="hljs-comment">// داخل دالة ...</span>
	<span class="hljs-keyword">var</span> condition <span class="hljs-type">bool</span>
	condition = evaluateCondition()
	...
	<span class="hljs-keyword">if</span> condition {
		counter++
	} <span class="hljs-keyword">else</span> {
		counter--
	}
	...
	<span class="hljs-keyword">if</span> condition {
		f()
	} <span class="hljs-keyword">else</span> {
		g()
	}
	...
</code></pre>
<p>يمكن استبدالها بـ</p>
<pre><code class="language-go"><span class="hljs-comment">// خرائط على مستوى الحزمة.</span>
<span class="hljs-keyword">var</span> boolToInt = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-type">int</span>{<span class="hljs-literal">true</span>: <span class="hljs-number">1</span>, <span class="hljs-literal">false</span>: <span class="hljs-number">0</span>}
<span class="hljs-keyword">var</span> boolToFunc = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{<span class="hljs-literal">true</span>: f, <span class="hljs-literal">false</span>: g}

	<span class="hljs-comment">// داخل دالة ...</span>
	<span class="hljs-keyword">var</span> condition <span class="hljs-type">bool</span>
	condition = evaluateCondition()
	...
	counter += boolToInt[condition]
	...
	boolToFunc[condition]()
	...
</code></pre>
<p>إذا كانت هناك كتل <code>if-else</code> متطابقة كثيرة مستخدمة في الشيفرة، فإن استخدام خرائط بمفاتيح منطقية سيقلّل كثيراً من الشيفرة المتكررة ويجعل الشيفرة تبدو أنظف بكثير. وهذا جيد عموماً في معظم حالات الاستخدام. ومع ذلك، اعتباراً من سلسلة أدوات Go v1.24.n، <a href="https://github.com/golang/go/issues/44578">طريقة الخرائط ليست عالية الكفاءة من وجهة نظر أداء تنفيذ الشيفرة</a>. وتُظهر قياسات الأداء التالية فروق الأداء.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> maps

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-comment">//go:noiline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {}

<span class="hljs-comment">//go:noiline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">()</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">IfElse</span><span class="hljs-params">(x <span class="hljs-type">bool</span>)</span></span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> x {
		<span class="hljs-keyword">return</span> f
	} <span class="hljs-keyword">else</span> {
		<span class="hljs-keyword">return</span> g
	}
}

<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {<span class="hljs-literal">true</span>: f, <span class="hljs-literal">false</span>: g}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MapSwitch</span><span class="hljs-params">(x <span class="hljs-type">bool</span>)</span></span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">return</span> m[x]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_IfElse</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		IfElse(<span class="hljs-literal">true</span>)()
		IfElse(<span class="hljs-literal">false</span>)()
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_MapSwitch</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		MapSwitch(<span class="hljs-literal">true</span>)()
		MapSwitch(<span class="hljs-literal">false</span>)()
	}
}
</code></pre>
<p>نتائج قياس الأداء:</p>
<pre><code>Benchmark_IfElse-4      4.155 ns/op
Benchmark_MapSwitch-4  47.46 ns/op
</code></pre>
<p>من نتائج قياس الأداء، يمكننا أن نستنتج أن طريقة كتل <code>if-else</code> أعلى أداءً بكثير من طريقة تبديل الخريطة.</p>
<p>في حالات الاستخدام التي تتطلب أداءً عالياً للشيفرة، يمكننا محاكاة خريطة بمفتاح منطقي باستخدام جدول فهارس لتقليل شيفرة <code>if-else</code> المتكررة، مع الحفاظ على بساطة طريقة تبديل الخريطة، بمساعدة دالة تحوّل المنطقي إلى عدد صحيح. وتُظهر قياسات الأداء التالية كيفية استخدام طريقة جدول الفهارس.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">b2i</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">if</span> b {
		r = <span class="hljs-number">1</span>
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-keyword">var</span> boolMap = [<span class="hljs-number">2</span>]<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{g, f}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_BoolMap</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		boolMap[b2i(<span class="hljs-literal">true</span>)]()
		boolMap[b2i(<span class="hljs-literal">false</span>)]()
	}
}
</code></pre>
<p>من الشيفرة أعلاه، يمكننا أن نجد أن استخدامات طريقة جدول الفهارس تكاد تكون بنظافة طريقة تبديل الخريطة، وإن كانت تحتاج إلى دالة <code>b2i</code> صغيرة إضافية. ومن نتائج قياس الأداء التالية، نعلم أن طريقة جدول الفهارس تضاهي طريقة كتل <code>if-else</code> في الأداء.</p>
<pre><code>Benchmark_IfElse-4      4.155 ns/op
Benchmark_MapSwitch-4  47.46 ns/op
Benchmark_BoolMap-4     4.135 ns/op
</code></pre>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
