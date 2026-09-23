const s="slice-3",n="quizzes",a="الشريحة 3",l=[],p=`<p>ماذا يطبع البرنامج التالي؟</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> x = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>: <span class="hljs-number">5</span>, <span class="hljs-number">6</span>, <span class="hljs-number">0</span>: <span class="hljs-number">7</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(x)
}
</code></pre>
<p>الخيارات:</p>
<ul>
<li>[7 0 5 6]</li>
<li>[7 6 5]</li>
</ul>
<div class="note answer">
<p>الإجابة: [7 0 5 6]</p>
<p>شغّله على <a href="https://go.dev/play/p/Sap3OfyWD7u">Go play</a>.</p>
<p>النقاط الأساسية:</p>
<ul>
<li>يمكن خلط العناصر المفتاحية (وهي هنا <code>2: 5</code> و<code>0: 7</code>) والعناصر غير المفتاحية (وهو هنا <code>6</code>) في القيم الحرفية المركّبة للمصفوفات والشرائح.</li>
<li>يتحدد فهرس العنصر غير المفتاحي بفهرس آخر عنصر مفتاحي. وإذا كانت جميع العناصر السابقة غير مفتاحية، فإن فهرسه هو رقمه الترتيبي (بدءاً من الصفر). لذا فإن فهرس العنصر <code>6</code> هو 3.</li>
<li>طول القيمة الحرفية المركّبة لمصفوفة أو شريحة هو أكبر فهرس عنصر زائد واحداً.</li>
<li>تُعتبر العناصر غير المحدَّدة القيمة الصفرية لنوع العنصر.</li>
</ul>
<p>وفي ما يلي مثال آخر، يطبع <code>7 88</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x = []<span class="hljs-type">int</span>{<span class="hljs-number">4</span>:<span class="hljs-number">44</span>, <span class="hljs-number">55</span>, <span class="hljs-number">66</span>, <span class="hljs-number">1</span>:<span class="hljs-number">77</span>, <span class="hljs-number">88</span>}
	<span class="hljs-built_in">println</span>(<span class="hljs-built_in">len</span>(x), x[<span class="hljs-number">2</span>])
}
</code></pre>
</div>
`,c={slug:s,group:n,title:a,headings:l,html:p};export{c as default,n as group,l as headings,p as html,s as slug,a as title};
