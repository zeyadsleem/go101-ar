const s="slice-2",n="quizzes",a="الشريحة 2",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;A&quot;</span>, <span class="hljs-string">&quot;B&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>}

	<span class="hljs-keyword">for</span> i, s := <span class="hljs-keyword">range</span> x {
		<span class="hljs-built_in">print</span>(i, s, <span class="hljs-string">&quot;,&quot;</span>)
		x[i+<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;M&quot;</span>
		x = <span class="hljs-built_in">append</span>(x, <span class="hljs-string">&quot;Z&quot;</span>)
		x[i+<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;Z&quot;</span>
	}
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>0A,1B,2C,</li>
<li>0A,1Z,2Z,</li>
<li>0A,1M,2M,</li>
<li>0A,1M,2C,</li>
<li>0A,1Z,2M,</li>
<li>0A,1M,2Z,</li>
<li>(حلقة لا نهائية)</li>
</ul>
<div class="note answer">
<p>الإجابة: 0A,1M,2C,</p>
<p>شغّله على <a href="https://go.dev/play/p/NHHstfnADmP">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>التكرار بـ range على حاوية يمرّ على عناصر نسخة من الحاوية. ويحدث تقييم النسخة قبل تنفيذ الحلقة، لذا لا يتغير طول النسخة ولا سعتها أبداً.</li>
<li>تشير الشريحة إلى عناصرها على مصفوفة أساسية. لذا فإن نسخة الشريحة تتشارك العناصر نفسها (والمصفوفة الأساسية نفسها) مع الشريحة.</li>
<li>الإسناد <code>x[i+1] = &quot;M&quot;</code> في خطوة الحلقة الأولى يعدّل العنصر الثاني في الشريحة الأولية <code>x</code> وفي نسخة الشريحة الأولية <code>x</code>.</li>
<li>إذا لم تكن خانات العناصر الزائدة في الشريحة المعطاة الأولى لاستدعاء <code>append</code> كافية لاستيعاب جميع العناصر الملحَقة، فسيُنشئ استدعاء <code>append</code> مصفوفة أساسية جديدة لاستيعاب جميع عناصر الشريحة المعطاة الأولى والعناصر الملحَقة. لذا، في نهاية خطوة الحلقة الأولى، تتغير المصفوفة الأساسية للشريحة <code>x</code>. غير أن هذا التغيير لا يؤثر على نسخة الشريحة المستخدمة في تكرار العناصر. وتُطبَّق جميع تعديلات العناصر اللاحقة على المصفوفة الأساسية الجديدة، لذا ليس لها أي تأثير على النسخة المستخدمة في تكرار العناصر.</li>
</ul>
<p>هذا الاختبار أعلاه مستمد من <a href="https://x.com/val_deleplace/status/1476907441459798055">أحد اختبارات Valentin Deleplace</a>. وفي ما يلي الاختبار الأصلي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;A&quot;</span>, <span class="hljs-string">&quot;B&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>}

	<span class="hljs-keyword">for</span> i, s := <span class="hljs-keyword">range</span> x {
		<span class="hljs-built_in">print</span>(i, s, <span class="hljs-string">&quot;,&quot;</span>)
		x = <span class="hljs-built_in">append</span>(x, <span class="hljs-string">&quot;Z&quot;</span>)
		x[i+<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;Z&quot;</span>
	}
}
</code></pre>
<p>يطبع الاختبار الأصلي <code>0A,1B,2C,</code>، لأن الحاوية المكرَّر عليها هي نسخة من <code>x</code> الأولية، ولا تُعدَّل عناصر النسخة أبداً.</p>
<p>وفي ما يلي <a href="https://x.com/val_deleplace/status/1476239147601997828">اختبار آخر</a> وضعه Valentin Deleplace (مع تعديل طفيف).</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> y = []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;A&quot;</span>, <span class="hljs-string">&quot;B&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-string">&quot;D&quot;</span>}
	<span class="hljs-keyword">var</span> x = y[:<span class="hljs-number">3</span>]

	<span class="hljs-keyword">for</span> i, s := <span class="hljs-keyword">range</span> x {
		<span class="hljs-built_in">print</span>(i, s, <span class="hljs-string">&quot;,&quot;</span>)
		x = <span class="hljs-built_in">append</span>(x, <span class="hljs-string">&quot;Z&quot;</span>)
		x[i+<span class="hljs-number">1</span>] = <span class="hljs-string">&quot;Z&quot;</span>
	}
}
</code></pre>
<p>يطبع الاختبار الآخر <code>0A,1Z,2C,</code>. وهو مشابه للاختبار الموسَّع أعلاه. النقاط الأساسية:</p>
<ul>
<li>استدعاء <code>append</code> الأول لا ينشئ مصفوفة أساسية جديدة، لذا فإن الإسناد <code>x[i+1] = &quot;Z&quot;</code> في الحلقة الأولى له تأثير على الشريحة الأولية <code>x</code> (وعلى نسختها المستخدمة في تكرار العناصر).</li>
<li>استدعاء <code>append</code> الثاني ينشئ مصفوفة أساسية جديدة، لذا فإن إسنادات <code>x[i+1] = &quot;Z&quot;</code> اللاحقة ليس لها أي تأثير على الشريحة الأولية <code>x</code> (وعلى نسختها المستخدمة في تكرار العناصر).</li>
</ul>
</div>
`,t={slug:s,group:n,title:a,headings:l,html:p};export{t as default,n as group,l as headings,p as html,s as slug,a as title};
