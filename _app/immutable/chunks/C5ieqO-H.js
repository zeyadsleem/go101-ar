const e="delete-contiguous-slice-elements",s="q-and-a",o="كيف تحذف عناصر متتالية من شريحة بكفاءة مع الحفاظ على ترتيب العناصر؟",n=[{depth:2,id:"الطريقة-1-استخدام-الدالة-المضمنة-copy",text:"الطريقة 1: استخدام الدالة المضمّنة copy"},{depth:2,id:"الطريقة-2-استخدام-الدالة-المضمنة-append",text:"الطريقة 2: استخدام الدالة المضمّنة append"},{depth:2,id:"الطريقة-3-استخدام-دالة-slicesdelete-منذ-go-121",text:"الطريقة 3: استخدام دالة slices.Delete (منذ Go 1.21)"},{depth:2,id:"بعض-الملاحظات",text:"بعض الملاحظات"},{depth:2,id:"ملاحظة-1",text:"ملاحظة 1"},{depth:2,id:"ملاحظة-2",text:"ملاحظة 2"}],t=`<p>افترض:</p>
<ol>
<li>أن الشريحة المعنية هي <code>s</code> ونوعها <code>[]E</code>، حيث <code>E</code> هو نوع عنصر الشريحة.</li>
<li>أننا نريد حذف العناصر في الشريحة الفرعية <code>s[from:to]</code> مع <code>from &lt;= to</code>.</li>
</ol>
<h2 id="الطريقة-1-استخدام-الدالة-المضمنة-copy">الطريقة 1: استخدام الدالة المضمّنة <code>copy</code></h2>
<pre><code class="language-go">
	s = s[:from + <span class="hljs-built_in">copy</span>(s[from:], s[to:])]
</code></pre>
<h2 id="الطريقة-2-استخدام-الدالة-المضمنة-append">الطريقة 2: استخدام الدالة المضمّنة <code>append</code></h2>
<pre><code class="language-go">
	s = <span class="hljs-built_in">append</span>(s[from:], s[to:]...)
</code></pre>
<h2 id="الطريقة-3-استخدام-دالة-slicesdelete-منذ-go-121">الطريقة 3: استخدام دالة <code>slices.Delete</code> (منذ Go 1.21)</h2>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;slices&quot;</span>

	s = slices.Delete(s, from, to)
</code></pre>
<h2 id="بعض-الملاحظات">بعض الملاحظات</h2>
<h2 id="ملاحظة-1">ملاحظة 1</h2>
<p>هناك تفصيل ينبغي أن ننتبه له:</p>
<ul>
<li>عندما <code>from &lt; to</code>، تكون الطريقتان السابقتان متساويتين في الأداء.</li>
<li>عندما <code>from == to</code>، <a href="https://github.com/golang/go/issues/57759">تكون الطريقة الأولى تقريباً عملية بلا تأثير، لكن الطريقة الثانية ليست كذلك</a>.</li>
</ul>
<p>لذا تُفضَّل الطريقة الأولى على الطريقة الثانية.</p>
<p>لاحظ أنه في Go 1.21، كان تنفيذ دالة <code>slices.Delete</code> مطابقاً للطريقة 2. لذا كان أيضاً غير فعّال عندما <code>from == to</code>. منذ Go 1.22، <a href="https://github.com/golang/go/pull/63411/files">أُزيلت المشكلة</a>.</p>
<p>(جُمع هذا التفصيل في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.)</p>
<h2 id="ملاحظة-2">ملاحظة 2</h2>
<p>إذا كان من المهم محاولة تقصير عمر القيم الأخرى التي تشير إليها العناصر المحرَّرة (والتي تحتوي على مؤشرات)، فإننا نحتاج إلى فعل المزيد (في الطريقتين 1 و 2 معاً) عبر تفريغ العناصر المحرَّرة بإحدى الصيغتين التاليتين:</p>
<p>الصيغة 1 (منذ Go 1.21):</p>
<pre><code class="language-go">
	<span class="hljs-comment">// قُدّمت الدالة المضمّنة &quot;clear&quot; في Go 1.21.</span>
	clear(s[<span class="hljs-built_in">len</span>(s):<span class="hljs-built_in">len</span>(s)+to-from])
</code></pre>
<p>الصيغة 2 (افترض أن القيمة الحرفية الصفرية لـ <code>E</code> هي <code>zeroE</code>):</p>
<pre><code class="language-go">
	{
		temp := s[<span class="hljs-built_in">len</span>(s):<span class="hljs-built_in">len</span>(s)+to-from]
		<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> temp {
			temp[i] = zeroE
		}
	}
</code></pre>
<p>إذا استُخدمت سلسلة أدوات Go 1.21، فينبغي أن نفرّغ العناصر المحرَّرة بأنفسنا أيضاً بعد استدعاء دالة <code>slices.Delete</code> (بإحدى الصيغتين أعلاه). منذ Go 1.22، ستفرّغ دالة <code>slices.Delete</code> العناصر المحرَّرة تلقائياً.</p>
`,l={slug:e,group:s,title:o,headings:n,html:t};export{l as default,s as group,n as headings,t as html,e as slug,o as title};
