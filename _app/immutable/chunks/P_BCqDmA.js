const s="memory-layout",n="fundamentals",a="تخطيط الذاكرة",p=[{depth:2,id:"ضمانات-محاذاة-الأنواع-في-go",text:"ضمانات محاذاة الأنواع في Go"},{depth:2,id:"أحجام-الأنواع-وحشو-البنية",text:"أحجام الأنواع وحشو البنية"},{depth:2,id:"شرط-المحاذاة-للعمليات-الذرية-على-الكلمات-64-بت",text:"شرط المحاذاة للعمليات الذرية على الكلمات 64 بت"}],c=`<p>ستقدّم هذه المقالة ضمانات محاذاة الأنواع وأحجامها في Go. ومن الضروري معرفة هذه الضمانات لتقدير أحجام أنواع البنية والاستخدام الصحيح لدوال 64 بت في الحزمة القياسية <code>sync/atomic</code>.</p>
<p>Go لغة من عائلة C، لذا فإن كثيرًا من المفاهيم التي تتناولها هذه المقالة مشتركة مع لغة C.</p>
<h2 id="ضمانات-محاذاة-الأنواع-في-go">ضمانات محاذاة الأنواع في Go</h2>
<p>للانتفاع الكامل بتعليمات CPU والحصول على أفضل أداء، يجب أن تكون العناوين (البدائية) لكتل الذاكرة المخصّصة لقيم نوع محدَّد محاذاةً عند مضاعفات عدد صحيح N، وعندئذٍ تُسمّى N ضمان محاذاة عنوان القيمة لذلك النوع، أو ببساطة ضمان المحاذاة للنوع. ويمكننا أيضًا القول إن عناوين القيم القابلة للعنونة من ذلك النوع مضمونة بأن تكون محاذاة على N بايت.</p>
<p>في الواقع، لكل نوع ضمانا محاذاة: أحدهما عندما يُستخدم كنوع حقل في أنواع (بنى) أخرى، والآخر في الحالات الأخرى (عند استخدامه في تعريف متغيّر، أو كنوع عنصر مصفوفة، وما إلى ذلك). ونسمّي الأول ضمان محاذاة الحقل لذلك النوع، ونسمّي الثاني ضمان المحاذاة العام لذلك النوع.</p>
<p>بالنسبة إلى نوع <code>T</code>، يمكننا استدعاء <code>unsafe.Alignof(t)</code> للحصول على ضمان محاذاته العام، حيث <code>t</code> قيمة غير حقلية من النوع <code>T</code>، واستدعاء <code>unsafe.Alignof(x.t)</code> للحصول على ضمان محاذاة الحقل، حيث <code>x</code> قيمة بنية و<code>t</code> قيمة حقل من النوع <code>T</code>.</p>
<p>تُقيَّم الاستدعاءات إلى الدوال في الحزمة القياسية <code>unsafe</code> دائمًا في وقت التصريف.</p>
<p>في وقت التشغيل، بالنسبة إلى قيمة <code>t</code> من النوع <code>T</code>، يمكننا استدعاء <code>reflect.TypeOf(t).Align()</code> للحصول على ضمان المحاذاة العام للنوع <code>T</code>، واستدعاء <code>reflect.TypeOf(t).FieldAlign()</code> للحصول على ضمان محاذاة الحقل للنوع <code>T</code>.</p>
<p>بالنسبة إلى مصرِّف Go القياسي الحالي (v1.25.n)، فإن ضمان محاذاة الحقل وضمان المحاذاة العام لنوع ما متساويان دائمًا. أما بالنسبة إلى مصرِّف gccgo فهذه العبارة غير صحيحة.</p>
<p>لا تذكر مواصفة Go سوى <a href="https://golang.org/ref/spec#Size_and_alignment_guarantees">القليل عن ضمانات محاذاة الأنواع</a>:</p>
<blockquote>
<p>خصائص المحاذاة الدنيا التالية مضمونة:</p>
<ol>
<li>بالنسبة إلى متغيّر <code>x</code> من أي نوع: قيمة <code>unsafe.Alignof(x)</code> لا تقل عن <code>1</code>.</li>
<li>بالنسبة إلى متغيّر <code>x</code> من نوع بنية: قيمة <code>unsafe.Alignof(x)</code> هي الأكبر بين جميع قيم <code>unsafe.Alignof(x.f)</code> لكل حقل <code>f</code> من <code>x</code>، لكن لا تقل عن <code>1</code>.</li>
<li>بالنسبة إلى متغيّر <code>x</code> من نوع مصفوفة: قيمة <code>unsafe.Alignof(x)</code> هي نفس محاذاة متغيّر من نوع عنصر المصفوفة.</li>
</ol>
</blockquote>
<p>إذن، لا تحدد مواصفة Go ضمانات المحاذاة الدقيقة لأي نوع، بل تحدد فقط بعض المتطلبات الدنيا.</p>
<p>بالنسبة إلى المصرِّف نفسه، قد تختلف ضمانات محاذاة الأنواع الدقيقة بين معمارية وأخرى وبين إصدار وآخر من المصرِّف. وبالنسبة إلى الإصدار الحالي (v1.25.n) من مصرِّف Go القياسي، فإن ضمانات المحاذاة مدرجة هنا.</p>
<pre><code class="language-go">
النوع                     ضمان المحاذاة
------                    ------
<span class="hljs-type">bool</span>, <span class="hljs-type">uint8</span>, <span class="hljs-type">int8</span>         <span class="hljs-number">1</span>
<span class="hljs-type">uint16</span>, <span class="hljs-type">int16</span>             <span class="hljs-number">2</span>
<span class="hljs-type">uint32</span>, <span class="hljs-type">int32</span>             <span class="hljs-number">4</span>
<span class="hljs-type">float32</span>, <span class="hljs-type">complex64</span>        <span class="hljs-number">4</span>
المصفوفات                 تعتمد على أنواع العناصر
البنى                     تعتمد على أنواع الحقول
أنواع أخرى                حجم كلمة أصلية
</code></pre>
<p>هنا، حجم الكلمة الأصلية (أو كلمة الآلة) هو 4 بايت على معماريات 32 بت و8 بايت على معماريات 64 بت.</p>
<p>هذا يعني أنه بالنسبة إلى الإصدار الحالي من مصرِّف Go القياسي، قد يكون ضمان المحاذاة للأنواع الأخرى إما <code>4</code> أو <code>8</code>، حسب معماريات هدف البناء. وهذا صحيح أيضًا بالنسبة إلى gccgo.</p>
<p>عمومًا، لا نحتاج إلى الاهتمام بمحاذاة عناوين القيم في برمجة Go، إلا إذا أردنا تحسين استهلاك الذاكرة، أو كتابة برامج محمولة تستخدم دوال 64 بت من حزمة <code>sync/atomic</code>. يُرجى قراءة القسمين التاليين للتفاصيل.</p>
<h2 id="أحجام-الأنواع-وحشو-البنية">أحجام الأنواع وحشو البنية</h2>
<p>لا تقدّم مواصفة Go سوى <a href="https://golang.org/ref/spec#Size_and_alignment_guarantees">ضمانات حجم النوع</a> التالية:</p>
<pre><code class="language-go">
النوع                   الحجم بالبايتات
------                  ------
<span class="hljs-type">uint8</span>, <span class="hljs-type">int8</span>             <span class="hljs-number">1</span>
<span class="hljs-type">uint16</span>, <span class="hljs-type">int16</span>           <span class="hljs-number">2</span>
<span class="hljs-type">uint32</span>, <span class="hljs-type">int32</span>, <span class="hljs-type">float32</span>  <span class="hljs-number">4</span>
<span class="hljs-type">uint64</span>, <span class="hljs-type">int64</span>           <span class="hljs-number">8</span>
<span class="hljs-type">float64</span>, <span class="hljs-type">complex64</span>      <span class="hljs-number">8</span>
<span class="hljs-type">complex128</span>              <span class="hljs-number">16</span>
<span class="hljs-type">uint</span>, <span class="hljs-type">int</span>               خاص بالتنفيذ،
                        وعادةً <span class="hljs-number">4</span> على معماريات
                        <span class="hljs-number">32</span> بت، و<span class="hljs-number">8</span> على
                        معماريات <span class="hljs-number">64</span> بت.
<span class="hljs-type">uintptr</span>                 خاص بالتنفيذ،
                        وكبير بما يكفي لتخزين
                        البتات غير المفسَّرة
                        لقيمة مؤشر.
</code></pre>
<p>لا تقدّم مواصفة Go ضمانات لحجم القيم بالنسبة إلى أنواع أخرى. والقائمة الكاملة لأحجام الأنواع المختلفة التي يحددها مصرِّف Go القياسي مدرجة في <a href="/article/fundamentals/value-copy-cost#value-sizes">تكاليف نسخ القيم</a>.</p>
<p>يضمن مصرِّف Go القياسي (وgccgo) أن يكون حجم قيم نوع ما مضاعفًا لضمان محاذاة ذلك النوع.</p>
<p>لتلبية قواعد ضمان محاذاة الأنواع المذكورة سابقًا، قد تحشو مصرِّفات Go بعض البايتات بين حقول قيم البنية. وهذا يجعل حجم قيمة نوع البنية ربما ليس مجموعًا بسيطًا لأحجام جميع حقول ذلك النوع.</p>
<p>فيما يلي مثال يوضّح كيف تُحشى البايتات بين حقول البنية. لقد تعلمنا بالفعل أن</p>
<ul>
<li>ضمان المحاذاة وحجم النوع المدمج <code>int8</code> كلاهما بايت واحد.</li>
<li>ضمان المحاذاة وحجم النوع المدمج <code>int16</code> كلاهما بايتان.</li>
<li>حجم النوع المدمج <code>int64</code> هو 8 بايت، وضمان محاذاة النوع <code>int64</code> هو 4 بايت على معماريات 32 بت و8 بايت على معماريات 64 بت.</li>
<li>ضمانا المحاذاة للنوعين <code>T1</code> و<code>T2</code> هما أكبر ضماني محاذاة لحقول كل منهما، أي ضمان محاذاة الحقل <code>int64</code>. لذا فإن ضماني محاذاتهما كلاهما 4 بايت على معماريات 32 بت و8 بايت على معماريات 64 بت.</li>
<li>يجب أن يكون حجم النوعين <code>T1</code> و<code>T2</code> مضاعفًا لضماني محاذاتهما، أي 4N بايت على معماريات 32 بت و8N بايت على معماريات 64 بت.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> T1 <span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">int8</span>

	<span class="hljs-comment">// على معماريات 64 بت، وبهدف جعل الحقل b</span>
	<span class="hljs-comment">// محاذى على 8 بايت، يلزم حشو 7 بايت</span>
	<span class="hljs-comment">// هنا. وعلى معماريات 32 بت، وبهدف جعل</span>
	<span class="hljs-comment">// الحقل b محاذى على 4 بايت، يلزم حشو</span>
	<span class="hljs-comment">// 3 بايت هنا.</span>

	b <span class="hljs-type">int64</span>
	c <span class="hljs-type">int16</span>

	<span class="hljs-comment">// لجعل حجم النوع T1 مضاعفًا لضمان</span>
	<span class="hljs-comment">// محاذاة T1، على معماريات 64 بت</span>
	<span class="hljs-comment">// يلزم حشو 6 بايت هنا، وعلى معماريات</span>
	<span class="hljs-comment">// 32 بت يلزم حشو 2 بايت هنا.</span>
}
<span class="hljs-comment">// حجم T1 هو 24 (= 1 + 7 + 8 + 2 + 6)</span>
<span class="hljs-comment">// بايت على معماريات 64 بت وهو 16</span>
<span class="hljs-comment">// (= 1 + 3 + 8 + 2 + 2) على معماريات 32 بت.</span>

<span class="hljs-keyword">type</span> T2 <span class="hljs-keyword">struct</span> {
	a <span class="hljs-type">int8</span>

	<span class="hljs-comment">// لجعل الحقل c محاذى على 2 بايت، يلزم</span>
	<span class="hljs-comment">// حشو بايت واحد هنا على كلٍّ من معماريات</span>
	<span class="hljs-comment">// 64 بت و32 بت.</span>

	c <span class="hljs-type">int16</span>

	<span class="hljs-comment">// على معماريات 64 بت، وبهدف جعل الحقل b</span>
	<span class="hljs-comment">// محاذى على 8 بايت، يلزم حشو 4 بايت</span>
	<span class="hljs-comment">// هنا. وعلى معماريات 32 بت، فإن الحقل b</span>
	<span class="hljs-comment">// محاذى على 4 بايت بالفعل، لذا لا يلزم</span>
	<span class="hljs-comment">// حشو أي بايتات هنا.</span>

	b <span class="hljs-type">int64</span>
}
<span class="hljs-comment">// حجم T2 هو 16 (= 1 + 1 + 2 + 4 + 8)</span>
<span class="hljs-comment">// بايت على معماريات 64 بت، وهو 12</span>
<span class="hljs-comment">// (= 1 + 1 + 2 + 8) على معماريات 32 بت.</span>
</code></pre>
<p>على الرغم من أن <code>T1</code> و<code>T2</code> لهما المجموعة نفسها من الحقول، فإن حجميهما مختلفان.</p>
<p>من الحقائق المثيرة للاهتمام بشأن مصرِّف Go القياسي أن الحقول ذات الحجم الصفري قد تؤثر أحيانًا على حشو البنية. يُرجى قراءة <a href="/article/fundamentals/unofficial-faq#final-zero-size-field">هذا السؤال في الأسئلة الشائعة غير الرسمية لـ Go</a> للتفاصيل.</p>
<h2 id="شرط-المحاذاة-للعمليات-الذرية-على-الكلمات-64-بت">شرط المحاذاة للعمليات الذرية على الكلمات 64 بت</h2>
<p>الكلمات 64 بت تعني قيم الأنواع التي يكون نوعها الأساسي <code>int64</code> أو <code>uint64</code>.</p>
<p>تذكر مقالة <a href="/article/fundamentals/concurrent-atomic-operation">العمليات الذرية</a> حقيقة مفادها أن العمليات الذرية (atomic operations) ذات 64 بت على كلمة 64 بت تتطلب أن يكون عنوان الكلمة 64 بت محاذى على 8 بايت. وهذه ليست مشكلة بالنسبة إلى معماريات 64 بت الحالية التي يدعمها مصرِّف Go القياسي، لأن الكلمات 64 بت على معماريات 64 بت هذه محاذاة دائمًا على 8 بايت.</p>
<p>ومع ذلك، على معماريات 32 بت، فإن ضمان المحاذاة الذي يقدّمه مصرِّف Go القياسي للكلمات 64 بت هو 4 بايت فقط. والعمليات الذرية ذات 64 بت على كلمة 64 بت غير محاذاة على 8 بايت ستؤدي إلى panic في وقت التشغيل. والأسوأ من ذلك أن دوال 64 بت الذرية غير مدعومة على معماريات CPU القديمة جدًا.</p>
<p>في نهاية <a href="https://golang.org/pkg/sync/atomic/#pkg-note-BUG">وثائق <code>sync/atomic</code></a>، يُذكر:</p>
<blockquote>
<p>على x86-32، تستخدم دوال 64 بت تعليمات غير متوفرة قبل Pentium MMX.
على ARM غير Linux، تستخدم دوال 64 بت تعليمات غير متوفرة قبل نواة ARMv6k.
على كلٍّ من ARM وx86-32، تقع على عاتق المستدعي مسؤولية ترتيب محاذاة 64 بت للكلمات 64 بت التي يُوصل إليها ذريًّا. ويمكن الاعتماد على أن الكلمة الأولى في متغيّر أو في بنية أو مصفوفة أو شريحة مخصّصة محاذاة على 64 بت.</p>
</blockquote>
<p>إذن، الأمور ليست سيئة للغاية لسببين.</p>
<ol>
<li>معماريات CPU القديمة جدًا ليست معماريات سائدة في الوقت الحاضر. وإذا احتاج برنامج إلى إجراء مزامنة للكلمات 64 بت على هذه المعماريات، فهناك <a href="/article/fundamentals/concurrent-synchronization-more">تقنيات مزامنة أخرى</a> للإنقاذ.</li>
<li>على معماريات 32 بت الأخرى غير القديمة جدًا، هناك بعض الطرق لضمان إمكانية الاعتماد على أن بعض الكلمات 64 بت محاذاة على 64 بت.</li>
</ol>
<p>تُوصَف هذه الطرق بأنه يمكن الاعتماد على أن الكلمة الأولى (64 بت) في متغيّر أو في بنية أو مصفوفة أو شريحة مخصّصة محاذاة على 64 بت. فماذا تعني كلمة «مخصّص» (allocated)؟ يمكننا اعتبار القيمة المخصّصة متغيّرًا معرَّفًا، أو قيمة تُرجعها الدالة المدمجة <code>make</code>، أو القيمة التي يشير إليها مؤشر تُرجعه الدالة المدمجة <code>new</code>. وإذا اشتُقّت قيمة شريحة من مصفوفة مخصّصة وكان العنصر الأول في الشريحة هو العنصر الأول في المصفوفة، فيمكن عندئذٍ اعتبار قيمة الشريحة أيضًا قيمة مخصّصة.</p>
<p>الوصف المتعلق بالكلمات 64 بت التي يمكن الاعتماد على أنها محاذاة على 64 بت على معماريات 32 بت متحفّظ بعض الشيء. فهناك المزيد من الكلمات 64 بت التي يمكن الاعتماد على أنها محاذاة على 8 بايت. في الواقع، إذا أمكن الاعتماد على أن العنصر الأول في مصفوفة أو شريحة نوع عنصرها نوع كلمة 64 بت محاذى على 64 بت، فإن جميع العناصر في المصفوفة/الشريحة يمكن أيضًا الوصول إليها ذريًّا. لكن صياغة وصف بسيط وواضح يشمل جميع الكلمات 64 بت التي يمكن الاعتماد على أنها محاذاة على 64 بت على معماريات 32 بت أمر دقيق ومطوَّل بعض الشيء، لذا تكتفي الوثائق الرسمية بوصف متحفّظ.</p>
<p>فيما يلي مثال يسرد بعض الكلمات 64 بت التي يكون الوصول إليها ذريًّا آمنًا أو غير آمن على كلٍّ من معماريات 64 بت و32 بت.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> (
	T1 <span class="hljs-keyword">struct</span> {
		v <span class="hljs-type">uint64</span>
	}

	T2 <span class="hljs-keyword">struct</span> {
		_ <span class="hljs-type">int16</span>
		x T1
		y *T1
	}

	T3 <span class="hljs-keyword">struct</span> {
		_ <span class="hljs-type">int16</span>
		x [<span class="hljs-number">6</span>]<span class="hljs-type">int64</span>
		y *[<span class="hljs-number">6</span>]<span class="hljs-type">int64</span>
	}
)

<span class="hljs-keyword">var</span> a <span class="hljs-type">int64</span>    <span class="hljs-comment">// a آمن</span>
<span class="hljs-keyword">var</span> b T1       <span class="hljs-comment">// b.v آمن</span>
<span class="hljs-keyword">var</span> c [<span class="hljs-number">6</span>]<span class="hljs-type">int64</span> <span class="hljs-comment">// c[0] آمن</span>

<span class="hljs-keyword">var</span> d T2 <span class="hljs-comment">// d.x.v غير آمن</span>
<span class="hljs-keyword">var</span> e T3 <span class="hljs-comment">// e.x[0] غير آمن</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> f <span class="hljs-type">int64</span>           <span class="hljs-comment">// f آمن</span>
	<span class="hljs-keyword">var</span> g = []<span class="hljs-type">int64</span>{<span class="hljs-number">5</span>: <span class="hljs-number">0</span>} <span class="hljs-comment">// g[0] آمن</span>

	<span class="hljs-keyword">var</span> h = e.x[:] <span class="hljs-comment">// h[0] غير آمن</span>

	<span class="hljs-comment">// هنا، كلٌّ من d.y.v وe.y[0] آمن،</span>
	<span class="hljs-comment">// لأن *d.y و*e.y مخصّصان.</span>
	d.y = <span class="hljs-built_in">new</span>(T1)
	e.y = &amp;[<span class="hljs-number">6</span>]<span class="hljs-type">int64</span>{}

	_, _, _ = f, g, h
}

<span class="hljs-comment">// في الواقع، جميع العناصر في c وg وe.y.v</span>
<span class="hljs-comment">// آمنة للوصول إليها ذريًّا، رغم أن وثائق Go</span>
<span class="hljs-comment">// الرسمية لا تقدّم هذه الضمانات أبدًا.</span>
</code></pre>
<p>إذا كان سيُوصل إلى حقل كلمة 64 بت (عادةً الأول) في نوع بنية ذريًّا في الشيفرة، فينبغي أن نستخدم دائمًا قيمًا مخصّصة من نوع البنية لضمان إمكانية الاعتماد دائمًا على أن الحقول التي يُوصل إليها ذريًّا محاذاة على 8 بايت على معماريات 32 بت. وعندما يُستخدم نوع البنية هذا كنوع حقل في نوع بنية آخر، ينبغي ترتيب الحقل ليكون الحقل الأول في نوع البنية الآخر، واستخدام قيم مخصّصة من النوع الآخر دائمًا.</p>
<p>أحيانًا، إذا لم نستطع التأكد مما إذا كان يمكن الوصول إلى كلمة 64 بت ذريًّا أم لا، يمكننا استخدام قيمة من النوع <code>[15]byte</code> لتحديد عنوان الكلمة 64 بت في وقت التشغيل. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> mylib

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;unsafe&quot;</span>
	<span class="hljs-string">&quot;sync/atomic&quot;</span>
)

<span class="hljs-keyword">type</span> Counter <span class="hljs-keyword">struct</span> {
	x [<span class="hljs-number">15</span>]<span class="hljs-type">byte</span> <span class="hljs-comment">// بدلًا من &quot;x uint64&quot;</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> xAddr() *<span class="hljs-type">uint64</span> {
	<span class="hljs-comment">// يجب أن تكون القيمة المُرجَعة محاذاة على 8 بايت.</span>
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">uint64</span>)(unsafe.Pointer(
		(<span class="hljs-type">uintptr</span>(unsafe.Pointer(&amp;c.x)) + <span class="hljs-number">7</span>)/<span class="hljs-number">8</span>*<span class="hljs-number">8</span>))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Add(delta <span class="hljs-type">uint64</span>) {
	p := c.xAddr()
	atomic.AddUint64(p, delta)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(c *Counter)</span></span> Value() <span class="hljs-type">uint64</span> {
	<span class="hljs-keyword">return</span> atomic.LoadUint64(c.xAddr())
}
</code></pre>
<p>باستخدام هذا الحل، يمكن تضمين النوع <code>Counter</code> في أنواع أخرى يحددها المستخدم بحرية وأمان، حتى على معماريات 32 بت. والعيب في هذا الحل هو إهدار سبعة بايتات لكل قيمة من النوع <code>Counter</code> واستخدامه مؤشرات unsafe.</p>
<p>قدّم Go 1.19 طريقة أكثر أناقة لضمان محاذاة 8 بايت لبعض القيم. فقد أضاف Go 1.19 <a href="/article/fundamentals/concurrent-atomic-operation#overview-1.19">عدة أنواع ذرية</a> في الحزمة القياسية <code>sync/atomic</code>. وتشمل هذه الأنواع <code>atomic.Int64</code> و<code>atomic.Uint64</code>، وهما نوعان مضمون أن قيمهما محاذاة على 8 بايت، حتى على معماريات 32 بت. ويمكننا الاستفادة من هذه الحقيقة لجعل بعض الكلمات 64 بت محاذاة دائمًا على 8 بايت على معماريات 32 بت. على سبيل المثال، في الشيفرة التالية، يكون الحقل <code>x</code> في أي قيمة من النوع <code>T</code> محاذى دائمًا على 8 بايت، في جميع الحالات، سواء على معماريات 64 بت أو 32 بت.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	_ [<span class="hljs-number">0</span>]atomic.Int64
	x <span class="hljs-type">int64</span>
}
</code></pre>
`,e={slug:s,group:n,title:a,headings:p,html:c};export{e as default,n as group,p as headings,c as html,s as slug,a as title};
