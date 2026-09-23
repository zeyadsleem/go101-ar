const s="const-4",n="quizzes",a="ثابت 4",l=[],p=`<p>ما سلوك البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unsafe&quot;</span>

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;go&quot;</span> <span class="hljs-comment">// S[1]-S[0] == 8</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x *[<span class="hljs-number">8</span>][<span class="hljs-number">8</span>]<span class="hljs-type">byte</span>
	<span class="hljs-built_in">println</span>(unsafe.Sizeof((*x)[S[<span class="hljs-number">1</span>]-S[<span class="hljs-number">0</span>]][S[<span class="hljs-number">1</span>]-S[<span class="hljs-number">0</span>]]))
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>يطبع 1.</li>
<li>يُصاب بـ panic في وقت التشغيل.</li>
<li>يفشل في التصريف.</li>
</ul>
<div class="note answer">
<p>الإجابة: يطبع 1.</p>
<p>شغِّله على <a href="https://go.dev/play/p/ElskwAlPNxw">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>بالنسبة إلى نص ثابت <code>S</code>، تُعامَل عبارة <code>S[i]</code> دائماً كقيمة غير ثابتة (يرجى قراءة مقال <a href="/article/fundamentals/string">النصوص في Go</a> أو كتاب <a href="/category/details-and-tips">تفاصيل ونصائح Go</a>). لذا يُصرَّف البرنامج.</li>
<li>تُقيَّم استدعاءات <code>unsafe.Sizeof</code> في وقت التصريف. ولا تُستخدم في عمليات التقييم سوى معلومات النوع الخاصة بالمعطيات. ولا تُقيَّم التعبيرات <code>*x</code> و<code>S[1]-S[0]</code> وغيرها أبداً في وقت التشغيل. لذا لن يحدث أي panic من نوع &quot;index out of range&quot;.</li>
</ul>
</div>
`,e={slug:s,group:n,title:a,headings:l,html:p};export{e as default,n as group,l as headings,p as html,s as slug,a as title};
