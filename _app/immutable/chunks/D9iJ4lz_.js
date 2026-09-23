const n="iterate-bytes-in-a-string",e="q-and-a",s="كيف تكرّر على عناصر البايتات في نص؟",t=[{depth:2,id:"الطريقة-1-استخدام-حلقة-for",text:"الطريقة 1: استخدام حلقة for;;"},{depth:2,id:"الطريقة-2-استخدام-حلقة-for-range",text:"الطريقة 2: استخدام حلقة for-range"}],a=`<p>في Go، يُفترض أن النصوص مُرمَّزة بترميز UTF-8. ستحصل حلقة <code>for-range</code> على نص على الـ runes (نقاط شيفرة Unicode) في النص. فكيف تحصل على عناصر البايتات في نص؟ هناك طريقتان لتحقيق ذلك. أداء هاتين الطريقتين متكافئ جوهرياً.</p>
<h2 id="الطريقة-1-استخدام-حلقة-for">الطريقة 1: استخدام حلقة <code>for;;</code></h2>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(aString); i++ {
		byteElement := aString[i]
		... <span class="hljs-comment">// استخدم byteElement</span>
	}
</code></pre>
<h2 id="الطريقة-2-استخدام-حلقة-for-range">الطريقة 2: استخدام حلقة <code>for-range</code></h2>
<p>يُجري مصرِّف Go الرسمي تحسينات خاصة بحيث لا يحدث تخصيص ذاكرة ولا تكرار للبايتات في التحويل <code>[]byte(aString)</code> إذا ثبت أن شريحة البايتات الناتجة (من التحويل) لن تُستخدم بالتزامن. مثلاً، التحويل الذي يلي الكلمة المفتاحية <code>range</code> لا يخصص البايتات الأساسية ولا يكرّرها.</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> _, byteElement := <span class="hljs-keyword">range</span> []<span class="hljs-type">byte</span>(aString) {
		... <span class="hljs-comment">// استخدم byteElement</span>
	}
</code></pre>
`,o={slug:n,group:e,title:s,headings:t,html:a};export{o as default,e as group,t as headings,a as html,n as slug,s as title};
