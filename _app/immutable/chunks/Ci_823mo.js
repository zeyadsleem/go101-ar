const s="loop-1",n="quizzes",a="حلقة 1",p=[],l=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	x := []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	y := [<span class="hljs-number">3</span>]*<span class="hljs-type">int</span>{}
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> x {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-built_in">print</span>(v)
		}()
		y[i] = &amp;i
	}
	<span class="hljs-built_in">print</span>(*y[<span class="hljs-number">0</span>], *y[<span class="hljs-number">1</span>], *y[<span class="hljs-number">2</span>], <span class="hljs-string">&quot; &quot;</span>)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>012 789</li>
<li>012 987</li>
<li>222 789</li>
<li>222 999</li>
</ul>
<div class="note answer">
<p>الإجابة: 222 999 (قبل Go 1.22)، 012 987 (منذ Go 1.22)</p>
<p>شغِّله على <a href="https://go.dev/play/p/fRZCVPt0i8f">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>قبل Go 1.22، كانت متغيرات التكرار (وهي هنا <code>i</code> و<code>v</code>) مشتركة بين جميع خطوات الحلقة. بعبارة أخرى، لم يكن لكل متغير تكرار سوى نسخة واحدة أثناء تنفيذ الحلقة. وهذا يعني أن جميع عناصر <code>y</code> تخزّن العنوان نفسه (الخاص بالمتغيرة <code>i</code>). وفي النهاية، تُضبط المتغيرة <code>i</code> على <code>2</code>، وتُضبط المتغيرة <code>v</code> على <code>9</code>.</li>
</ul>
<p>إذن، قبل Go 1.22، يكون الناتج 222 999.</p>
<ul>
<li>منذ Go 1.22، تحصل متغيرات التكرار (وهي هنا <code>i</code> و<code>v</code>) على نسخ جديدة في كل خطوة من خطوات الحلقة. لذا يخزّن كل عنصر من <code>y</code> عنوان نسخة <code>i</code> الخاصة بخطوته (أي <code>0</code> و<code>1</code> و<code>2</code>)، وتطبع كل دالة مؤجلة قيمة <code>v</code> الخاصة بخطوتها، وبما أن الدوال المؤجلة تُنفَّذ بترتيب عكسي تكون القيم المطبوعة <code>9</code> ثم <code>8</code> ثم <code>7</code>. إذن، منذ Go 1.22، يكون الناتج 012 987.</li>
</ul>
<p>وبخلاف البرنامج أعلاه، يطبع البرنامج التالي دائمًا <code>012 987</code>، سواء قبل Go 1.22 أو منذها.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	x := []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	y := [<span class="hljs-number">3</span>]*<span class="hljs-type">int</span>{}
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> x {
		<span class="hljs-keyword">defer</span> <span class="hljs-built_in">print</span>(v)

		i := i
		y[i] = &amp;i
	}
	<span class="hljs-built_in">print</span>(*y[<span class="hljs-number">0</span>], *y[<span class="hljs-number">1</span>], *y[<span class="hljs-number">2</span>], <span class="hljs-string">&quot; &quot;</span>)
}
</code></pre>
</div>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
