const s="create-slices",a="q-and-a",n="كيف تنشئ الشرائح؟",e=[{depth:2,id:"الطريقة-1-استخدام-القيم-الحرفية-المركبة",text:"الطريقة 1 (استخدام القيم الحرفية المركّبة)"},{depth:2,id:"الطريقة-2-استخدام-الدالة-المضمنة-make",text:"الطريقة 2 (استخدام الدالة المضمّنة make):"},{depth:2,id:"الطريقة-3-استخدام-الدالتين-المضمنتين-append-make",text:"الطريقة 3 (استخدام الدالتين المضمّنتين append + make):"}],l=`<p>افترض أن نوع الشريحة المنشأة حديثاً هو <code>S</code> وأن <code>s0</code> هي القيمة الحرفية الصفرية لـ <code>S</code>.</p>
<h2 id="الطريقة-1-استخدام-القيم-الحرفية-المركبة">الطريقة 1 (استخدام القيم الحرفية المركّبة)</h2>
<pre><code class="language-go">
	<span class="hljs-keyword">var</span> aSlice = S{} <span class="hljs-comment">// الطول والسعة كلاهما صفر</span>
	<span class="hljs-comment">// أو</span>
	<span class="hljs-keyword">var</span> aSlice = S{Len - <span class="hljs-number">1</span>: s0} <span class="hljs-comment">// الطول والسعة كلاهما Len (ثابت)</span>
</code></pre>
<p>سعة الشريحة الناتجة ليست محاذية دائماً لحجم صنف ذاكرة (memory class size). (أحجام أصناف الذاكرة مذكورة في <a href="/article/optimizations/0.3-memory-allocations">Go Optimizations 101</a>.)</p>
<h2 id="الطريقة-2-استخدام-الدالة-المضمنة-make">الطريقة 2 (استخدام الدالة المضمّنة <code>make</code>):</h2>
<pre><code class="language-go">
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">make</span>(S, initialLength, capacity)
	<span class="hljs-comment">// أو</span>
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">make</span>(S, initialLength) <span class="hljs-comment">// السعة == initialLength</span>
</code></pre>
<p>سعة الشريحة الناتجة ليست محاذية دائماً لحجم صنف ذاكرة.</p>
<h2 id="الطريقة-3-استخدام-الدالتين-المضمنتين-append-make">الطريقة 3 (استخدام الدالتين المضمّنتين <code>append</code> + <code>make</code>):</h2>
<pre><code class="language-go">
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">append</span>(S{}, <span class="hljs-built_in">make</span>(S, initialLength)...)
	<span class="hljs-comment">// أو</span>
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">append</span>(S(<span class="hljs-literal">nil</span>), <span class="hljs-built_in">make</span>(S, initialLength)...)
	<span class="hljs-comment">// أو</span>
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">append</span>(S{}, <span class="hljs-built_in">make</span>(S, initialLength, capacity)...)
	<span class="hljs-comment">// أو</span>
	<span class="hljs-keyword">var</span> aSlice = <span class="hljs-built_in">append</span>(S(<span class="hljs-literal">nil</span>), <span class="hljs-built_in">make</span>(S, initialLength, capacity)...)
</code></pre>
<p>مع سلسلة الأدوات الرسمية، تكون سعة الشريحة الناتجة محاذية لحجم صنف ذاكرة.</p>
`,p={slug:s,group:a,title:n,headings:e,html:l};export{p as default,a as group,e as headings,l as html,s as slug,n as title};
