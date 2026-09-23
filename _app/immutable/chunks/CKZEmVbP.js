const s="1-pointer",n="optimizations",a="المؤشرات",p=[{depth:2,id:"تجنب-الفحوص-غير-الضرورية-لكون-مؤشر-المصفوفة-nil-داخل-حلقة",text:"تجنّب الفحوص غير الضرورية لكون مؤشر المصفوفة nil داخل حلقة"},{depth:3,id:"الحالة-التي-يكون-فيها-مؤشر-المصفوفة-حقلا-في-بنية",text:"الحالة التي يكون فيها مؤشر المصفوفة حقلاً في بنية"},{depth:2,id:"تجنب-عمليات-إلغاء-الإشارة-غير-الضرورية-إلى-المؤشرات-داخل-حلقة",text:"تجنّب عمليات إلغاء الإشارة غير الضرورية إلى المؤشرات داخل حلقة"}],l=`<h2 id="تجنب-الفحوص-غير-الضرورية-لكون-مؤشر-المصفوفة-nil-داخل-حلقة">تجنّب الفحوص غير الضرورية لكون مؤشر المصفوفة nil داخل حلقة</h2>
<p>توجد بعض العيوب في التطبيق الحالي للمصرِّف القياسي الرسمي لـ Go (v1.24.n). أحدها أن <a href="https://github.com/golang/go/issues/41666">بعض فحوص كون مؤشر المصفوفة nil لا تُنقل خارج الحلقات</a>. إليك مثالاً يُظهر هذا العيب.</p>
<pre><code class="language-go"><span class="hljs-comment">// unnecessary-checks.go</span>
<span class="hljs-keyword">package</span> pointers

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">const</span> N = <span class="hljs-number">1000</span>
<span class="hljs-keyword">var</span> a [N]<span class="hljs-type">int</span>

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g0</span><span class="hljs-params">(a *[N]<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i <span class="hljs-comment">// السطر 12</span>
	}
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g1</span><span class="hljs-params">(a *[N]<span class="hljs-type">int</span>)</span></span> {
	_ = *a <span class="hljs-comment">// السطر 18</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i <span class="hljs-comment">// السطر 20</span>
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_g0</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ { g0(&amp;a) }
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_g1</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ { g1(&amp;a) }
}
</code></pre>
<p>لنُشغّل قياسات الأداء مع خيار المصرِّف <code>-S</code>، فنحصل على المخرجات التالية (حُذفت النصوص غير المهمة):</p>
<pre><code>$ go test -bench=. -gcflags=-S unnecessary-checks.go
...
0x0004 00004 (unnecessary-checks.go:12)	TESTB	AL, (AX)
0x0006 00006 (unnecessary-checks.go:12)	MOVQ	CX, (AX)(CX*8)
...
0x0000 00000 (unnecessary-checks.go:18)	TESTB	AL, (AX)
0x0002 00002 (unnecessary-checks.go:18)	XORL	CX, CX
0x0004 00004 (unnecessary-checks.go:19)	JMP	13
0x0006 00006 (unnecessary-checks.go:20)	MOVQ	CX, (AX)(CX*8)
...
Benchmark_g0-4  494.8 ns/op
Benchmark_g1-4  399.3 ns/op
</code></pre>
<p>من المخرجات، يمكننا أن نجد أن تطبيق <code>g1</code> أعلى أداءً من تطبيق <code>g0</code>، حتى وإن كان تطبيق <code>g1</code> يحتوي سطر شيفرة إضافياً واحداً (السطر 18). لماذا؟ تُجيب تعليمات التجميع (assembly) المُخرَجة عن هذا السؤال.</p>
<p>في تطبيق <code>g0</code>، تُولَّد تعليمة <code>TESTB</code> داخل الحلقة، بينما في تطبيق <code>g1</code> تُولَّد تعليمة <code>TESTB</code> خارج الحلقة. وتُستخدم تعليمة <code>TESTB</code> للتحقق مما إذا كان المعطى <code>a</code> مؤشراً nil أم لا. وفي هذه الحالة المحددة، يكفي الفحص مرة واحدة. وهكذا يتجنّب سطر الشيفرة الإضافي العيب الموجود في تطبيق المصرِّف.</p>
<p>يوجد تطبيق ثالث لا يقل أداءً عن تطبيق <code>g1</code>. يستخدم التطبيق الثالث شريحة مشتقة من معطى مؤشر المصفوفة.</p>
<pre><code class="language-go"><span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g2</span><span class="hljs-params">(x *[N]<span class="hljs-type">int</span>)</span></span> {
	a := x[:]
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i
	}
}
</code></pre>
<p>يرجى ملاحظة أن هذا العيب قد يُصلَح في إصدارات مستقبلية من المصرِّف.</p>
<p>ويرجى أيضاً ملاحظة أنه إذا كانت دوال التطبيقات الثلاث قابلة للتصريف الضمني (inline)، فستتغير نتائج القياس كثيراً. ولهذا السبب تُستخدم هنا توجيهات المصرِّف <code>//go:noinline</code>. (قبل سلسلة أدوات Go الإصدار v1.18، كانت توجيهات المصرِّف <code>//go:noinline</code> غير ضرورية فعلاً هنا. لأن سلسلة أدوات Go قبل الإصدار v1.18 لم تكن تصرّف ضمنياً أي دالة تحتوي على حلقة <code>for-range</code>.)</p>
<h3 id="الحالة-التي-يكون-فيها-مؤشر-المصفوفة-حقلا-في-بنية">الحالة التي يكون فيها مؤشر المصفوفة حقلاً في بنية</h3>
<p>في الحالات التي يكون فيها مؤشر المصفوفة حقلاً في بنية، تكون الأمور أكثر تعقيداً قليلاً. لا يفيد السطر <code>_ = *t.a</code> في الشيفرة التالية في تجنّب عيب المصرِّف. فعلى سبيل المثال، في الشيفرة التالية، يكون فرق الأداء بين الدالة <code>f1</code> والدالة <code>f0</code> صغيراً. (بل إن الدالة <code>f1</code> قد تكون أبطأ، إذا وُلِّدت تعليمة <code>NOP</code> داخل حلقتها.)</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	a *[N]<span class="hljs-type">int</span>
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f0</span><span class="hljs-params">(t *T)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> t.a {
		t.a[i] = i
	}
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">(t *T)</span></span> {
	_ = *t.a
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> t.a {
		t.a[i] = i
	}
}
</code></pre>
<p>لنقل فحوص كون مؤشر المصفوفة nil خارج الحلقة، ينبغي نسخ الحقل <code>t.a</code> إلى متغير محلي، ثم تبنّي الحيلة المقدَّمة أعلاه:</p>
<pre><code class="language-go"><span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3</span><span class="hljs-params">(t *T)</span></span> {
	a := t.a
	_ = *a
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i
	}
}
</code></pre>
<p>أو ببساطة اشتق شريحة من حقل مؤشر المصفوفة:</p>
<pre><code class="language-go"><span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4</span><span class="hljs-params">(t *T)</span></span> {
	a := t.a[:]
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i
	}
}
</code></pre>
<p>نتائج القياس:</p>
<pre><code>Benchmark_f0-4  622.9 ns/op
Benchmark_f1-4  637.4 ns/op
Benchmark_f2-4  511.3 ns/op
Benchmark_f3-4  390.1 ns/op
Benchmark_f4-4  387.6 ns/op
</code></pre>
<p>تؤكد النتائج استنتاجاتنا السابقة.</p>
<p>لاحظ أن الدالة <code>f2</code> المذكورة في نتائج القياس معرَّفة كما يلي</p>
<pre><code class="language-go"><span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">(t *T)</span></span> {
	a := t.a
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> a {
		a[i] = i
	}
}
</code></pre>
<p>تطبيق <code>f2</code> ليس بسرعة تطبيقَي <code>f3</code> و<code>f4</code>، لكنه أسرع من تطبيقَي <code>f0</code> و<code>f1</code>. ومع ذلك، فذلك <a href="/category/optimizations#avoid-accessing-fields-in-loops">حديث آخر</a>.</p>
<p>إذا لم تُعدَّل عناصر حقل مؤشر المصفوفة (اقتُصر على قراءتها) داخل الحلقة، فإن طريقة <code>f1</code> تكون بذات أداء طريقتَي <code>f3</code> و<code>f4</code>.</p>
<p>شخصياً، أرى أننا ينبغي أن نحاول في معظم الحالات استخدام طريقة الشريحة (طريقة <code>f4</code>) للحصول على أفضل أداء، لأن المصرِّف القياسي الرسمي لـ Go يحسّن الشرائح عموماً أفضل من المصفوفات.</p>
<h2 id="تجنب-عمليات-إلغاء-الإشارة-غير-الضرورية-إلى-المؤشرات-داخل-حلقة">تجنّب عمليات إلغاء الإشارة غير الضرورية إلى المؤشرات داخل حلقة</h2>
<p>أحياناً، لا يكون المصرِّف القياسي الرسمي الحالي لـ Go (v1.24.n) <a href="https://github.com/golang/go/issues/49785">ذكياً بما يكفي لتوليد تعليمات التجميع بالطريقة الأكثر تحسيناً</a>. لذلك علينا كتابة الشيفرة بطريقة أخرى للحصول على أفضل أداء. فعلى سبيل المثال، في الشيفرة التالية، يكون أداء الدالة <code>f</code> أقل بكثير من أداء الدالة <code>g</code>.</p>
<pre><code class="language-go"><span class="hljs-comment">// avoid-indirects_test.go</span>
<span class="hljs-keyword">package</span> pointers

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(sum *<span class="hljs-type">int</span>, s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> s { <span class="hljs-comment">// السطر 8</span>
		*sum += v <span class="hljs-comment">// السطر 9</span>
	}
}

<span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">(sum *<span class="hljs-type">int</span>, s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">var</span> n = *sum
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> s { <span class="hljs-comment">// السطر 16</span>
		n += v <span class="hljs-comment">// السطر 17</span>
	}
	*sum = n
}

<span class="hljs-keyword">var</span> s = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">1024</span>)
<span class="hljs-keyword">var</span> r <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_f</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		f(&amp;r, s)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_g</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		g(&amp;r, s)
	}
}
</code></pre>
<p>نتائج القياس (حُذفت النصوص غير المهمة):</p>
<pre><code>$ go test -bench=. -gcflags=-S avoid-indirects_test.go
...
0x0009 00009 (avoid-indirects_test.go:9)	MOVQ	(AX), SI
0x000c 00012 (avoid-indirects_test.go:9)	ADDQ	(BX)(DX*8), SI
0x0010 00016 (avoid-indirects_test.go:9)	MOVQ	SI, (AX)
0x0013 00019 (avoid-indirects_test.go:8)	INCQ	DX
0x0016 00022 (avoid-indirects_test.go:8)	CMPQ	CX, DX
0x0019 00025 (avoid-indirects_test.go:8)	JGT	9
...
0x000b 00011 (avoid-indirects_test.go:16)	MOVQ	(BX)(DX*8), DI
0x000f 00015 (avoid-indirects_test.go:16)	INCQ	DX
0x0012 00018 (avoid-indirects_test.go:17)	ADDQ	DI, SI
0x0015 00021 (avoid-indirects_test.go:16)	CMPQ	CX, DX
0x0018 00024 (avoid-indirects_test.go:16)	JGT	11
...
Benchmark_f-4  3024 ns/op
Benchmark_g-4   566.6 ns/op
</code></pre>
<p>تُظهر تعليمات التجميع المُخرَجة أن المؤشر <code>sum</code> يُلغى الإشارة إليه داخل الحلقة في الدالة <code>f</code>. وعملية إلغاء الإشارة عملية ذاكرة. أما في الدالة <code>g</code>، فتحدث عمليات إلغاء الإشارة خارج الحلقة، ولا تعالج التعليمات المُولَّدة للحلقة سوى السجلات (registers). ومعالجة تعليمات CPU للسجلات أسرع بكثير من معالجتها للذاكرة، ولهذا يكون أداء الدالة <code>g</code> أعلى بكثير من أداء الدالة <code>f</code>.</p>
<p>هذا ليس عيباً في المصرِّف. في الواقع، الدالتان <code>f</code> و<code>g</code> غير متكافئتين (وإن كانت نتائجهما متماثلة في معظم حالات الاستخدام العملية). فعلى سبيل المثال، إذا استُدعيتا كما تُظهر الشيفرة التالية، فإنهما تُرجعان نتيجتين مختلفتين (الشكر لـ skeeto@reddit على <a href="https://old.reddit.com/r/golang/comments/uy7weh/use_go_pointer_efficiently_in_some_cases/ia39qwk/">إجراء هذا التصحيح</a>).</p>
<pre><code class="language-go">{
	<span class="hljs-keyword">var</span> s = []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>}
	<span class="hljs-keyword">var</span> sum = &amp;s[<span class="hljs-number">2</span>]
	f(sum, s)
	<span class="hljs-built_in">println</span>(*sum) <span class="hljs-comment">// 6</span>
}
{
	<span class="hljs-keyword">var</span> s = []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">1</span>, <span class="hljs-number">1</span>}
	<span class="hljs-keyword">var</span> sum = &amp;s[<span class="hljs-number">2</span>]
	g(sum, s)
	<span class="hljs-built_in">println</span>(*sum) <span class="hljs-comment">// 4</span>
}
</code></pre>
<p>هناك تطبيق آخر عالي الأداء لهذه الحالة المحددة، وهو نقل وسيط المؤشر خارج جسم الدالة (ومرة أخرى، هو ليس مكافئاً تماماً للدالة <code>f</code> ولا للدالة <code>g</code>):</p>
<pre><code class="language-go"><span class="hljs-comment">//go:noinline</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">h</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> n = <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> s {
		n += v
	}
	<span class="hljs-keyword">return</span> n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">use_h</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">var</span> sum = <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)
	*sum += h(s)
	...
}
</code></pre>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
