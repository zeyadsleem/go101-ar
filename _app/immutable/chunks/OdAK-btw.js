const s="concurrent-atomic-operation",n="fundamentals",a="العمليات الذرية الموفَّرة في الحزمة القياسية sync/atomic",p=[{depth:2,id:"نظرة-عامة-على-العمليات-الذرية-الموفرة-قبل-go-119",text:"نظرة عامة على العمليات الذرية الموفَّرة قبل Go 1.19-"},{depth:2,id:"نظرة-عامة-على-العمليات-الذرية-الجديدة-الموفرة-منذ-go-119",text:"نظرة عامة على العمليات الذرية الجديدة الموفَّرة منذ Go 1.19"},{depth:2,id:"العمليات-الذرية-على-الأعداد-الصحيحة",text:"العمليات الذرية على الأعداد الصحيحة"},{depth:2,id:"العمليات-الذرية-على-المؤشرات",text:"العمليات الذرية على المؤشرات"},{depth:2,id:"العمليات-الذرية-على-قيم-من-أي-نوع",text:"العمليات الذرية على قيم من أي نوع"},{depth:2,id:"ضمان-ترتيب-الذاكرة-الذي-توفره-العمليات-الذرية-في-go",text:"ضمان ترتيب الذاكرة الذي توفره العمليات الذرية في Go"}],l=`<p>العمليات الذرية (atomic operations) أكثر بدائيةً من تقنيات التزامن الأخرى. فهي بلا أقفال، وتُنفَّذ عادةً مباشرةً على مستوى العتاد. بل إنها تُستخدم غالباً في تنفيذ تقنيات التزامن الأخرى.</p>
<p>لاحظ أن كثيراً من الأمثلة أدناه ليست برامج متزامنة. إنها لأغراض العرض والشرح فقط، لبيان كيفية استخدام الدوال الذرية الموفَّرة في الحزمة القياسية <code>sync/atomic</code>.</p>
<h2 id="نظرة-عامة-على-العمليات-الذرية-الموفرة-قبل-go-119">نظرة عامة على العمليات الذرية الموفَّرة قبل Go 1.19-</h2>
<p>توفّر الحزمة القياسية <code>sync/atomic</code> الدوال الذرية الخمس التالية لنوع صحيح <code>T</code>، حيث يجب أن يكون <code>T</code> أحد الأنواع <code>int32</code> و<code>int64</code> و<code>uint32</code> و<code>uint64</code> و<code>uintptr</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">AddT</span><span class="hljs-params">(addr *T, delta T)</span></span>(<span class="hljs-built_in">new</span> T)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">LoadT</span><span class="hljs-params">(addr *T)</span></span> (val T)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">StoreT</span><span class="hljs-params">(addr *T, val T)</span></span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SwapT</span><span class="hljs-params">(addr *T, <span class="hljs-built_in">new</span> T)</span></span> (old T)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CompareAndSwapT</span><span class="hljs-params">(addr *T, old, <span class="hljs-built_in">new</span> T)</span></span> (swapped <span class="hljs-type">bool</span>)
</code></pre>
<p>على سبيل المثال، تُوفَّر الدوال الخمس التالية للنوع <code>int32</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">AddInt32</span><span class="hljs-params">(addr *<span class="hljs-type">int32</span>, delta <span class="hljs-type">int32</span>)</span></span>(<span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">LoadInt32</span><span class="hljs-params">(addr *<span class="hljs-type">int32</span>)</span></span> (val <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">StoreInt32</span><span class="hljs-params">(addr *<span class="hljs-type">int32</span>, val <span class="hljs-type">int32</span>)</span></span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SwapInt32</span><span class="hljs-params">(addr *<span class="hljs-type">int32</span>, <span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>)</span></span> (old <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CompareAndSwapInt32</span><span class="hljs-params">(addr *<span class="hljs-type">int32</span>,
				old, <span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>)</span></span> (swapped <span class="hljs-type">bool</span>)
</code></pre>
<p>تُوفَّر الدوال الذرية الأربع التالية لأنواع المؤشرات (الآمنة). وعندما أُدخلت هذه الدوال إلى المكتبة القياسية، لم تكن Go تدعم الأجناس العامة المخصّصة، لذا نُفِّذت هذه الدوال عبر نوع المؤشر غير الآمن <code>unsafe.Pointer</code> (نظير <code>void*</code> في C).</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">LoadPointer</span><span class="hljs-params">(addr *unsafe.Pointer)</span></span> (val unsafe.Pointer)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">StorePointer</span><span class="hljs-params">(addr *unsafe.Pointer, val unsafe.Pointer)</span></span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">SwapPointer</span><span class="hljs-params">(addr *unsafe.Pointer, <span class="hljs-built_in">new</span> unsafe.Pointer,
				)</span></span> (old unsafe.Pointer)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CompareAndSwapPointer</span><span class="hljs-params">(addr *unsafe.Pointer,
				old, <span class="hljs-built_in">new</span> unsafe.Pointer)</span></span> (swapped <span class="hljs-type">bool</span>)
</code></pre>
<p>لا توجد دالة <code>AddPointer</code> للمؤشرات، لأن مؤشرات Go (الآمنة) لا تدعم العمليات الحسابية.</p>
<p>توفّر الحزمة القياسية <code>sync/atomic</code> أيضاً نوعاً هو <code>Value</code>، ولنوع المؤشر المقابل له <code>*Value</code> أربع طرق (مدرجة أدناه، وقد أُدخلت الأخيرتان في Go 1.17). يمكننا استخدام هذه الطرق لإجراء عمليات ذرية على قيم من أي نوع.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Value)</span></span> Load() (x <span class="hljs-keyword">interface</span>{})
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Value)</span></span> Store(x <span class="hljs-keyword">interface</span>{})
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Value)</span></span> Swap(<span class="hljs-built_in">new</span> <span class="hljs-keyword">interface</span>{}) (old <span class="hljs-keyword">interface</span>{})
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Value)</span></span> CompareAndSwap(old, <span class="hljs-built_in">new</span> <span class="hljs-keyword">interface</span>{}) (swapped <span class="hljs-type">bool</span>)
</code></pre>
<h2 id="نظرة-عامة-على-العمليات-الذرية-الجديدة-الموفرة-منذ-go-119">نظرة عامة على العمليات الذرية الجديدة الموفَّرة منذ Go 1.19</h2>
<p>أدخلت Go 1.19 عدة أنواع، يملك كل منها مجموعة من طرق العمليات الذرية، لتحقيق الآثار نفسها التي تحققها الدوال على مستوى الحزمة المذكورة في القسم السابق.</p>
<p>من بين هذه الأنواع، خُصِّصت <code>Int32</code> و<code>Int64</code> و<code>Uint32</code> و<code>Uint64</code> و<code>Uintptr</code> للعمليات الذرية على الأعداد الصحيحة. وطرق النوع <code>atomic.Int32</code> مدرجة أدناه. أما طرق الأنواع الأربعة الأخرى فتأتي على النحو المشابه.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Int32)</span></span> Add(delta <span class="hljs-type">int32</span>) (<span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Int32)</span></span> Load() <span class="hljs-type">int32</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Int32)</span></span> Store(val <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Int32)</span></span> Swap(<span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>) (old <span class="hljs-type">int32</span>)
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Int32)</span></span> CompareAndSwap(old, <span class="hljs-built_in">new</span> <span class="hljs-type">int32</span>) (swapped <span class="hljs-type">bool</span>)
</code></pre>
<p>منذ Go 1.18، أصبحت Go تدعم الأجناس العامة المخصّصة. وقد بدأت بعض الحزم القياسية تتبنى الأجناس العامة المخصّصة منذ Go 1.19. وحزمة <code>sync/atomic</code> إحدى هذه الحزم. والنوع <code>Pointer[T any]</code> الذي أدخلته Go 1.19 في هذه الحزمة هو نوع عام. وطرقه مدرجة أدناه.</p>
<pre><code class="language-go">
(*Pointer[T]) Load() *T
(*Pointer[T]) Store(val *T)
(*Pointer[T]) Swap(<span class="hljs-built_in">new</span> *T) (old *T)
(*Pointer[T]) CompareAndSwap(old, <span class="hljs-built_in">new</span> *T) (swapped <span class="hljs-type">bool</span>)
</code></pre>
<p>أدخلت Go 1.19 أيضاً نوع <code>Bool</code> لإجراء عمليات ذرية منطقية.</p>
<h2 id="العمليات-الذرية-على-الأعداد-الصحيحة">العمليات الذرية على الأعداد الصحيحة</h2>
<p>يعرض ما تبقى من هذا المقال بعض الأمثلة على كيفية استخدام العمليات الذرية الموفَّرة في Go.</p>
<p>يعرض المثال التالي كيفية إجراء العملية الذرية <code>Add</code> على قيمة من النوع <code>int32</code> باستخدام الدالة <code>AddInt32</code>. في هذا المثال، تُنشئ goroutine الرئيسية 1000 goroutine متزامنة جديدة. وتزيد كل goroutine جديدة منشأة العدد الصحيح <code>n</code> بمقدار واحد. وتضمن العمليات الذرية عدم وجود تسابقات على البيانات بين هذه الـ goroutines. وفي النهاية، يُضمن طباعة <code>1000</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n <span class="hljs-type">int32</span>
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">1000</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			atomic.AddInt32(&amp;n, <span class="hljs-number">1</span>)
			wg.Done()
		}()
	}
	wg.Wait()

	fmt.Println(atomic.LoadInt32(&amp;n)) <span class="hljs-comment">// 1000</span>
}
</code></pre>
<p>إذا استُبدلت الجملة <code>atomic.AddInt32(&amp;n, 1)</code> بـ <code>n++</code>، فقد لا يكون الخرج <code>1000</code>.</p>
<p>تعيد الشيفرة التالية تنفيذ البرنامج أعلاه باستخدام النوع <code>atomic.Int32</code> وطرقه (منذ Go 1.19). وتبدو هذه الشيفرة أكثر ترتيباً بقليل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n atomic.Int32
	<span class="hljs-keyword">var</span> wg sync.WaitGroup
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-number">1000</span>; i++ {
		wg.Add(<span class="hljs-number">1</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			n.Add(<span class="hljs-number">1</span>)
			wg.Done()
		}()
	}
	wg.Wait()

	fmt.Println(n.Load()) <span class="hljs-comment">// 1000</span>
}
</code></pre>
<p>غالباً ما تُستخدم الدوال/الطرق الذرية <code>StoreT</code> و<code>LoadT</code> لتنفيذ طرق الضبط (setter) والجلب (getter) للنوع (أو لنوع المؤشر المقابل له) إذا احتُاج إلى استخدام قيم هذا النوع بشكل متزامن. مثلاً، نسخة الدوال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Page <span class="hljs-keyword">struct</span> {
	views <span class="hljs-type">uint32</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(page *Page)</span></span> SetViews(n <span class="hljs-type">uint32</span>) {
	atomic.StoreUint32(&amp;page.views, n)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(page *Page)</span></span> Views() <span class="hljs-type">uint32</span> {
	<span class="hljs-keyword">return</span> atomic.LoadUint32(&amp;page.views)
}
</code></pre>
<p>ونسخة النوع+الطرق (منذ Go 1.19):</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Page <span class="hljs-keyword">struct</span> {
	views atomic.Uint32
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(page *Page)</span></span> SetViews(n <span class="hljs-type">uint32</span>) {
	page.views.Store(n)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(page *Page)</span></span> Views() <span class="hljs-type">uint32</span> {
	<span class="hljs-keyword">return</span> page.views.Load()
}
</code></pre>
<p>بالنسبة إلى نوع صحيح مُوقَّع <code>T</code> (<code>int32</code> أو <code>int64</code>)، يمكن أن يكون المعطى الثاني للنداء إلى الدالة <code>AddT</code> قيمة سالبة، لإجراء عملية إنقاص ذرية. لكن كيف نُجري عمليات إنقاص ذرية لقيم نوع غير مُوقَّع <code>T</code>، مثل <code>uint32</code> و<code>uint64</code> و<code>uintptr</code>؟ هناك حالتان للمعطيات الثانية غير المُوقَّعة.</p>
<ol>
<li>بالنسبة إلى متغير غير مُوقَّع <code>v</code> من النوع <code>T</code>، يُعد <code>-v</code> قانونياً في Go. لذا يمكننا ببساطة تمرير <code>-v</code> كمعطى ثانٍ لنداء <code>AddT</code>.</li>
<li>بالنسبة إلى عدد صحيح ثابت موجب <code>c</code>، يُعد استخدام <code>-c</code> غير قانوني كمعطى ثانٍ لنداء <code>AddT</code> (حيث يشير <code>T</code> إلى نوع صحيح غير مُوقَّع). ويمكننا استخدام <code>^T(c-1)</code> كمعطى ثانٍ بدلاً من ذلك.</li>
</ol>
<p>تعمل حيلة <code>^T(v-1)</code> هذه أيضاً مع متغير غير مُوقَّع <code>v</code>، لكن <code>^T(v-1)</code> أقل كفاءة من <code>T(-v)</code>.</p>
<p>في الحيلة <code>^T(c-1)</code>، إذا كانت <code>c</code> قيمة ذات نوع وكان نوعها هو <code>T</code> تحديداً، فيمكن اختصار الصيغة إلى <code>^(c-1)</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> (
		n <span class="hljs-type">uint64</span> = <span class="hljs-number">97</span>
		m <span class="hljs-type">uint64</span> = <span class="hljs-number">1</span>
		k <span class="hljs-type">int</span>    = <span class="hljs-number">2</span>
	)
	<span class="hljs-keyword">const</span> (
		a        = <span class="hljs-number">3</span>
		b <span class="hljs-type">uint64</span> = <span class="hljs-number">4</span>
		c <span class="hljs-type">uint32</span> = <span class="hljs-number">5</span>
		d <span class="hljs-type">int</span>    = <span class="hljs-number">6</span>
	)

	show := fmt.Println
	atomic.AddUint64(&amp;n, -m)
	show(n) <span class="hljs-comment">// 96 (97 - 1)</span>
	atomic.AddUint64(&amp;n, -<span class="hljs-type">uint64</span>(k))
	show(n) <span class="hljs-comment">// 94 (96 - 2)</span>
	atomic.AddUint64(&amp;n, ^<span class="hljs-type">uint64</span>(a - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 91 (94 - 3)</span>
	atomic.AddUint64(&amp;n, ^(b - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 87 (91 - 4)</span>
	atomic.AddUint64(&amp;n, ^<span class="hljs-type">uint64</span>(c - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 82 (87 - 5)</span>
	atomic.AddUint64(&amp;n, ^<span class="hljs-type">uint64</span>(d - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 76 (82 - 6)</span>
	x := b; atomic.AddUint64(&amp;n, -x)
	show(n) <span class="hljs-comment">// 72 (76 - 4)</span>
	atomic.AddUint64(&amp;n, ^(m - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 71 (72 - 1)</span>
	atomic.AddUint64(&amp;n, ^<span class="hljs-type">uint64</span>(k - <span class="hljs-number">1</span>))
	show(n) <span class="hljs-comment">// 69 (71 - 2)</span>
}
</code></pre>
<p>يشبه نداء الدالة <code>SwapT</code> نداء الدالة <code>StoreT</code>، لكنه يعيد القيمة القديمة.</p>
<p>لا يطبّق نداء الدالة <code>CompareAndSwapT</code> عملية التخزين إلا عندما تطابق القيمة الحالية القيمة القديمة الممرَّرة. وتشير نتيجة الإرجاع المنطقية (<code>bool</code>) لنداء الدالة <code>CompareAndSwapT</code> إلى ما إذا كانت عملية التخزين قد طُبِّقت أم لا.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n <span class="hljs-type">int64</span> = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> old = atomic.SwapInt64(&amp;n, <span class="hljs-number">789</span>)
	fmt.Println(n, old) <span class="hljs-comment">// 789 123</span>
	swapped := atomic.CompareAndSwapInt64(&amp;n, <span class="hljs-number">123</span>, <span class="hljs-number">456</span>)
	fmt.Println(swapped) <span class="hljs-comment">// false</span>
	fmt.Println(n)       <span class="hljs-comment">// 789</span>
	swapped = atomic.CompareAndSwapInt64(&amp;n, <span class="hljs-number">789</span>, <span class="hljs-number">456</span>)
	fmt.Println(swapped) <span class="hljs-comment">// true</span>
	fmt.Println(n)       <span class="hljs-comment">// 456</span>
}
</code></pre>
<p>فيما يلي نسخة النوع+الطرق المقابلة (منذ Go 1.19):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n atomic.Int64
	n.Store(<span class="hljs-number">123</span>)
	<span class="hljs-keyword">var</span> old = n.Swap(<span class="hljs-number">789</span>)
	fmt.Println(n.Load(), old) <span class="hljs-comment">// 789 123</span>
	swapped := n.CompareAndSwap(<span class="hljs-number">123</span>, <span class="hljs-number">456</span>)
	fmt.Println(swapped)  <span class="hljs-comment">// false</span>
	fmt.Println(n.Load()) <span class="hljs-comment">// 789</span>
	swapped = n.CompareAndSwap(<span class="hljs-number">789</span>, <span class="hljs-number">456</span>)
	fmt.Println(swapped)  <span class="hljs-comment">// true</span>
	fmt.Println(n.Load()) <span class="hljs-comment">// 456</span>
}
</code></pre>
<p>لاحظ أنه حتى الآن (Go 1.25)، تتطلب العمليات الذرية على الكلمات ذات 64 بت، أي قيم <code>int64</code> و<code>uint64</code>، أن تكون الكلمات ذات 64 بت محاذاة على 8 بايت في الذاكرة. وبالنسبة إلى عمليات الطرق الذرية التي أدخلتها Go 1.19، فإن هذا الشرط متحقق دائماً، سواء على المعماريات 32 بت أو 64 بت، لكن هذا ليس صحيحاً بالنسبة إلى عمليات الدوال الذرية على المعماريات 32 بت. يُرجى قراءة <a href="/article/fundamentals/memory-layout">تخطيط الذاكرة</a> للتفاصيل.</p>
<h2 id="العمليات-الذرية-على-المؤشرات">العمليات الذرية على المؤشرات</h2>
<p>ذُكر أعلاه أن الحزمة القياسية <code>sync/atomic</code> توفّر أربع دوال لإجراء عمليات ذرية على المؤشرات، بمساعدة المؤشرات غير الآمنة.</p>
<p>من مقالة <a href="/article/fundamentals/unsafe">المؤشرات غير الآمنة نوعياً</a>، نتعلم أنه في Go يمكن تحويل قيم أي نوع مؤشر صراحةً إلى <code>unsafe.Pointer</code> والعكس بالعكس. لذا يمكن أيضاً تحويل قيم النوع <code>*unsafe.Pointer</code> صراحةً إلى <code>unsafe.Pointer</code> والعكس بالعكس.</p>
<p>المثال التالي ليس برنامجاً متزامناً. إنه يوضح فقط كيفية إجراء عمليات ذرية على المؤشرات. في هذا المثال، يمكن أن يكون <code>T</code> أي نوع.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
	<span class="hljs-string">&quot;unsafe&quot;</span>
)

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {x <span class="hljs-type">int</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> pT *T
	<span class="hljs-keyword">var</span> unsafePPT = (*unsafe.Pointer)(unsafe.Pointer(&amp;pT))
	<span class="hljs-keyword">var</span> ta, tb = T{<span class="hljs-number">1</span>}, T{<span class="hljs-number">2</span>}
	<span class="hljs-comment">// تخزين</span>
	atomic.StorePointer(
		unsafePPT, unsafe.Pointer(&amp;ta))
	fmt.Println(pT) <span class="hljs-comment">// &amp;{1}</span>
	<span class="hljs-comment">// تحميل</span>
	pa1 := (*T)(atomic.LoadPointer(unsafePPT))
	fmt.Println(pa1 == &amp;ta) <span class="hljs-comment">// true</span>
	<span class="hljs-comment">// مبادلة</span>
	pa2 := atomic.SwapPointer(
		unsafePPT, unsafe.Pointer(&amp;tb))
	fmt.Println((*T)(pa2) == &amp;ta) <span class="hljs-comment">// true</span>
	fmt.Println(pT) <span class="hljs-comment">// &amp;{2}</span>
	<span class="hljs-comment">// مقارنة ومبادلة</span>
	b := atomic.CompareAndSwapPointer(
		unsafePPT, pa2, unsafe.Pointer(&amp;tb))
	fmt.Println(b) <span class="hljs-comment">// false</span>
	b = atomic.CompareAndSwapPointer(
		unsafePPT, unsafe.Pointer(&amp;tb), pa2)
	fmt.Println(b) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>أجل، استخدام دوال المؤشرات الذرية مطوَّل جداً. بل إن هذه الاستخدامات ليست مطوَّلة فحسب، وإنما غير محمية أيضاً بـ <a href="https://golang.org/doc/go1compat">إرشادات توافق Go 1</a>، لأنها تتطلب استيراد الحزمة القياسية <code>unsafe</code>.</p>
<p>وعلى العكس، ستكون الشيفرة أبسط وأنظف بكثير إذا استخدمنا النوع العام <code>Pointer</code> الذي أدخلته Go 1.19 وطرقه لإجراء عمليات ذرية على المؤشرات، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {x <span class="hljs-type">int</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> pT atomic.Pointer[T]
	<span class="hljs-keyword">var</span> ta, tb = T{<span class="hljs-number">1</span>}, T{<span class="hljs-number">2</span>}
	<span class="hljs-comment">// تخزين</span>
	pT.Store(&amp;ta)
	fmt.Println(pT.Load()) <span class="hljs-comment">// &amp;{1}</span>
	<span class="hljs-comment">// تحميل</span>
	pa1 := pT.Load()
	fmt.Println(pa1 == &amp;ta) <span class="hljs-comment">// true</span>
	<span class="hljs-comment">// مبادلة</span>
	pa2 := pT.Swap(&amp;tb)
	fmt.Println(pa2 == &amp;ta) <span class="hljs-comment">// true</span>
	fmt.Println(pT.Load())  <span class="hljs-comment">// &amp;{2}</span>
	<span class="hljs-comment">// مقارنة ومبادلة</span>
	b := pT.CompareAndSwap(&amp;ta, &amp;tb)
	fmt.Println(b) <span class="hljs-comment">// false</span>
	b = pT.CompareAndSwap(&amp;tb, &amp;ta)
	fmt.Println(b) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>والأهم من ذلك، أن التنفيذ باستخدام النوع العام <code>Pointer</code> محمي بإرشادات توافق Go 1.</p>
<h2 id="العمليات-الذرية-على-قيم-من-أي-نوع">العمليات الذرية على قيم من أي نوع</h2>
<p>يمكن استخدام النوع <code>Value</code> الموفَّر في الحزمة القياسية <code>sync/atomic</code> لتحميل وتخزين قيم من أي نوع بشكل ذري.</p>
<p>للنوع <code>*Value</code> عدة طرق: <code>Load</code> و<code>Store</code> و<code>Swap</code> و<code>CompareAndSwap</code> (والأخيرتان أُدخلتا في Go 1.17). أنواع الوسائط الداخلة لهذه الطرق كلها <code>interface{}</code>. لذا يمكن تمرير أي قيمة إلى النداءات على هذه الطرق. لكن بالنسبة إلى قيمة <code>Value</code> قابلة للعنونة <code>v</code>، بمجرد أن يُستدعى <code>v.Store()</code> (اختصار لـ <code>(&amp;v).Store()</code>) مرة واحدة، فيجب أن تأخذ نداءات الطرق اللاحقة على القيمة <code>v</code> قيماً بنفس <a href="/article/fundamentals/type-system-overview#concrete-type">النوع الملموس</a> الذي كان لمعطى أول نداء <code>v.Store()</code>، وإلا فسيحدث panic. كما أن معطى واجهة <code>nil</code> سيجعل نداء <code>v.Store()</code> يُحدث panic.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {a, b, c <span class="hljs-type">int</span>}
	<span class="hljs-keyword">var</span> ta = T{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	<span class="hljs-keyword">var</span> v atomic.Value
	v.Store(ta)
	<span class="hljs-keyword">var</span> tb = v.Load().(T)
	fmt.Println(tb)       <span class="hljs-comment">// {1 2 3}</span>
	fmt.Println(ta == tb) <span class="hljs-comment">// true</span>

	v.Store(<span class="hljs-string">&quot;hello&quot;</span>) <span class="hljs-comment">// سيؤدي إلى panic</span>
}
</code></pre>
<p>مثال آخر (لـ Go 1.17+):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {a, b, c <span class="hljs-type">int</span>}
	<span class="hljs-keyword">var</span> x = T{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	<span class="hljs-keyword">var</span> y = T{<span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>}
	<span class="hljs-keyword">var</span> z = T{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	<span class="hljs-keyword">var</span> v atomic.Value
	v.Store(x)
	fmt.Println(v) <span class="hljs-comment">// {{1 2 3}}</span>
	old := v.Swap(y)
	fmt.Println(v)       <span class="hljs-comment">// {{4 5 6}}</span>
	fmt.Println(old.(T)) <span class="hljs-comment">// {1 2 3}</span>
	swapped := v.CompareAndSwap(x, z)
	fmt.Println(swapped, v) <span class="hljs-comment">// false {{4 5 6}}</span>
	swapped = v.CompareAndSwap(y, z)
	fmt.Println(swapped, v) <span class="hljs-comment">// true {{7 8 9}}</span>
}
</code></pre>
<p>في الواقع، يمكننا أيضاً استخدام دوال المؤشرات الذرية المشروحة في القسم السابق لإجراء عمليات ذرية على قيم من أي نوع، مع مستوى إضافي واحد من الإحالة غير المباشرة (indirection). ولكل من الطريقتين مزاياها وعيوبها. وأي الطريقتين ينبغي استخدامها يعتمد على المتطلبات في الممارسة العملية.</p>
<h2 id="ضمان-ترتيب-الذاكرة-الذي-توفره-العمليات-الذرية-في-go">ضمان ترتيب الذاكرة الذي توفره العمليات الذرية في Go</h2>
<p>يُرجى قراءة <a href="/article/fundamentals/memory-model#atomic">نموذج الذاكرة في Go</a> للتفاصيل.</p>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
