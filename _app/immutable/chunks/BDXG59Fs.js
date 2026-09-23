const n="call-1",s="quizzes",l="استدعاء دالة 1",a=[],c=`<p>ما سلوك البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(vs ...<span class="hljs-keyword">interface</span>{})</span></span> {
	<span class="hljs-built_in">print</span>(<span class="hljs-built_in">len</span>(vs))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	f()
	f(<span class="hljs-literal">nil</span>)
	f(<span class="hljs-literal">nil</span>...)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>يطبع: 0 0 0.</li>
<li>يطبع: 0 1 0.</li>
<li>يطبع: 0 1 1.</li>
<li>يفشل في التصريف.</li>
</ul>
<div class="note answer">
<p>الإجابة: يطبع <code>0 1 0</code>.</p>
<p>شغِّله على <a href="https://go.dev/play/p/5CW6f2UatfF">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>تُعامَل القيمة <code>nil</code> في <code>f(nil...)</code> كشريحة nil (من النوع <code>[]interface{}</code>).</li>
<li>تُعامَل القيمة <code>nil</code> في <code>f(nil)</code> كعنصر داخل شريحة. فالاستدعاء <code>f(nil)</code> مكافئ لـ <code>f([]interface{}{nil}...)</code>.</li>
<li>الاستدعاء <code>f()</code> مكافئ لـ <code>f(nil...)</code>.</li>
</ul>
</div>
`,e={slug:n,group:s,title:l,headings:a,html:c};export{e as default,s as group,a as headings,c as html,n as slug,l as title};
