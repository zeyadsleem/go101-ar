const s="recover-calls-in-loop-bodies-of-ranging-over-iterators-not-work",n="bugs",a="استدعاءات recover في أجسام حلقات المرور على المُكرِّرات لا تعمل",l=[],p=`<p>وفق مواصفة Go، يطبع البرنامج التالي <code>123</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> foo()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> <span class="hljs-number">1</span> {
		fmt.Println(<span class="hljs-built_in">recover</span>()) <span class="hljs-comment">// 123</span>
	}
}
</code></pre>
<p>وبالمثل، ينبغي أن يطبع البرنامج التالي أيضًا <code>123</code>. لكنه يطبع <code>&lt;nil&gt;</code> ثم ينهار (منذ إصدار سلسلة أدوات Go 1.23.0).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> foo()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">123</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> iter {
		fmt.Println(<span class="hljs-built_in">recover</span>())
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">iter</span><span class="hljs-params">(yield <span class="hljs-keyword">func</span>()</span></span> <span class="hljs-type">bool</span>) {
	yield()
}
</code></pre>
<p>(المسألة ذات الصلة: <a href="https://github.com/golang/go/issues/71685">https://github.com/golang/go/issues/71685</a>.)</p>
`,o={slug:s,group:n,title:a,headings:l,html:p};export{o as default,n as group,l as headings,p as html,s as slug,a as title};
