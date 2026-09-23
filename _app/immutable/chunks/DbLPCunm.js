const s="package-level-variable-initialization-order-bugs",a="bugs",n="بعض أخطاء ترتيب تهيئة المتغيرات على مستوى الحزمة المعروفة في إصدارات معيّنة من سلسلة أدوات Go",l=[{depth:2,id:"الحالة-1",text:"الحالة 1"},{depth:2,id:"الحالة-2",text:"الحالة 2"},{depth:2,id:"الحالة-3",text:"الحالة 3"}],p=`<h2 id="الحالة-1">الحالة 1</h2>
<p>بسبب <a href="https://github.com/golang/go/issues/66585">خطأ في تضمين الدوال</a> (استدعاء الدالة <code>foo()</code> مُضمَّن هنا)، مع إصدارات سلسلة أدوات Go السابقة لـ v1.23، يطبع البرنامج التالي <code>1 0</code>، لكن ينبغي أن يطبع <code>1 1</code> وفق <a href="/article/fundamentals/evaluation-orders">القواعد</a> المحددة في مواصفة Go.</p>
<p>تم إصلاح الخطأ منذ سلسلة أدوات Go v1.23.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> x = <span class="hljs-number">0</span>
<span class="hljs-keyword">var</span> a = foo()
<span class="hljs-keyword">var</span> b = x

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	x++
	<span class="hljs-keyword">return</span> x
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(a, b)
}
</code></pre>
<h2 id="الحالة-2">الحالة 2</h2>
<p>بسبب <a href="https://github.com/golang/go/issues/51913">خطأ في تحسين المصرِّف</a>، مع إصدارات سلسلة أدوات Go السابقة لـ v1.22، يطبع البرنامج التالي <code>true</code>، لكن ينبغي أن يطبع <code>false</code> وفق <a href="/article/fundamentals/evaluation-orders">القواعد</a> المحددة في مواصفة Go.</p>
<p>تم إصلاح الخطأ منذ سلسلة أدوات Go v1.22.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> _ = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
	a = <span class="hljs-literal">false</span>
	<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>
}()

<span class="hljs-keyword">var</span> a = <span class="hljs-literal">true</span>
<span class="hljs-keyword">var</span> b = a

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(b)
}
</code></pre>
<h2 id="الحالة-3">الحالة 3</h2>
<p>بسبب <a href="https://github.com/golang/go/issues/22326">خطأ في المصرِّف</a>، مع إصدارات سلسلة أدوات Go السابقة لـ v1.12، يطبع البرنامج التالي <code>5 4</code>، لكن ينبغي أن يطبع <code>4 5</code> وفق <a href="/article/fundamentals/evaluation-orders">القواعد</a> المحددة في مواصفة Go.</p>
<p>تم إصلاح الخطأ منذ سلسلة أدوات Go v1.13.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> (
  a = c
  b = f()
  c = f()
  d = <span class="hljs-number">3</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">int</span> {
  d++
  <span class="hljs-keyword">return</span> d
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(b, c)
}
</code></pre>
`,e={slug:s,group:a,title:n,headings:l,html:p};export{e as default,a as group,l as headings,p as html,s as slug,n as title};
