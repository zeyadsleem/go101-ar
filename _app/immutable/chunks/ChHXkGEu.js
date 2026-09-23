const s="const-2",n="quizzes",a="ثابت 2",p=[],l=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> X = <span class="hljs-number">3</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> (
		X = X + X
		Y
	)

	<span class="hljs-built_in">println</span>(X, Y)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>6 6</li>
<li>6 12</li>
</ul>
<div class="note answer">
<p>الإجابة: 6 12</p>
<p>شغِّله على <a href="https://go.dev/play/p/xnB620_y0kc">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>تقول مواصفة Go: داخل قائمة تعريف ثوابت محاطة بأقواس، يمكن حذف قائمة التعبيرات من أي ConstSpec عدا الأول. وقائمة فارغة كهذه مكافئة للاستبدال النصي لأول قائمة تعبيرات غير فارغة سابقة، ونوعها إن وُجد.</li>
<li>سيحجب المعرّف المحلي المعرّف العام الذي يحمل الاسم نفسه.</li>
</ul>
<p>تعريف الثابت في شيفرة الاختبار مكافئ للتعريف التالي:</p>
<pre><code class="language-go">
	<span class="hljs-keyword">const</span> (
		X = X + X <span class="hljs-comment">// هنا كِلا &quot;X&quot; هما المعرّف العام</span>
		Y = X + X <span class="hljs-comment">// هنا كِلا &quot;X&quot; هما المعرّف المحلي</span>
	)
</code></pre>
<p>يُقيَّم المعرّف المحلي <code>X</code> بالقيمة 6 في وقت التصريف، لذا يُقيَّم الثابت <code>Y</code> بالقيمة 12 (في وقت التصريف أيضاً).</p>
<p>يرجى ملاحظة أن <a href="https://github.com/golang/go/issues">نتيجة الإخراج كانت <code>6 6</code> عند استخدام سلسلة أدوات Go v1.17 وما قبلها</a>. وقد أُصلح هذا الخطأ منذ سلسلة أدوات Go v1.18.</p>
<p>وبالمثل، منذ سلسلة أدوات Go 1.18، يطبع البرنامج التالي <code>0 0</code>. أما قبل سلسلة أدوات Go 1.18، فكان يطبع <code>1 2</code> (وهو خطأ).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> (
		<span class="hljs-literal">iota</span> = <span class="hljs-literal">iota</span>
		X
		Y
	)
	<span class="hljs-built_in">println</span>(X, Y)
}
</code></pre>
</div>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
