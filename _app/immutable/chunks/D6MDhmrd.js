const s="channel-1",n="quizzes",a="قناة 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">1</span>)
	<span class="hljs-keyword">for</span> done := <span class="hljs-literal">false</span>; !done; {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">default</span>:
			<span class="hljs-built_in">print</span>(<span class="hljs-number">1</span>)
			done = <span class="hljs-literal">true</span>
		<span class="hljs-keyword">case</span> &lt;-c:
			<span class="hljs-built_in">print</span>(<span class="hljs-number">2</span>)
			c = <span class="hljs-literal">nil</span>
		<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-number">1</span>:
			<span class="hljs-built_in">print</span>(<span class="hljs-number">3</span>)
		}
	}
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>321</li>
<li>21</li>
<li>1</li>
</ul>
<div class="note answer">
<p>الإجابة: 321</p>
<p>شغِّله على <a href="https://go.dev/play/p/eR8C9vzWIwH">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>في الخطوة الأولى من الحلقة، تكون العملية <code>c &lt;- 1</code> وحدها غير حاجبة. لذا يُختار فرع <code>case</code> الأخير.</li>
<li>في الخطوة الثانية من الحلقة، تكون العملية <code>&lt;-c</code> وحدها غير حاجبة. لذا يُختار فرع <code>case</code> الأول.</li>
<li>في الخطوة الثالثة من الحلقة، تكون عمليتا القناة كلتاهما حاجبتين. لذا يُختار فرع <code>default</code>.</li>
</ul>
</div>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
