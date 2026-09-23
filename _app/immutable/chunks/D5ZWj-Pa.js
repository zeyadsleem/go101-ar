const s="iterate-runes-in-a-string",n="q-and-a",a="كيف تكرّر على الـ runes في نص؟",e=[],t=`<p>في Go، يُفترض أن النصوص مُرمَّزة بترميز UTF-8. ما عليك سوى استخدام <code>for-range</code> على نص للحصول على الـ runes (نقاط شيفرة Unicode) في النص.</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> i, <span class="hljs-type">rune</span> := <span class="hljs-keyword">range</span> aString {
		... <span class="hljs-comment">// استخدم الـ rune</span>
	}
</code></pre>
<p>قد يتكوّن الـ rune من 1-4 بايتات (تسمى طول الـ rune) في ترميز UTF-8. هنا، <code>i</code> هو فهرس بداية بايتات الـ rune. يمكن الحصول على حجم كل rune (عدد بايتاته) لكن العملية ليست سلسة جداً. الطريقة التالية أكثر سلاسة فيما يخص أحجام الـ runes:</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;unicode/utf8&quot;</span>

	<span class="hljs-keyword">var</span> str = aString
	<span class="hljs-keyword">for</span> {
		<span class="hljs-type">rune</span>, size := utf8.DecodeRuneInString(str)
		<span class="hljs-keyword">if</span> size == <span class="hljs-number">0</span> {
			<span class="hljs-keyword">break</span>
		}
		str = str[size:]

		... <span class="hljs-comment">// استخدم الـ rune</span>
	}
</code></pre>
`,r={slug:s,group:n,title:a,headings:e,html:t};export{r as default,n as group,e as headings,t as html,s as slug,a as title};
