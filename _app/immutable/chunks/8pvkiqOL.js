const s="scope-2",n="quizzes",a="النطاق 2",p=[],l=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Bar</span><span class="hljs-params">()</span></span> {
	f := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
		<span class="hljs-keyword">if</span> x &gt;= <span class="hljs-number">0</span> {
			<span class="hljs-built_in">print</span>(x)
			f(x - <span class="hljs-number">1</span>)
		}
	}
	f(<span class="hljs-number">2</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Foo</span><span class="hljs-params">()</span></span> {
	f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> {
		<span class="hljs-keyword">if</span> x &gt;= <span class="hljs-number">0</span> {
			<span class="hljs-built_in">print</span>(x)
			f(x - <span class="hljs-number">1</span>)
		}
	}
	f(<span class="hljs-number">2</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	Bar()
	<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot; | &quot;</span>)
	Foo()
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>2 | 2</li>
<li>2 | 210</li>
<li>210 | 2</li>
<li>210 | 210</li>
</ul>
<div class="note answer">
<p>الإجابة: 2 | 210</p>
<p>شغّله على <a href="https://go.dev/play/p/eOaoWXNUKJ2">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>في الدالة <code>Bar</code>، المتغير <code>f</code> الثاني (ذاك الموجود في الاستدعاء <code>f(x - 1)</code>) هو المتغير <code>f</code> على مستوى الحزمة.</li>
<li>في الدالة <code>Foo</code>، جميع المتغيرات <code>f</code> الثلاثة هي المتغير <code>f</code> على مستوى الحزمة.</li>
</ul>
<p>يُرجى قراءة <a href="/article/fundamentals/blocks-and-scopes">كتل الشيفرة ونطاقات المعرّفات</a> للحصول على شروحات أكثر تفصيلاً.</p>
</div>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
