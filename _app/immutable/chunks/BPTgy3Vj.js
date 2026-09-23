const s="method-selector-normalization",n="details-and-tips",a="تطبيع محدِّدات الطرق",p=[],l=`<p>يسمح Go بأشكال مبسّطة لبعض المحدِّدات.</p>
<p>مثلاً، في البرنامج التالي، <code>t1.M1</code> شكل مبسّط من <code>(*t1).M1</code>، و<code>t2.M2</code> شكل مبسّط من <code>(&amp;t2).M2</code>. عند وقت التصريف، سيطبّع المصرِّف الشكلين المبسّطين إلى شكلَيهما الكاملين الأصليين.</p>
<p>تطبع الشيفرة التالية <code>0</code> و<code>9</code>، لأن التعديل على <code>t1.X</code> ليس له تأثير على نتيجة تقييم <code>*t1</code> أثناء تقييم <code>(*t1).M1</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M1() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> t.X
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t *T)</span></span> M2() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> t.X
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t1 = <span class="hljs-built_in">new</span>(T)
	<span class="hljs-keyword">var</span> f1 = t1.M1 <span class="hljs-comment">// &lt;=&gt; (*t1).M1</span>
	t1.X = <span class="hljs-number">9</span>
	<span class="hljs-built_in">println</span>(f1()) <span class="hljs-comment">// 0</span>

	<span class="hljs-keyword">var</span> t2 T
	<span class="hljs-keyword">var</span> f2 = t2.M2 <span class="hljs-comment">// &lt;=&gt; (&amp;t2).M2</span>
	t2.X = <span class="hljs-number">9</span>
	<span class="hljs-built_in">println</span>(f2()) <span class="hljs-comment">// 9</span>
}
</code></pre>
<p>في الشيفرة التالية، تعمل الدالة <code>foo</code> بشكل سليم، لكن الدالة <code>bar</code> ستُنتج panic. السبب أن <code>s.M</code> شكل مبسّط من <code>(*s.T).M</code>. عند وقت التصريف، سيطبّع المصرِّف الشكل المبسّط إلى شكله الكامل الأصلي. عند وقت التشغيل، إذا كان <code>s.T</code> مساوياً لـ nil، فإن تقييم <code>*s.T</code> سيسبّب panic. التعديلان على <code>s.T</code> ليس لهما تأثير على نتيجة تقييم <code>*s.T</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> t.X
}

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
	*T
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = S{T: <span class="hljs-built_in">new</span>(T)}
	<span class="hljs-keyword">var</span> f = s.M <span class="hljs-comment">// &lt;=&gt; (*s.T).M</span>
	s.T = <span class="hljs-literal">nil</span>
	f()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s S
	<span class="hljs-keyword">var</span> f = s.M <span class="hljs-comment">// panic</span>
	s.T = <span class="hljs-built_in">new</span>(T)
	f()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	foo()
	bar()
}
</code></pre>
<p>يرجى ملاحظة أن قيم طرق الواجهات وقيم الطرق المُحصَّلة عبر الانعكاس ستُوسَّع إلى قيم الطرق المُرقّاة بتأخير. مثلاً، في البرنامج التالي، التعديل على <code>s.T.X</code> له تأثير على نتائج إرجاع قيم الطرق المُحصَّلة عبر الانعكاس وعبر الواجهات.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> t.X
}

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
	*T
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = S{T: <span class="hljs-built_in">new</span>(T)}
	<span class="hljs-keyword">var</span> f = s.M <span class="hljs-comment">// &lt;=&gt; (*s.T).M</span>
	<span class="hljs-keyword">var</span> g = reflect.ValueOf(&amp;s).Elem().
		MethodByName(<span class="hljs-string">&quot;M&quot;</span>).
		Interface().(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span>)
	<span class="hljs-keyword">var</span> h = <span class="hljs-keyword">interface</span>{M() <span class="hljs-type">int</span>}(s).M
	s.T.X = <span class="hljs-number">3</span>
	<span class="hljs-built_in">println</span>( f() ) <span class="hljs-comment">// 0</span>
	<span class="hljs-built_in">println</span>( g() ) <span class="hljs-comment">// 3</span>
	<span class="hljs-built_in">println</span>( h() ) <span class="hljs-comment">// 3</span>
}
</code></pre>
<p>المصدر: <a href="https://github.com/golang/go/issues/47863">https://github.com/golang/go/issues/47863</a></p>
<p>لاحظ أنه كان هناك خطأ في مصرِّف Go القياسي الرسمي قبل الإصدار 1.20. المصرِّفات الأقدم تُلغي توجيه بعض طرق الواجهات في وقت التصريف، لكن عمليات إلغاء التوجيه تُنفَّذ إلى حد بعيد أكثر مما ينبغي لتكون صحيحة. مثلاً، يجب أن تطبع الشيفرة التالية <code>2 2</code>، لكنها تطبع <code>1 2</code> إذا صُرِّفت بمصرِّف Go القياسي الرسمي الإصدار 1.19.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span>{ M() }

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{
	x <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M() {
	<span class="hljs-built_in">println</span>(t.x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t = &amp;T{x: <span class="hljs-number">1</span>}
	<span class="hljs-keyword">var</span> i I = t

	<span class="hljs-keyword">var</span> f = i.M
	<span class="hljs-keyword">defer</span> f() <span class="hljs-comment">// 2 (صحيح)</span>

	<span class="hljs-comment">// إلغاء توجيه i.M إلى (*t).M في وقت التصريف (خطأ).</span>
	<span class="hljs-keyword">defer</span> i.M() <span class="hljs-comment">// 1 (خطأ)</span>

	t.x = <span class="hljs-number">2</span>
}
</code></pre>
<p>أُصلح الخطأ في سلسلة أدوات Go 1.20.</p>
<p>المصدر: <a href="https://github.com/golang/go/issues/52072">https://github.com/golang/go/issues/52072</a></p>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
