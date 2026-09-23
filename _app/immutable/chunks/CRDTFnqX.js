const s="canonicalize-strings",n="q-and-a",a="كيف توحّد النصوص لتوفير الذاكرة؟",t=[{depth:2,id:"الطريقة-1-توحيد-نصين-عند-اكتشاف-تساويهما",text:"الطريقة 1: توحيد نصين عند اكتشاف تساويهما"},{depth:2,id:"الطريقة-2-استخدام-uniquehandle-المقدمة-في-go-123",text:"الطريقة 2: استخدام unique.Handle المُقدَّمة في Go 1.23"}],p=`<p>أثناء تشغيل برامج Go، لا تتشارك بعض النصوص المتساوية أحياناً كتل ذاكرة البايتات الأساسية، حتى وإن أمكنها تشارك كتلة ذاكرة بايتات مشتركة واحدة.</p>
<p>تُسمّى عملية جعلهما تتشاركان كتلة ذاكرة بايتات مشتركة واحدة توحيد النصوص (string canonicalization). هناك عدة طرق في Go لتنفيذ توحيد النصوص.</p>
<h2 id="الطريقة-1-توحيد-نصين-عند-اكتشاف-تساويهما">الطريقة 1: توحيد نصين عند اكتشاف تساويهما</h2>
<p>المنطق والتنفيذ بسيطان:</p>
<pre><code class="language-go">
	<span class="hljs-keyword">if</span> str1 == str2 {
		str1 = str2 <span class="hljs-comment">// التخلي عن كتلة ذاكرة البايتات الأساسية لـ str2</span>
	}
</code></pre>
<p>إليك تنفيذاً ركيكاً لتوحيد النصوص في شريحة:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CanonicalizeStrings</span><span class="hljs-params">(ss []<span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> {
		str   <span class="hljs-type">string</span>
		index <span class="hljs-type">int</span>
	}
	<span class="hljs-keyword">var</span> temp = <span class="hljs-built_in">make</span>([]S, <span class="hljs-built_in">len</span>(ss))
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> temp {
		temp[i] = S {
			str: ss[i],
			index: i,
		}
	}

	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(temp); {
		<span class="hljs-keyword">var</span> k = i+<span class="hljs-number">1</span>
		<span class="hljs-keyword">for</span> j := k; j &lt; <span class="hljs-built_in">len</span>(temp); j++ {
			<span class="hljs-keyword">if</span> temp[j].str == temp[i].str {
				temp[j].str = temp[i].str
				temp[k], temp[j] = temp[j], temp[k]
				k++
			}
		}
		i = k
	}

	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> temp {
		ss[temp[i].index] = temp[i].str
	}
}
</code></pre>
<p>هذه الطريقة أكثر أداءً من الطريقة التالية في الحالة المحددة (توحيد كل النصوص في شريحة).</p>
<h2 id="الطريقة-2-استخدام-uniquehandle-المقدمة-في-go-123">الطريقة 2: استخدام <code>unique.Handle</code> المُقدَّمة في Go 1.23</h2>
<p>قدّمت Go 1.23 <code>unique.Handle</code>، وهي طريقة ملائمة لتوحيد النصوص.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unique&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CanonicalizeString</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> unique.Make(s).Value()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">CanonicalizeStrings</span><span class="hljs-params">(ss []<span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">for</span> i, s := <span class="hljs-keyword">range</span> ss {
		ss[i] = CanonicalizeString(s)
	}
}
</code></pre>
<p>هذه الطريقة أكثر مرونة. ما عليك سوى تطبيق دالة <code>CanonicalizeString</code> أعلاه على كل نص يُستخدم أثناء التشغيل، وعندها ستتشارك كل النصوص المتساوية كتل ذاكرة البايتات الأساسية نفسها.</p>
<div class="note">
<div class="note">
<p>ملاحظة: طريقة <code>unique.Make</code> ليست مناسبة دائماً لكل الحالات. ستخصص دالة <code>unique.Make</code> كتلة ذاكرة بايتات داعمة لكل نص مختلف. لذا إذا تشاركت بعض النصوص غير المتساوية المراد توحيدها كتلة ذاكرة البايتات الداعمة نفسها، فستخصص دالة <code>unique.Make</code> كتلة ذاكرة تسلسل بايتات داعمة جديدة لكل من هذه النصوص. وهذا في الواقع يخصص ذاكرة أكثر (من استخدام كتلة ذاكرة واحدة).</p>
</div>
</div>
`,e={slug:s,group:n,title:a,headings:t,html:p};export{e as default,n as group,t as headings,p as html,s as slug,a as title};
