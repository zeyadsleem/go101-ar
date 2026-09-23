const s="loop-4",n="quizzes",a="حلقة 4",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	i, s := <span class="hljs-number">9</span>, []<span class="hljs-type">int</span>{}

	<span class="hljs-keyword">for</span> i = <span class="hljs-keyword">range</span> s {}
	<span class="hljs-built_in">print</span>(i)

	<span class="hljs-keyword">for</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {}
	<span class="hljs-built_in">print</span>(i)

	s = <span class="hljs-built_in">append</span>(s, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>)

	<span class="hljs-keyword">for</span> i = <span class="hljs-keyword">range</span> s {}
	<span class="hljs-built_in">print</span>(i)

	<span class="hljs-keyword">for</span> i = <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(s); i++ {}
	<span class="hljs-built_in">println</span>(i)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0055</li>
<li>9055</li>
<li>9045</li>
<li>0045</li>
</ul>
<div class="note answer">
<p>الإجابة: 9045</p>
<p>شغِّله على <a href="https://go.dev/play/p/muRnQApAInP">Go play</a>.</p>
<p>النقطة الأساسية:</p>
<ul>
<li>لا تضبط حلقة <code>for-range</code> أبدًا متغير التكرار الأول على فهرس غير صالح.</li>
</ul>
</div>
`,i={slug:s,group:n,title:a,headings:l,html:p};export{i as default,n as group,l as headings,p as html,s as slug,a as title};
