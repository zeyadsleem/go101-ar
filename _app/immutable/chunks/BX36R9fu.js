const s="switch-1",n="quizzes",a="العبارة switch 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> f() <span class="hljs-comment">//</span>
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>:
		<span class="hljs-built_in">println</span>(<span class="hljs-number">1</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>:
		<span class="hljs-built_in">println</span>(<span class="hljs-number">0</span>)
	}
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0</li>
<li>1</li>
</ul>
<div class="note answer">
<p>الإجابة: 1</p>
<p>شغّله على <a href="https://go.dev/play/p/vfpqxb6FY2L">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>ستدرج المصرِّفات <a href="/article/fundamentals/line-break-rules">الفواصل المنقوطة تلقائياً</a> لشيفرة Go أثناء التصريف.</li>
<li>تعبير switch الافتراضي هو <code>true</code> (من النوع المدمج <code>bool</code>).</li>
</ul>
<p>التفاصيل الصغيرة المذكورة أعلاه هي اثنان فقط من نحو 100 تفصيل جُمعت في كتاب <a href="/category/details-and-tips">Go Details &amp; Tips 101</a>.</p>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
