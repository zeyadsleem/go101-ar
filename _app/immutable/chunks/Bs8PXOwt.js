const s="defer-1",n="quizzes",a="defer 1",p=[],l=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Foo <span class="hljs-keyword">struct</span> {
	v <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MakeFoo</span><span class="hljs-params">(n *<span class="hljs-type">int</span>)</span></span> Foo {
	<span class="hljs-built_in">print</span>(*n)
	<span class="hljs-keyword">return</span> Foo{}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(Foo)</span></span> Bar(n *<span class="hljs-type">int</span>) {
	<span class="hljs-built_in">print</span>(*n)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">1</span>
	<span class="hljs-keyword">var</span> p = &amp;x
	<span class="hljs-keyword">defer</span> MakeFoo(p).Bar(p) <span class="hljs-comment">// السطر 19</span>
	x = <span class="hljs-number">2</span>
	p = <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>) <span class="hljs-comment">// السطر 21</span>
	MakeFoo(p)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>100</li>
<li>102</li>
<li>022</li>
<li>011</li>
</ul>
<div class="note answer">
<p>الإجابة: 102</p>
<p>شغِّله على <a href="https://go.dev/play/p/WfuL8NQ4HKA">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>عند دفع استدعاء دالة إلى قائمة الاستدعاءات المؤجَّلة، تُقيَّم قيمة الدالة المُستدعاة وجميع المعطيات. وستُستخدم القيم المُقيَّمة عند تنفيذ الاستدعاء لاحقاً في مرحلة خروج دالة المستدعي.</li>
<li>لذا، عند السطر 19، عند دفع الاستدعاء المؤجَّل <code>Bar</code> إلى قائمة الاستدعاءات المؤجَّلة، تُقيَّم معطياته <code>MakeFoo(p)</code> (كمعطى المستقبِل) و<code>p</code>. وعند تقييم <code>MakeFoo(p)</code> تُطبع القيمة <code>1</code>.</li>
<li>لا يؤثر التعديل اللاحق عند السطر 21 على نتائج التقييم عند السطر 19، ما يعني أن المعطى المُمرَّر إلى استدعاء الدالة <code>Bar</code> لا يزال مؤشراً إلى المتغير <code>x</code>.</li>
</ul>
<p>اختبار مشابه:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> T <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> M(n <span class="hljs-type">int</span>) T {
	<span class="hljs-built_in">print</span>(n)
	<span class="hljs-keyword">return</span> t
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">defer</span> t.M(<span class="hljs-number">1</span>).M(<span class="hljs-number">2</span>)
	t.M(<span class="hljs-number">3</span>).M(<span class="hljs-number">4</span>)
}
</code></pre>
<p>يطبع برنامج الاختبار أعلاه <code>1342</code>.</p>
</div>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
