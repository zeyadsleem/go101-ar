const s="semicolon-insertion",a="details-and-tips",n="ستُدرج مصرِّفات Go بعض الفواصل المنقوطة تلقائياً في الشيفرة",l=[],p=`<p>لننظر إلى برنامج صغير:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> foo()
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;False&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;True&quot;</span>)
	}
}
</code></pre>
<p>ما مخرجات البرنامج أعلاه؟ لنفكر قليلاً.</p>
<p>~</p>
<p>~</p>
<p>~</p>
<p><code>False</code>؟ لا، إنه يطبع <code>True</code>. مفاجَأ؟ ألا تُرجع الدالة <code>foo</code> دائماً <code>false</code>؟</p>
<p>نعم، الدالة <code>foo</code> تُرجع دائماً <code>false</code>، لكن هذا لا علاقة له هنا.</p>
<p>ستُدرج المصرِّفات بعض الفواصل المنقوطة تلقائياً في الشيفرة أعلاه كما يلي:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>;
};

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> foo();
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;False&quot;</span>);
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;True&quot;</span>);
	};
};
</code></pre>
<p>الآن، يتضح أن تعبير <code>switch</code> (<code>true</code>) محذوف. وكتلة <code>switch</code> مكافئة فعلياً لـ:</p>
<pre><code class="language-go">	<span class="hljs-keyword">switch</span> foo(); <span class="hljs-literal">true</span>
	{
	<span class="hljs-keyword">case</span> <span class="hljs-literal">false</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;False&quot;</span>);
	<span class="hljs-keyword">case</span> <span class="hljs-literal">true</span>: <span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;True&quot;</span>);
	};
</code></pre>
<p>ولهذا السبب يطبع البرنامج <code>True</code>.</p>
<p>حول قواعد إدراج الفواصل المنقوطة بالتفصيل، يُرجى قراءة <a href="/article/fundamentals/line-break-rules">هذه المقالة</a>.</p>
`,e={slug:s,group:a,title:n,headings:l,html:p};export{e as default,a as group,l as headings,p as html,s as slug,n as title};
