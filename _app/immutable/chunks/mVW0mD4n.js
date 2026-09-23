const s="nil-1",n="quizzes",a="nil 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> x = *<span class="hljs-built_in">new</span>(*<span class="hljs-type">int</span>)
<span class="hljs-keyword">var</span> y *<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-keyword">interface</span>{} {
	<span class="hljs-keyword">return</span> y
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> f() == <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">if</span> x == <span class="hljs-literal">nil</span> {
			<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;A&quot;</span>)
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;B&quot;</span>)
		}
	} <span class="hljs-keyword">else</span> {
		<span class="hljs-keyword">if</span> x == <span class="hljs-literal">nil</span> {
			<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;C&quot;</span>)
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;D&quot;</span>)
		}
	}
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>A</li>
<li>B</li>
<li>C</li>
<li>D</li>
</ul>
<div class="note answer">
<p>الإجابة: C</p>
<p>شغِّله على <a href="https://go.dev/play/p/imFfcWS711a">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>قيمة الواجهة التي تحمل قيمة ديناميكية غير واجهة تساوي nil ليست واجهة nil. لذا فإن الدالة <code>f</code> تُرجع دائمًا قيمة واجهة غير nil.</li>
<li>استدعاء الدالة المضمّنة <code>new</code> يُرجع دائمًا مؤشرًا يشير إلى قيمة صفرية. وهذا يعني أن إلغاء الإشارة إلى المؤشر ينتج قيمة صفرية. والقيمة الصفرية للنوع <code>*int</code> هي nil.</li>
</ul>
</div>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
