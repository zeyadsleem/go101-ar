const s="const-3",n="quizzes",a="ثابت 3",l=[],p=`<p>ماذا يطبع البرنامج التالي (إذا عمل على نظام تشغيل 64-بت)؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> X = <span class="hljs-string">&#x27;\\x61&#x27;</span> <span class="hljs-comment">// &#x27;a&#x27;</span>
<span class="hljs-keyword">const</span> Y = <span class="hljs-number">0x62</span>
<span class="hljs-keyword">const</span> A = Y - X <span class="hljs-comment">// 1</span>
<span class="hljs-keyword">const</span> B <span class="hljs-type">int64</span> = <span class="hljs-number">1</span>

<span class="hljs-keyword">var</span> n = <span class="hljs-number">32</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">if</span> A == B {
		<span class="hljs-built_in">println</span>(A &lt;&lt; n &gt;&gt; n, B &lt;&lt; n &gt;&gt; n)
	}
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0 0</li>
<li>0 1</li>
<li>1 1</li>
<li>(لا يطبع شيئاً)</li>
</ul>
<div class="note answer">
<p>الإجابة: 0 1</p>
<p>شغِّله على <a href="https://go.dev/play/p/3cRh94zYsHV">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>القيمة <code>X</code> غير المُنمَّطة ثابت rune (بعبارة أخرى، نوعه الافتراضي هو <code>rune</code>، أي <code>int32</code>، وهو نوع عدد صحيح 32-بت). والقيمة <code>Y</code> غير المُنمَّطة ثابت int (بعبارة أخرى، نوعه الافتراضي هو <code>int</code>، وهو نوع عدد صحيح 64-بت على أنظمة التشغيل 64-بت).</li>
<li>في وقت التشغيل، يتجاوز التعبير <code>A &lt;&lt; n</code> حدوده، لذا يُقيَّم بالقيمة 0؛ في المقابل، لا يتجاوز التعبير <code>B &lt;&lt; n</code> حدوده.</li>
</ul>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
