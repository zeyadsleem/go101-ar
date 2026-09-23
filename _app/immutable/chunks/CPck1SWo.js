const s="memory-leaking",n="fundamentals",a="سيناريوهات تسريب الذاكرة",p=[{depth:2,id:"تسريب-شكلي-للذاكرة-ناتج-عن-النصوص-الجزئية",text:"تسريب شكلي للذاكرة ناتج عن النصوص الجزئية"},{depth:2,id:"تسريب-شكلي-للذاكرة-ناتج-عن-الشرائح-الجزئية",text:"تسريب شكلي للذاكرة ناتج عن الشرائح الجزئية"},{depth:2,id:"تسريب-شكلي-للذاكرة-ناتج-عن-عدم-تصفير-المؤشرات-في-عناصر-الشريحة-المفقودة",text:"تسريب شكلي للذاكرة ناتج عن عدم تصفير المؤشرات في عناصر الشريحة المفقودة"},{depth:2,id:"تسريب-حقيقي-للذاكرة-ناتج-عن-goroutines-المعلقة",text:"تسريب حقيقي للذاكرة ناتج عن goroutines المعلّقة"},{depth:2,id:"تسريب-حقيقي-للذاكرة-ناتج-عن-عدم-إيقاف-قيم-timeticker-التي-لم-تعد-مستخدمة",text:"تسريب حقيقي للذاكرة ناتج عن عدم إيقاف قيم time.Ticker التي لم تعد مستخدمة"},{depth:2,id:"تسريب-حقيقي-للذاكرة-ناتج-عن-الاستخدام-غير-السليم-للمنهيات-finalizers",text:"تسريب حقيقي للذاكرة ناتج عن الاستخدام غير السليم للمُنهيات (finalizers)"},{depth:2,id:"تسريب-شكلي-للموارد-ناتج-عن-تأجيل-استدعاءات-الدوال",text:"تسريب شكلي للموارد ناتج عن تأجيل استدعاءات الدوال"}],l=`<p>عند البرمجة بلغة تدعم جمع النفايات التلقائي، لا نحتاج عمومًا إلى القلق بشأن مشكلات تسريب الذاكرة، لأن وقت التشغيل سيجمع الذاكرة غير المستخدمة بانتظام. لكننا نحتاج إلى إدراك بعض السيناريوهات الخاصة التي قد تسبب تسريبًا شكليًا أو حقيقيًا للذاكرة. سيسرد ما تبقّى من المقال الحالي عدة سيناريوهات من هذا القبيل.</p>
<h2 id="تسريب-شكلي-للذاكرة-ناتج-عن-النصوص-الجزئية">تسريب شكلي للذاكرة ناتج عن النصوص الجزئية</h2>
<p>لا تحدد مواصفة Go ما إذا كان نص النتيجة والنص الأساسي المتضمنان في تعبير نص جزئي يجب أن يتشاركا نفس <a href="/article/fundamentals/memory-block">كتلة الذاكرة</a> الأساسية لاستضافة <a href="/article/fundamentals/string">تسلسلات البايتات الأساسية</a> للنصين أم لا. يسمح المصرِّف/وقت التشغيل القياسي لـ Go لهما بمشاركة نفس كتلة الذاكرة الأساسية. هذا تصميم جيد من حيث استهلاك الذاكرة والمعالج معًا، لكنه قد يسبب تسريبًا شكليًا للذاكرة أحيانًا.</p>
<p>على سبيل المثال، بعد استدعاء الدالة <code>demo</code> في المثال التالي، سيحدث تسريب (شكلي) لنحو 1M بايت من الذاكرة، حتى يُعدَّل المتغير <code>s0</code> على مستوى الحزمة مرة أخرى في مكان آخر.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> s0 <span class="hljs-type">string</span> <span class="hljs-comment">// متغير على مستوى الحزمة</span>

<span class="hljs-comment">// دالة لأغراض العرض التوضيحي.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(s1 <span class="hljs-type">string</span>)</span></span> {
	s0 = s1[:<span class="hljs-number">50</span>]
	<span class="hljs-comment">// الآن، يتشارك s0 نفس كتلة الذاكرة الأساسية</span>
	<span class="hljs-comment">// مع s1. رغم أن s1 لم يعد حيًّا الآن، لكن s0</span>
	<span class="hljs-comment">// لا يزال حيًّا، لذا لا يمكن جمع كتلة الذاكرة</span>
	<span class="hljs-comment">// التي يتشاركانها، مع أن 50 بايت فقط تُستخدم</span>
	<span class="hljs-comment">// في الكتلة وكل البايتات الأخرى في الكتلة</span>
	<span class="hljs-comment">// أصبحت غير قابلة للوصول.</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">demo</span><span class="hljs-params">()</span></span> {
	s := createStringWithLengthOnHeap(<span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">20</span>) <span class="hljs-comment">// 1M بايت</span>
	f(s)
}
</code></pre>
<p>لتجنب هذا التسريب الشكلي للذاكرة، يمكننا تحويل النص الجزئي إلى قيمة <code>[]byte</code> ثم تحويل قيمة <code>[]byte</code> مرة أخرى إلى <code>string</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(s1 <span class="hljs-type">string</span>)</span></span> {
	s0 = <span class="hljs-type">string</span>([]<span class="hljs-type">byte</span>(s1[:<span class="hljs-number">50</span>]))
}
</code></pre>
<p>عيب هذه الطريقة في تجنب التسريب الشكلي للذاكرة أنه يوجد نسختان مكررتان بحجم 50 بايت تحدثان في عملية التحويل، إحداهما غير ضرورية.</p>
<p>يمكننا الاستفادة من إحدى <a href="/article/fundamentals/string#conversion-optimizations">التحسينات</a> التي يجريها المصرِّف القياسي لـ Go لتجنب النسخة المكررة غير الضرورية، بتكلفة إضافية صغيرة قدرها إهدار بايت واحد من الذاكرة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(s1 <span class="hljs-type">string</span>)</span></span> {
	s0 = (<span class="hljs-string">&quot; &quot;</span> + s1[:<span class="hljs-number">50</span>])[<span class="hljs-number">1</span>:]
}
</code></pre>
<p>عيب الطريقة أعلاه أن تحسين المصرِّف قد يصبح غير صالح لاحقًا، وقد لا يكون التحسين متاحًا في مصرِّفات أخرى.</p>
<p>الطريقة الثالثة لتجنب التسريب الشكلي للذاكرة هي استخدام <code>strings.Builder</code> المدعوم منذ Go 1.10.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;strings&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">(s1 <span class="hljs-type">string</span>)</span></span> {
	<span class="hljs-keyword">var</span> b strings.Builder
	b.Grow(<span class="hljs-number">50</span>)
	b.WriteString(s1[:<span class="hljs-number">50</span>])
	s0 = b.String()
}
</code></pre>
<p>عيب الطريقة الثالثة أنها مطوّلة قليلًا (مقارنة بالطريقتين الأولى والثانية). والخبر السار أنه منذ Go 1.12، يمكننا استدعاء الدالة <code>Repeat</code> مع الوسيط <code>count</code> بالقيمة <code>1</code> في الحزمة القياسية <code>strings</code> لنسخ نص. منذ Go 1.12، سيستفيد التنفيذ الأساسي لـ <code>strings.Repeat</code> من <code>strings.Builder</code> لتجنب نسخة مكررة واحدة غير ضرورية.</p>
<p>منذ Go 1.18، أُضيفت الدالة <code>Clone</code> إلى الحزمة القياسية <code>strings</code>. وقد أصبحت أفضل طريقة لإنجاز هذه المهمة.</p>
<h2 id="تسريب-شكلي-للذاكرة-ناتج-عن-الشرائح-الجزئية">تسريب شكلي للذاكرة ناتج عن الشرائح الجزئية</h2>
<p>على غرار النصوص الجزئية، قد تسبب الشرائح الجزئية أيضًا تسريبًا شكليًا للذاكرة. في الشيفرة التالية، بعد استدعاء الدالة <code>g</code>، ستُفقد معظم الذاكرة التي تشغلها كتلة الذاكرة المستضيفة لعناصر <code>s1</code> (إن لم تعد هناك قيم أخرى تشير إلى كتلة الذاكرة).</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> s0 []<span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">(s1 []<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-comment">// افترض أن طول s1 أكبر بكثير من 30.</span>
	s0 = s1[<span class="hljs-built_in">len</span>(s1)<span class="hljs-number">-30</span>:]
}
</code></pre>
<p>إذا أردنا تجنب التسريب الشكلي للذاكرة، يجب علينا نسخ العناصر الثلاثين الخاصة بـ <code>s0</code>، بحيث لا تمنع حيوية <code>s0</code> كتلة الذاكرة المستضيفة لعناصر <code>s1</code> من أن تُجمع.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span><span class="hljs-params">(s1 []<span class="hljs-type">int</span>)</span></span> {
	s0 = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">30</span>)
	<span class="hljs-built_in">copy</span>(s0, s1[<span class="hljs-built_in">len</span>(s1)<span class="hljs-number">-30</span>:])
	<span class="hljs-comment">// الآن، يمكن جمع كتلة الذاكرة المستضيفة</span>
	<span class="hljs-comment">// لعناصر s1 إن لم تكن هناك قيم أخرى</span>
	<span class="hljs-comment">// تشير إلى كتلة الذاكرة.</span>
}
</code></pre>
<h2 id="تسريب-شكلي-للذاكرة-ناتج-عن-عدم-تصفير-المؤشرات-في-عناصر-الشريحة-المفقودة">تسريب شكلي للذاكرة ناتج عن عدم تصفير المؤشرات في عناصر الشريحة المفقودة</h2>
<p>في الشيفرة التالية، بعد استدعاء الدالة <code>h</code>، ستُفقد كتلة الذاكرة المخصصة للعنصرين الأول والأخير من الشريحة <code>s</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">h</span><span class="hljs-params">()</span></span> []*<span class="hljs-type">int</span> {
	s := []*<span class="hljs-type">int</span>{<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)}
	<span class="hljs-comment">// افعل شيئًا ما مع s ...</span>

	<span class="hljs-keyword">return</span> s[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>:<span class="hljs-number">3</span>]
}
</code></pre>
<p>طالما أن الشريحة المُرجَعة لا تزال حية، فإنها ستمنع جمع أي عنصر من عناصر <code>s</code>، وهذا بدوره يمنع جمع كتلتي الذاكرة المخصصتين لقيمتي <code>int</code> المشار إليهما بواسطة العنصرين الأول والأخير من <code>s</code>.</p>
<p>إذا أردنا تجنب هذا التسريب الشكلي للذاكرة، يجب علينا تصفير المؤشرات المخزنة في العناصر المفقودة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">h</span><span class="hljs-params">()</span></span> []*<span class="hljs-type">int</span> {
	s := []*<span class="hljs-type">int</span>{<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)}
	<span class="hljs-comment">// افعل شيئًا ما مع s ...</span>

	<span class="hljs-comment">// صفّر قيم المؤشرات.</span>
	s[<span class="hljs-number">0</span>], s[<span class="hljs-built_in">len</span>(s)<span class="hljs-number">-1</span>] = <span class="hljs-literal">nil</span>, <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">return</span> s[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>:<span class="hljs-number">3</span>]
}
</code></pre>
<p>غالبًا ما نحتاج إلى تصفير المؤشرات لبعض عناصر الشريحة القديمة في <a href="/article/fundamentals/container#slice-manipulations">عمليات حذف عناصر الشريحة</a>.</p>
<h2 id="تسريب-حقيقي-للذاكرة-ناتج-عن-goroutines-المعلقة">تسريب حقيقي للذاكرة ناتج عن goroutines المعلّقة</h2>
<p>أحيانًا، قد تبقى بعض الـ goroutines في برنامج Go في حالة حجب إلى الأبد. تُسمى هذه الـ goroutines بـ goroutines المعلّقة. لن يقتل وقت تشغيل Go الـ goroutines المعلّقة، لذا فإن الموارد المخصصة لـ (وكتل الذاكرة المشار إليها بواسطة) الـ goroutines المعلّقة لن تُجمع أبدًا كنفايات.</p>
<p>هناك سببان لعدم قتل وقت تشغيل Go للـ goroutines المعلّقة. الأول أنه يصعب أحيانًا على وقت تشغيل Go الحكم على ما إذا كانت goroutine محجوبة ستبقى محجوبة إلى الأبد أم لا. والآخر أننا نعلّق goroutine عن قصد أحيانًا. على سبيل المثال، قد ندع أحيانًا الـ goroutine الرئيسية لبرنامج Go معلّقة لتجنب خروج البرنامج.</p>
<p>يجب علينا تجنب الـ goroutines المعلّقة الناتجة عن بعض الأخطاء المنطقية في تصميم الشيفرة.</p>
<h2 id="تسريب-حقيقي-للذاكرة-ناتج-عن-عدم-إيقاف-قيم-timeticker-التي-لم-تعد-مستخدمة">تسريب حقيقي للذاكرة ناتج عن عدم إيقاف قيم <code>time.Ticker</code> التي لم تعد مستخدمة</h2>
<p>عندما لا تُستخدم قيمة <code>time.Timer</code> بعد الآن، ستُجمع كنفايات بعد مدة. لكن هذا لا ينطبق على قيمة <code>time.Ticker</code>. يجب علينا إيقاف قيمة <code>time.Ticker</code> عندما لا تُستخدم بعد الآن.</p>
<h2 id="تسريب-حقيقي-للذاكرة-ناتج-عن-الاستخدام-غير-السليم-للمنهيات-finalizers">تسريب حقيقي للذاكرة ناتج عن الاستخدام غير السليم للمُنهيات (finalizers)</h2>
<p>قد يؤدي تعيين مُنهي (finalizer) لقيمة هي عضو في مجموعة مراجع دورية إلى <a href="https://golang.org/pkg/runtime/#SetFinalizer">منع جمع كل كتل الذاكرة المخصصة لمجموعة المراجع الدورية من أن تُجمع</a>. هذا تسريب حقيقي للذاكرة، وليس شكليًا.</p>
<p>على سبيل المثال، بعد استدعاء الدالة التالية وخروجها، لا تُضمن كتل الذاكرة المخصصة لـ <code>x</code> و <code>y</code> أن تُجمع كنفايات في عمليات جمع النفايات المستقبلية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">memoryLeaking</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
		v [<span class="hljs-number">1</span>&lt;&lt;<span class="hljs-number">20</span>]<span class="hljs-type">int</span>
		t *T
	}

	<span class="hljs-keyword">var</span> finalizer = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(t *T)</span></span> {
		 fmt.Println(<span class="hljs-string">&quot;finalizer called&quot;</span>)
	}

	<span class="hljs-keyword">var</span> x, y T

	<span class="hljs-comment">// استدعاء SetFinalizer يجعل x يهرب إلى الكومة.</span>
	runtime.SetFinalizer(&amp;x, finalizer)

	<span class="hljs-comment">// السطر التالي يشكّل مجموعة مراجع</span>
	<span class="hljs-comment">// دورية بعضوين، هما x و y.</span>
	<span class="hljs-comment">// هذا يجعل x و y غير قابلين للجمع.</span>
	x.t, y.t = &amp;y, &amp;x <span class="hljs-comment">// y يهرب أيضًا إلى الكومة.</span>
}
</code></pre>
<p>لذا، يرجى تجنب تعيين المُنهيات لقيم في مجموعة مراجع دورية.</p>
<p>بالمناسبة، <a href="/article/fundamentals/unofficial-faq#finalizers">يجب ألا نستخدم المُنهيات كمدمّرات للكائنات</a>.</p>
<h2 id="تسريب-شكلي-للموارد-ناتج-عن-تأجيل-استدعاءات-الدوال">تسريب شكلي للموارد ناتج عن تأجيل استدعاءات الدوال</h2>
<p>يرجى قراءة <a href="/article/fundamentals/defer-more#kind-of-resource-leaking">هذا المقال</a> للتفاصيل.</p>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
