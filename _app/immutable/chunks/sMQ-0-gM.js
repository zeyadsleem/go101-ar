const s="operator-1",a="quizzes",n="معامل 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> x, y = <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">o</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-built_in">print</span>(b)
	<span class="hljs-keyword">return</span> !b
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_ = x || o(x)
	_ = y &amp;&amp; o(y)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>true</li>
<li>false</li>
<li>truefalse</li>
<li>(لا يطبع شيئًا)</li>
</ul>
<div class="note answer">
<p>الإجابة: (لا يطبع شيئًا)</p>
<p>شغِّله على <a href="https://go.dev/play/p/N4RCHuFudY-">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>عند تقييم <code>a || b</code>، يُقيَّم التعبير <code>a</code> أولًا، ولن يُقيَّم التعبير <code>b</code> إلا إذا قُيِّم <code>a</code> على أنه <code>false</code>.</li>
<li>عند تقييم <code>a &amp;&amp; b</code>، يُقيَّم التعبير <code>a</code> أولًا، ولن يُقيَّم التعبير <code>b</code> إلا إذا قُيِّم <code>a</code> على أنه <code>true</code>.</li>
</ul>
</div>
`,e={slug:s,group:a,title:n,headings:l,html:p};export{e as default,a as group,l as headings,p as html,s as slug,n as title};
