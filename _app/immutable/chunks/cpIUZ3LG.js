const s="reflect-1",n="quizzes",a="reflect 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span> {
	foo()
	Bar()
}

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> foo() {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> Bar() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">var</span> i I = t
	<span class="hljs-keyword">var</span> x = reflect.ValueOf(t)
	<span class="hljs-keyword">var</span> y = reflect.ValueOf(&amp;i).Elem()
	<span class="hljs-built_in">println</span>(x.NumMethod(), y.NumMethod())
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>1 1</li>
<li>1 2</li>
<li>2 1</li>
<li>2 2</li>
</ul>
<div class="note answer">
<p>الإجابة: 1 2</p>
<p>شغِّله على <a href="https://go.dev/play/p/f8V9JXl4Das">Go play</a>.</p>
<p>النقطة الأساسية:</p>
<ul>
<li>تعدّ طريقة <code>reflect.Value.NumMethod</code> الطرق غير المصدَّرة (unexported) لأنواع/قيم الواجهات، لكنها تعدّ الطرق المصدَّرة (exported) فقط لأنواع/قيم غير الواجهات.</li>
</ul>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
