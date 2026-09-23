const s="loop-2",n="quizzes",a="حلقة 2",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>{<span class="hljs-number">5</span>, <span class="hljs-number">7</span>}
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> a {
		<span class="hljs-keyword">if</span> i == <span class="hljs-number">0</span> {
			a[<span class="hljs-number">1</span>] = <span class="hljs-number">9</span>
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-built_in">print</span>(v)
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a = [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>{<span class="hljs-number">5</span>, <span class="hljs-number">7</span>}
	<span class="hljs-keyword">for</span> i, v := <span class="hljs-keyword">range</span> a[:] {
		<span class="hljs-keyword">if</span> i == <span class="hljs-number">0</span> {
			a[<span class="hljs-number">1</span>] = <span class="hljs-number">9</span>
		} <span class="hljs-keyword">else</span> {
			<span class="hljs-built_in">print</span>(v)
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	f()
	g()
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>77</li>
<li>79</li>
<li>97</li>
<li>99</li>
</ul>
<div class="note answer">
<p>الإجابة: 79</p>
<p>شغِّله على <a href="https://go.dev/play/p/gbS29WWWP3E">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>عند التكرار على عناصر حاوية (مصفوفة/شريحة/خريطة)، فإن ما يُكرَّر عليه فعليًا هو عناصر نسخة من الحاوية.</li>
<li>المصفوفة تملك عناصرها. وعند نسخ مصفوفة، تُنسخ عناصرها أيضًا. وتعديل العناصر في مصفوفة لا يؤثر على العناصر في نسخة المصفوفة.</li>
<li>الشريحة تشير إلى عناصرها فقط. وعند نسخ شريحة (عبر الإسناد، لا باستدعاء الدالة المضمّنة <code>copy</code>)، لا تُنسخ عناصرها. وبعد النسخ، تتشارك نسخة الشريحة العناصر مع الشريحة الأصلية. لذا فإن تعديل العناصر في شريحة يعني تعديل العناصر في نسخة الشريحة.</li>
</ul>
<p>لذا في الدالة <code>f</code>، لا يظهر تعديل <code>a[1]</code> في الحلقة. لكن تعديل <code>a[1]</code> في الدالة <code>g</code> يظهر في الحلقة.</p>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
