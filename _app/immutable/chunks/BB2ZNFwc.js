const s="scope-1",n="quizzes",a="النطاق 1",p=[],l=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (r <span class="hljs-type">int</span>) {
	a, r := n<span class="hljs-number">-1</span>, n+<span class="hljs-number">1</span>
	<span class="hljs-keyword">if</span> a+a == r {
		c, r := n, n*n
		r = r - c
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(f(<span class="hljs-number">3</span>))
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>4</li>
<li>6</li>
</ul>
<div class="note answer">
<p>الإجابة: 4</p>
<p>شغّله على <a href="https://go.dev/play/p/YimtmACsxOP">Go play</a>.</p>
<p>النقطة الأساسية:</p>
<ul>
<li>المتغير <code>r</code> المعرَّف في الكتلة الداخلية ليس إعادة تعريف للمتغير (نتيجة الإرجاع) المعرَّف في الكتلة العليا للدالة. إنه متغير معرَّف جديد تماماً. لذا لا تُعدَّل نتيجة الإرجاع في الكتلة الداخلية.</li>
</ul>
</div>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
