const s="operator-3",n="quizzes",a="معامل 3",l=[],e=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> N = <span class="hljs-number">1</span>
<span class="hljs-keyword">var</span> n = N
<span class="hljs-keyword">var</span> a <span class="hljs-type">byte</span> = <span class="hljs-number">128</span> &lt;&lt; N &gt;&gt; N
<span class="hljs-keyword">var</span> b <span class="hljs-type">byte</span> = <span class="hljs-number">128</span> &lt;&lt; n &gt;&gt; n

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(a, b)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>128 128</li>
<li>128 0</li>
<li>0 128</li>
<li>0 0</li>
</ul>
<div class="note answer">
<p>الإجابة: 128 0</p>
<p>شغِّله على <a href="https://go.dev/play/p/cam2cOt7UnS">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>إذا كانت المعامَلات بها في تعبير معامل كلها ثوابت، فإن التعبير يُقيَّم في وقت التصريف. وفي البرنامج أعلاه، <code>128 &lt;&lt; N &gt;&gt; N</code> تعبير من هذا القبيل. وفي هذا التعبير، يُستنتج أن <code>128</code> قيمة <code>int</code> غير مُنمَّطة.</li>
<li>في تعبير الإزاحة البتية، إذا كان المعامَل به الأيسر ثابتًا غير مُنمَّط وكان المعامَل به الأيمن غير ثابت، فإن <a href="/article/fundamentals/operators#bitwise-shift-left-operand-type-deduction">نوع المعامَل به الأيسر سيُستنتج على أنه النوع المفترض النهائي</a>. وفي البرنامج أعلاه، <code>128 &lt;&lt; n &gt;&gt; n</code> تعبير من هذا القبيل. وفي هذا التعبير، يُستنتج أن نوع <code>128</code> هو النوع المفترض، <code>byte</code>. ويتجاوز <code>128 &lt;&lt; n</code> نطاق قيم <code>byte</code>، فيُقتطع إلى 0.</li>
</ul>
<p>هذا تفصيل صغير واحد في برمجة Go. هل تهتم بمعرفة المزيد منها؟ يُرجى قراءة كتاب <a href="/category/details-and-tips">Go Details &amp; Tips 101</a>.</p>
</div>
`,p={slug:s,group:n,title:a,headings:l,html:e};export{p as default,n as group,l as headings,e as html,s as slug,a as title};
