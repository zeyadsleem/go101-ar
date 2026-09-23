const s="slice-1",n="quizzes",a="الشريحة 1",e=[],c=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [...]<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	x := a[:<span class="hljs-number">1</span>]
	y := a[<span class="hljs-number">2</span>:]
	x = <span class="hljs-built_in">append</span>(x, y...)
	x = <span class="hljs-built_in">append</span>(x, y...)
	fmt.Println(a, x)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>[0 1 2 3] [0 2 3 3 3]</li>
<li>[0 2 3 3] [0 2 3 3 3]</li>
<li>[0 1 2 3] [0 2 3 2 3]</li>
<li>[0 2 3 3] [0 2 3 2 3]</li>
</ul>
<div class="note answer">
<p>الإجابة: [0 2 3 3] [0 2 3 3 3]</p>
<p>شغّله على <a href="https://go.dev/play/p/vDEJUchPeWu">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>في البداية، تكون الشريحة <code>y</code> هي <code>[2 3]</code>، والشريحة <code>x</code> هي <code>[0]</code> مع ثلاث خانات عناصر زائدة (بعبارة أخرى، سعتها 4)،</li>
<li>يغيّر استدعاء <code>append</code> الأول الشريحة <code>x</code> إلى <code>[0 2 3]</code> مع خانة عنصر زائدة واحدة. وبما أن الشريحة <code>x</code> والمصفوفة <code>a</code> تتشاركان العناصر (قبل السطر 10)، تُغيَّر المصفوفة <code>a</code> إلى <code>[0 2 3 3]</code>. والشريحة <code>y</code> والمصفوفة <code>a</code> تتشاركان العناصر أيضاً، لذا تُغيَّر الشريحة <code>y</code> إلى <code>[3 3]</code>.</li>
<li>ولأن الشريحة <code>x</code> لا تملك سعة زائدة كافية، يخصص استدعاء <code>append</code> الثاني مصفوفة أساسية جديدة للشريحة <code>x</code>. لذا لا يعدّل الاستدعاء المصفوفة <code>a</code>. وتُغيَّر الشريحة <code>x</code> إلى <code>[0 2 3 3 3]</code>.</li>
</ul>
</div>
`,l={slug:s,group:n,title:a,headings:e,html:c};export{l as default,n as group,e as headings,c as html,s as slug,a as title};
