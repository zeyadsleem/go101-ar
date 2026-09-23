const s="const-1",n="quizzes",a="ثابت 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> (
	_    = <span class="hljs-number">6</span>
	A, _ = <span class="hljs-literal">iota</span>, <span class="hljs-literal">iota</span> + <span class="hljs-number">10</span>
	_, _
	_, B
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(A, B)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0 15</li>
<li>1 15</li>
<li>0 13</li>
<li>1 13</li>
</ul>
<div class="note answer">
<p>الإجابة: 1 13</p>
<p>شغِّله على <a href="https://go.dev/play/p/J1dRQckPsvz">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>تقول مواصفة Go: داخل قائمة تعريف ثوابت محاطة بأقواس، يمكن حذف قائمة التعبيرات من أي ConstSpec عدا الأول. وقائمة فارغة كهذه مكافئة للاستبدال النصي لأول قائمة تعبيرات غير فارغة سابقة، ونوعها إن وُجد.</li>
<li>قيمة <code>iota</code> المعرَّفة مسبقاً هي المعرّف الترتيبي لمواصفة الثابت (بدءاً من 0) داخل تعريف ثابت.</li>
</ul>
<p>يحتوي تعريف الثابت في شيفرة الاختبار على 4 مواصفات ثابت. ووفقاً للقواعد المذكورة للتو، يكون التعريف مكافئاً للتعريف التالي:</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> (
	_    = <span class="hljs-number">6</span>
	A, _ = <span class="hljs-number">1</span>, <span class="hljs-number">1</span> + <span class="hljs-number">10</span>
	_, _ = <span class="hljs-number">2</span>, <span class="hljs-number">2</span> + <span class="hljs-number">10</span>
	_, B = <span class="hljs-number">3</span>, <span class="hljs-number">3</span> + <span class="hljs-number">10</span>
)
</code></pre>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
