const n="clone-slices",e="q-and-a",l="كيف تنسخ الشرائح؟",s=[{depth:2,id:"الطرق",text:"الطرق"},{depth:2,id:"الطريقة-1-استخدام-make-و-copy",text:"الطريقة 1: استخدام make و copy"},{depth:2,id:"الطريقة-2-الصيغة-الأكثر-تطويلا-للطريقة-1",text:"الطريقة 2: الصيغة الأكثر تطويلاً للطريقة 1"},{depth:2,id:"الطريقة-3-استخدام-make-و-append",text:"الطريقة 3: استخدام make و append"},{depth:2,id:"الطريقة-4-استخدام-append",text:"الطريقة 4: استخدام append"},{depth:2,id:"الطريقة-5-استخدام-append-ببراعة",text:"الطريقة 5: استخدام append ببراعة"},{depth:2,id:"الطريقة-6-استخدام-slicesclone-منذ-go-121",text:"الطريقة 6: استخدام slices.Clone (منذ Go 1.21)"},{depth:2,id:"إذن",text:"إذن؟"}],a=`<h2 id="الطرق">الطرق</h2>
<p>هناك عدة طرق لإنجاز المهمة.</p>
<h2 id="الطريقة-1-استخدام-make-و-copy">الطريقة 1: استخدام <code>make</code> و <code>copy</code></h2>
<pre><code class="language-go">
	cloned := <span class="hljs-built_in">make</span>(SliceType, <span class="hljs-built_in">len</span>(aSlice))
	<span class="hljs-built_in">copy</span>(cloned, aSlice)
</code></pre>
<p>ملاحظة:</p>
<ul>
<li>بدءاً من سلسلة أدوات Go v1.15، حُسّنت هذه الطريقة تحديداً بحيث لا تُصفَّر عناصر الشريحة المنسوخة في استدعاء <code>make</code>.</li>
<li>سعة الشريحة المنسوخة غير محاذية لحجم صنف ذاكرة (memory class size). (أحجام أصناف الذاكرة مذكورة في <a href="/article/optimizations/0.3-memory-allocations">Go Optimizations 101</a>.)</li>
</ul>
<p>لهذين السببين، هذه الطريقة هي الأسرع.</p>
<p>عيوب هذه الطريقة:</p>
<ol>
<li>إذا كانت الشريحة المصدر <code>aSlice</code> تساوي nil، فإن الشريحة المنسوخة لا تساوي nil. أحياناً، يكون هذا مهماً.</li>
<li>إنها مطوّلة قليلاً (تحتاج إلى سطرين).</li>
<li>لا يمكن استخدامها كتعبير فرعي في الجمل.</li>
<li>تحتاج إلى استيراد الحزمة الحاوية للنوع <code>SliceType</code> إذا كان <code>SliceType</code> معرّفاً في حزمة أخرى.</li>
</ol>
<h2 id="الطريقة-2-الصيغة-الأكثر-تطويلا-للطريقة-1">الطريقة 2: الصيغة الأكثر تطويلاً للطريقة 1</h2>
<pre><code class="language-go">
	<span class="hljs-keyword">var</span> cloned SliceType
	<span class="hljs-keyword">if</span> aSlice != <span class="hljs-literal">nil</span> {
		cloned = <span class="hljs-built_in">make</span>(SliceType, <span class="hljs-built_in">len</span>(aSlice))
		<span class="hljs-built_in">copy</span>(cloned, aSlice)
	}
</code></pre>
<p>باستثناء العيب الأول للطريقة 1، تقدّم الصيغة المطوّلة فوائد وعيوباً مشابهة للطريقة 1.</p>
<h2 id="الطريقة-3-استخدام-make-و-append">الطريقة 3: استخدام <code>make</code> و <code>append</code></h2>
<pre><code class="language-go">
	<span class="hljs-built_in">append</span>(<span class="hljs-built_in">make</span>(SliceType, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(aSlice)), aSlice...)
</code></pre>
<p>يمكن استخدام هذه الطريقة كتعبير فرعي في الجمل.</p>
<p>ملاحظة:</p>
<ul>
<li>سيصفّر استدعاء <code>make</code> <a href="https://github.com/golang/go/issues/46079">عناصر الشريحة المنسوخة بلا داعٍ</a>،</li>
<li>مع سلسلة الأدوات الرسمية، تكون سعة الشريحة المنسوخة محاذية لحجم صنف ذاكرة. قد يجعلها هذا حتى أبطأ. (أحجام أصناف الذاكرة مذكورة في <a href="/article/optimizations/0.3-memory-allocations">Go Optimizations 101</a>.)</li>
</ul>
<p>عيوب هذه الطريقة:</p>
<ol>
<li>لهذين السببين، هذه الطريقة هي الأبطأ حالياً.</li>
<li>إذا كانت الشريحة المصدر <code>aSlice</code> تساوي nil، فإن الشريحة المنسوخة لا تساوي nil. أحياناً، يكون هذا مهماً.</li>
<li>تحتاج إلى استيراد الحزمة الحاوية للنوع <code>SliceType</code> إذا كان <code>SliceType</code> معرّفاً في حزمة أخرى.</li>
</ol>
<h2 id="الطريقة-4-استخدام-append">الطريقة 4: استخدام <code>append</code></h2>
<pre><code class="language-go">
	<span class="hljs-built_in">append</span>(SliceType(<span class="hljs-literal">nil</span>), aSlice...) <span class="hljs-comment">// الصيغة 1</span>
	<span class="hljs-comment">// أو</span>
	<span class="hljs-built_in">append</span>(SliceType{}, aSlice...) <span class="hljs-comment">// الصيغة 2</span>
</code></pre>
<p>على غرار الطريقة السابقة، يمكن استخدام هذه الطريقة كتعبير فرعي في الجمل.</p>
<p>ملاحظة:</p>
<ul>
<li>هذه الطريقة لا تصفّر العناصر بلا داعٍ، لذا فهي ذات أداء جيد.</li>
<li>مع سلسلة الأدوات الرسمية، تكون سعة الشريحة المنسوخة محاذية لحجم صنف ذاكرة. هذا يجعلها ليست دائماً بسرعة الطريقة 1. (أحجام أصناف الذاكرة مذكورة في <a href="/article/optimizations/0.3-memory-allocations">Go Optimizations 101</a>.)</li>
</ul>
<p>عيوب هذه الطريقة:</p>
<ol>
<li>لهذين السببين، هذه الطريقة أبطأ من غيرها. - في الصيغة 1، إذا كانت الشريحة المصدر <code>aSlice</code> شريحة فارغة غير nil، فإن الشريحة المنسوخة تكون nil.</li>
</ol>
<ul>
<li>في الصيغة 2، إذا كانت الشريحة المصدر <code>aSlice</code> شريحة nil، فإن الشريحة المنسوخة لا تكون nil.</li>
</ul>
<ol start="2">
<li>تحتاج إلى استيراد الحزمة الحاوية للنوع <code>SliceType</code> إذا كان <code>SliceType</code> معرّفاً في حزمة أخرى.</li>
</ol>
<h2 id="الطريقة-5-استخدام-append-ببراعة">الطريقة 5: استخدام <code>append</code> ببراعة</h2>
<pre><code class="language-go">
	<span class="hljs-built_in">append</span>(aSlice[:<span class="hljs-number">0</span>:<span class="hljs-number">0</span>], aSlice...)
</code></pre>
<p>تحسّن هذه الطريقة على السابقة بتجنّب العيبين المذكورين أعلاه، وهذا يعني:</p>
<ul>
<li>إذا كانت الشريحة المصدر <code>aSlice</code> شريحة فارغة غير nil، فإن الشريحة المنسوخة أيضاً شريحة فارغة غير nil.</li>
<li>إذا كانت الشريحة المصدر <code>aSlice</code> شريحة nil، فإن الشريحة المنسوخة أيضاً nil.</li>
<li>لا تحتاج أبداً إلى استيراد الحزمة الحاوية للنوع <code>SliceType</code>.</li>
</ul>
<p>قد يكون هذا أنظف تنفيذ مع الحفاظ على أداء ممتاز. إنه شبه مثالي. لكن له عيب واحد (صغير محتمل): إذا كانت الشريحة المصدر <code>aSlice</code> شريحة فارغة غير nil، فإن الشريحة المنسوخة (وهي أيضاً شريحة فارغة غير nil) تشير إلى كتلة ذاكرة العناصر الأساسية نفسها التي تشير إليها الشريحة المصدر. قد يمنع هذا (أو يؤخر) جمع كتلة ذاكرة العناصر عندما تصبح الشريحة المصدر غير مستخدمة.</p>
<p>يمكن إزالة هذا العيب الصغير عبر <a href="https://github.com/golang/go/issues/68488#issuecomment-2267179883">تحسين تنفيذ وقت التشغيل الرسمي لـ Go</a>. لكن حتى الآن، لم يُجرَ التحسين.</p>
<h2 id="الطريقة-6-استخدام-slicesclone-منذ-go-121">الطريقة 6: استخدام <code>slices.Clone</code> (منذ Go 1.21)</h2>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;slices&quot;</span>

	slices.Clone(aSlice)
</code></pre>
<p>التنفيذ الحالي لـ <code>slices.Clone</code> يستخدم ببساطة أسلوب الطريقة 5. لذا فهو يقدّم فوائد وعيوباً مشابهة للطريقة 5. وله عيب إضافي واحد: يحتاج إلى استيراد الحزمة القياسية &quot;slices&quot;.</p>
<h2 id="إذن">إذن؟</h2>
<p>لا توجد طريقة واحدة مثالية لنسخ الشرائح في Go. اختر فقط الطريقة التي تناسب حالتك أفضل.</p>
`,i={slug:n,group:e,title:l,headings:s,html:a};export{i as default,e as group,s as headings,a as html,n as slug,l as title};
