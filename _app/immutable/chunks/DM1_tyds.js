const s="panic-recover-1",n="quizzes",a="panic/recover 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		fmt.Print(<span class="hljs-built_in">recover</span>())
	}()
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		<span class="hljs-keyword">defer</span> fmt.Print(<span class="hljs-built_in">recover</span>())
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">panic</span>(<span class="hljs-number">1</span>)
		<span class="hljs-built_in">recover</span>()
	}()
	<span class="hljs-keyword">defer</span> <span class="hljs-built_in">recover</span>()
	<span class="hljs-built_in">panic</span>(<span class="hljs-number">2</span>)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>21</li>
<li><nil>1</li>
<li><nil>2</li>
<li>1<nil></li>
</ul>
<div class="note answer">
<p>الإجابة: 21</p>
<p>شغِّله على <a href="https://go.dev/play/p/SDN_OE_xAxz">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>نداءا <code>recover</code> في السطرين 14 و12 بلا تأثير.</li>
<li>نداء <code>recover</code> في السطر 10 يلتقط حالة panic <code>2</code>.</li>
<li>نداء <code>recover</code> في السطر 7 يلتقط حالة panic <code>1</code>.</li>
</ul>
<p>يُرجى قراءة <a href="/article/fundamentals/panic-and-recover-more">شرح آلية panic/recover بالتفصيل</a> للتفاصيل.</p>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
