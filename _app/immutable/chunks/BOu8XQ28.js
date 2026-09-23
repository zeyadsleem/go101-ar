const s="defer-2",n="quizzes",a="defer 2",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span><span class="hljs-params">()</span></span> (r <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		r += <span class="hljs-number">4</span>
		<span class="hljs-keyword">if</span> <span class="hljs-built_in">recover</span>() != <span class="hljs-literal">nil</span> {
			r += <span class="hljs-number">8</span>
		}
	}()

	<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>
	<span class="hljs-keyword">defer</span> f()
	f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
		r += <span class="hljs-number">2</span>
	}

	<span class="hljs-keyword">return</span> <span class="hljs-number">1</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(bar())
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>1</li>
<li>7</li>
<li>12</li>
<li>13</li>
</ul>
<div class="note answer">
<p>الإجابة: 13</p>
<p>شغِّله على <a href="https://go.dev/play/p/DV4k3pVhS4k">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>السطر 12: عند دفع الاستدعاء <code>f()</code> إلى قائمة الاستدعاءات المؤجَّلة، تُقيَّم <code>f</code> على أنها nil. واستدعاء دالة nil يُنتج panic. لكن الـ panic لا يحدث في وقت الدفع، بل سيحدث في وقت التنفيذ لاحقاً خلال مرحلة الخروج من استدعاء الدالة <code>bar()</code>.</li>
<li>السطر 13-15: ليس للإسناد إلى <code>f</code> أي أثر على نتيجة التنفيذ. بعبارة أخرى، هذا الإسناد عديم الفائدة فعلياً.</li>
<li>السطر 4-9: يمكن للاستدعاء المؤجَّل أن يعدّل نتيجة الإرجاع المُسمَّاة للدالة الحاوية له (هنا الدالة <code>bar</code>).</li>
</ul>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
