const s="embedding-1",n="quizzes",a="التضمين 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> A <span class="hljs-keyword">struct</span> {
	g <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(A)</span></span> m() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
}

<span class="hljs-keyword">type</span> B <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(B)</span></span> g() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(B)</span></span> f() {}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">struct</span>{
	A
	B
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(C)</span></span> m() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">9</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c <span class="hljs-keyword">interface</span>{} = C{}
	_, bf := c.(<span class="hljs-keyword">interface</span>{f()})
	_, bg := c.(<span class="hljs-keyword">interface</span>{g()})
	i := c.(<span class="hljs-keyword">interface</span>{m() <span class="hljs-type">int</span>})
	<span class="hljs-built_in">println</span>(bf, bg, i.m())
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>false false 9</li>
<li>false true 9</li>
<li>true false 9</li>
<li>true true 9</li>
<li>false false 1</li>
<li>false true 1</li>
<li>true false 1</li>
<li>true true 1</li>
</ul>
<div class="note answer">
<p>الإجابة: true false 9</p>
<p>شغِّله على <a href="https://go.dev/play/p/8afpI_sARYh">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>يتعارض الحقل <code>C.A.g</code> والطريقة <code>C.B.g</code>، لذا لا يُرقَّى أي منهما.</li>
<li>تُرقَّى الطريقة <code>C.B.f</code> باسم <code>C.f</code>.</li>
<li>تتجاوز الطريقة <code>C.m</code> الطريقة <code>C.A.m</code>.</li>
</ul>
<p>يرجى قراءة <a href="/article/fundamentals/type-embedding">تضمين الأنواع</a> لمزيد من الشرح التفصيلي.</p>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
