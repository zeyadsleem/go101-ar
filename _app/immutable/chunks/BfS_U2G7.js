const s="map-1",n="quizzes",a="خريطة 1",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>)
	x := <span class="hljs-built_in">len</span>(m)
	m[<span class="hljs-string">&quot;Go&quot;</span>] = m[<span class="hljs-string">&quot;Go&quot;</span>]
	y := <span class="hljs-built_in">len</span>(m)
	<span class="hljs-built_in">println</span>(x, y)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>3 3</li>
<li>3 4</li>
<li>0 0</li>
<li>0 1</li>
</ul>
<div class="note answer">
<p>الإجابة: 0 1</p>
<p>شغِّله على <a href="https://go.dev/play/p/MwomJeUCT9o">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>عند استخدام الدالة <code>make</code> لإنشاء خريطة، فإن المعطى الثاني ليس الطول الابتدائي ولا سعة الخريطة الناتجة. إنه مجرد تلميح لوقت تشغيل Go ليخصص مصفوفة أساسية كبيرة بما يكفي لاستيعاب العدد المحدد من المدخلات على الأقل.</li>
<li>طول الخريطة الناتجة (عدد المدخلات) هو صفر. و<code>m[&quot;Go&quot;] = m[&quot;Go&quot;]</code> يكافئ <code>m[&quot;Go&quot;] = 0</code>. وبعد الإسناد، تحتوي الخريطة على مدخل واحد.</li>
</ul>
</div>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
