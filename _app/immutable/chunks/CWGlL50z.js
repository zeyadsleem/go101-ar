const s="reflect-2",n="quizzes",a="reflect 2",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{
  A <span class="hljs-type">int</span>
  b <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> M() {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> m() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	v := reflect.ValueOf(T{})
	<span class="hljs-built_in">println</span>(v.NumField(), v.NumMethod())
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
<p>الإجابة: 2 1</p>
<p>شغِّله على <a href="https://go.dev/play/p/bvWfO-zkRxF">Go play</a>.</p>
<p>النقطة الأساسية:</p>
<ul>
<li>تعدّ طريقة <code>reflect.Value.NumMethod</code> الطرق المصدَّرة فقط لأنواع/قيم غير الواجهات.</li>
<li>تعدّ طريقة <code>reflect.Value.NumField</code> الحقول المصدَّرة وغير المصدَّرة معًا.</li>
</ul>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
