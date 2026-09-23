const s="444-first-look-of-custom-generics",n="generics",a="نظرة أولى على الأجناس العامة المخصّصة",p=[{depth:2,id:"مثال-على-نوع-عام",text:"مثال على نوع عام"},{depth:2,id:"مثال-على-طريقة-لنوع-عام",text:"مثال على طريقة لنوع عام"},{depth:2,id:"الأسماء-المستعارة-للأنواع-العامة",text:"الأسماء المستعارة للأنواع العامة"},{depth:2,id:"مثال-على-دالة-عامة",text:"مثال على دالة عامة"},{depth:2,id:"يمكن-النظر-إلى-الدوال-العامة-على-أنها-صيغ-مبسطة-لطرق-الأنواع-العامة",text:"يمكن النظر إلى الدوال العامة على أنها صيغ مبسّطة لطرق الأنواع العامة"}],l=`<p>في عالم الأجناس العامة المخصّصة (custom generics)، يمكن تعريف نوع كنوع عام، ويمكن تعريف دالة كدالة عامة. بالإضافة إلى ذلك، الأنواع العامة هي أنواع معرّفة، لذا قد تملك طرقاً.</p>
<p>يحتوي تعريف نوع عام أو دالة عامة أو طريقة لنوع عام على جزء قائمة وسائط النوع (type parameter list)، وهو الفرق الرئيسي عن تعريف نوع أو دالة أو طريقة عادية.</p>
<h2 id="مثال-على-نوع-عام">مثال على نوع عام</h2>
<p>أولاً، لنطّلع على مثال يوضّح شكل الأنواع العامة. قد لا يكون مثالاً مثالياً، لكنه يُظهر فائدة الأنواع العامة المخصّصة.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> Lockable[T any] <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data T
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n Lockable[<span class="hljs-type">uint32</span>]
	n.Lock()
	n.Data++
	n.Unlock()

	<span class="hljs-keyword">var</span> f Lockable[<span class="hljs-type">float64</span>]
	f.Lock()
	f.Data += <span class="hljs-number">1.23</span>
	f.Unlock()

	<span class="hljs-keyword">var</span> b Lockable[<span class="hljs-type">bool</span>]
	b.Lock()
	b.Data = !b.Data
	b.Unlock()

	<span class="hljs-keyword">var</span> bs Lockable[[]<span class="hljs-type">byte</span>]
	bs.Lock()
	bs.Data = <span class="hljs-built_in">append</span>(bs.Data, <span class="hljs-string">&quot;Go&quot;</span>...)
	bs.Unlock()
}
</code></pre>
<p>في المثال أعلاه، <code>Lockable</code> نوع عام. مقارنةً بالأنواع غير العامة، يوجد جزء إضافي، هو قائمة وسائط النوع، في تعريف النوع العام (أو مواصفته، بتعبير أدق). هنا، قائمة وسائط النوع للنوع العام <code>Lockable</code> هي <code>[T any]</code>.</p>
<p>قد تحتوي قائمة وسائط النوع على تعريف واحد أو أكثر لوسائط النوع، محاطة بأقواس مربعة ومفصولة بفواصل. يتكوّن كل تعريف وسيط من اسم وسيط نوع وقيد (نوع). في المثال أعلاه، <code>T</code> هو اسم وسيط النوع و<code>any</code> هو قيد <code>T</code>.</p>
<p>يرجى ملاحظة أن <code>any</code> معرّف مُعلن مسبقاً جديد أُدخل في Go 1.18. وهو اسم مستعار لنوع الواجهة الفارغ <code>interface{}</code>. ينبغي أن نعلم أن جميع الأنواع تطبّق نوع الواجهة الفارغ.</p>
<p><em>(ملاحظة: عموماً، لا تقول كتب Go 101 إن الاسم المستعار للنوع نوع. إنها تقول فقط إن الاسم المستعار للنوع يدل على نوع. لكن للتبسيط، كثيراً ما يقول كتاب Go Generics 101 إن <code>any</code> نوع.)</em></p>
<p>يمكننا النظر إلى القيود على أنها أنواع للأنواع (وسائط النوع). جميع قيود الأنواع هي في الواقع أنواع واجهات. القيود هي جوهر الأجناس العامة المخصّصة وستُشرح بالتفصيل في الفصل التالي.</p>
<p><code>T</code> يدل على نوع وسيط نوع. يبدأ نطاقه بعد اسم النوع العام المعرّف وينتهي عند نهاية مواصفة النوع العام. وهنا يُستخدم كنوع للحقل <code>Data</code>.</p>
<p>منذ Go 1.18، تنقسم أنواع القيم إلى فئتين:</p>
<ol>
<li>نوع وسيط النوع؛</li>
<li>الأنواع العادية.</li>
</ol>
<p>قبل Go 1.18، كانت جميع أنواع القيم أنواعاً عادية.</p>
<p>النوع العام هو <a href="/article/fundamentals/type-system-overview#type-definition">نوع معرّف</a>. يجب تجسيده لاستخدامه كنوع قيمة. يُسمّى الترميز <code>Lockable[uint32]</code> نوعاً مُجسَّداً (للنوع العام <code>Lockable</code>). في هذا الترميز، يُسمّى <code>[uint32]</code> قائمة معطيات النوع ويُسمّى <code>uint32</code> معطى نوع، ويُمرَّر إلى وسيط النوع <code>T</code> المقابل. هذا يعني أن نوع الحقل <code>Data</code> للنوع المُجسَّد <code>Lockable[uint32]</code> هو <code>uint32</code>.</p>
<p>يجب أن يطبّق معطى النوع قيد وسيط النوع المقابل له. القيد <code>any</code> هو أكثر القيود تسامحاً، ويمكن تمرير أي نوع قيمة إلى وسيط النوع <code>T</code>. معطيات النوع الأخرى المستخدمة في المثال أعلاه هي: <code>float64</code> و<code>bool</code> و<code>[]byte</code>.</p>
<p>كل نوع مُجسَّد هو <a href="/article/fundamentals/type-system-overview#named-type">نوع مسمّى</a> ونوع عادي. مثلاً، <code>Lockable[uint32]</code> و<code>Lockable[[]byte]</code> كلاهما نوعان مسمّيان.</p>
<p>يُظهر المثال أعلاه كيف تتجنّب الأجناس العامة المخصّصة تكرار الشيفرة في تعريفات الأنواع. بدون الأجناس العامة المخصّصة، يلزم تعريف عدة أنواع بنى، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> LockableUint32 <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data <span class="hljs-type">uint32</span>
}

<span class="hljs-keyword">type</span> LockableFloat64 <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data <span class="hljs-type">float64</span>
}

<span class="hljs-keyword">type</span> LockableBool <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data <span class="hljs-type">bool</span>
}

<span class="hljs-keyword">type</span> LockableBytes <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data []<span class="hljs-type">byte</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n LockableUint32
	n.Lock()
	n.Data++
	n.Unlock()

	<span class="hljs-keyword">var</span> f LockableFloat64
	f.Lock()
	f.Data += <span class="hljs-number">1.23</span>
	f.Unlock()

	<span class="hljs-keyword">var</span> b LockableBool
	b.Lock()
	b.Data = !b.Data
	b.Unlock()

	<span class="hljs-keyword">var</span> bs LockableBytes
	bs.Lock()
	bs.Data = <span class="hljs-built_in">append</span>(bs.Data, <span class="hljs-string">&quot;Go&quot;</span>...)
	bs.Unlock()
}
</code></pre>
<p>تحتوي الشيفرة غير العامة على تكرارات كثيرة، يمكن تجنّبها باستخدام النوع العام الموضّح أعلاه.</p>
<h2 id="مثال-على-طريقة-لنوع-عام">مثال على طريقة لنوع عام</h2>
<p>قد لا يُعجب بعض الناس بتطبيق النوع العام أعلاه. بل يفضّلون استخدام تطبيق مختلف كما تُظهر الشيفرة التالية. مقارنةً بتطبيق <code>Lockable</code> في القسم السابق، يُخفي التطبيق الجديد حقول البنية عن مستخدمي الحزمة الخارجيين للنوع العام.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> Lockable[T any] <span class="hljs-keyword">struct</span> {
	mu sync.Mutex
	data T
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(l *Lockable[T])</span></span> Do(f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(*T)</span></span>) {
	l.mu.Lock()
	<span class="hljs-keyword">defer</span> l.mu.Unlock()
	f(&amp;l.data)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> n Lockable[<span class="hljs-type">uint32</span>]
	n.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v *<span class="hljs-type">uint32</span>)</span></span> {
		*v++
	})

	<span class="hljs-keyword">var</span> f Lockable[<span class="hljs-type">float64</span>]
	f.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v *<span class="hljs-type">float64</span>)</span></span> {
		*v += <span class="hljs-number">1.23</span>
	})

	<span class="hljs-keyword">var</span> b Lockable[<span class="hljs-type">bool</span>]
	b.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v *<span class="hljs-type">bool</span>)</span></span> {
		*v = !*v
	})

	<span class="hljs-keyword">var</span> bs Lockable[[]<span class="hljs-type">byte</span>]
	bs.Do(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v *[]<span class="hljs-type">byte</span>)</span></span> {
		*v = <span class="hljs-built_in">append</span>(*v, <span class="hljs-string">&quot;Go&quot;</span>...)
	})
}
</code></pre>
<p>في الشيفرة أعلاه، عُرّفت طريقة <code>Do</code> للنوع الأساسي العام <code>Lockable</code>. هنا، نوع المستقبِل هو نوع مؤشر، ونوعه الأساسي هو النوع العام <code>Lockable</code>. على خلاف تعريفات الطرق للأنواع الأساسية العادية، يوجد جزء قائمة وسائط نوع يلي اسم النوع العام للمستقبِل <code>Lockable</code> في جزء المستقبِل. هنا، قائمة وسائط النوع هي <code>[T]</code>.</p>
<p>قائمة وسائط النوع في تعريف طريقة لنوع أساسي عام هي في الواقع تكرار لقائمة وسائط النوع المحدّدة في مواصفة النوع الأساسي العام للمستقبِل. ولجعل الشيفرة نظيفة، تُحذف قيود وسائط النوع (ويجب حذفها) من القائمة. لهذا السبب قائمة وسائط النوع هنا هي <code>[T]</code> بدلاً من <code>[T any]</code>.</p>
<p>هنا، يُستخدم <code>T</code> في نوع معطى قيمة، <code>func(*T)</code>.</p>
<ul>
<li>نوع طريقتها Do للنوع المُجسَّد Lockable[uint32] هو func(f func(*uint32)) .</li>
<li>نوع طريقتها Do للنوع المُجسَّد Lockable[float64] هو func(f func(*float64)) .</li>
<li>نوع طريقتها Do للنوع المُجسَّد Lockable[bool] هو func(f func(*bool)) .</li>
<li>نوع طريقتها Do للنوع المُجسَّد Lockable[[]byte] هو func(f func(*[]byte)) .</li>
</ul>
<p>يرجى ملاحظة أن أسماء وسائط النوع المستخدمة في تعريف طريقة لنوع أساسي عام ليس مطلوباً أن تكون مطابقة للأسماء المقابلة المستخدمة في مواصفة النوع العام. مثلاً، تعريف الطريقة أعلاه مكافئ للتعريف المُعاد كتابته التالي.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(l *Lockable[Foo])</span></span> Do(f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(*Foo)</span></span>) {
	...
}
</code></pre>
<p>مع ذلك، من الممارسات السيئة عدم إبقاء أسماء وسائط النوع المقابلة متطابقة.</p>
<p>بالمناسبة، قد يكون اسم وسيط النوع حتى المعرّف الفارغ <code>_</code> إذا لم يُستخدم (وهذا صحيح أيضاً بالنسبة لوسائط النوع في تعريفات الأنواع والدوال العامة). مثلاً،</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(l *Lockable[_])</span></span> DoNothing() {
}
</code></pre>
<h2 id="الأسماء-المستعارة-للأنواع-العامة">الأسماء المستعارة للأنواع العامة</h2>
<p>الأسماء المستعارة للأنواع العامة مدعومة منذ Go 1.24.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> TreeMap[K comparable, E any] <span class="hljs-keyword">struct</span> {
	<span class="hljs-comment">// ... حقول غير مُصدَّرة</span>
}

<span class="hljs-comment">// عدة أسماء مستعارة لأنواع عامة:</span>
<span class="hljs-keyword">type</span> TreeSet[K comparable] = TreeMap[K, <span class="hljs-keyword">struct</span>{}]
<span class="hljs-keyword">type</span> TreeMapWithIntKey[E any] = TreeMap[<span class="hljs-type">int</span>, E]
<span class="hljs-keyword">type</span> TreeMapWithStringKey[E any] = TreeMap[<span class="hljs-type">string</span>, E]
</code></pre>
<h2 id="مثال-على-دالة-عامة">مثال على دالة عامة</h2>
<p>الآن، لنطّلع على مثال لكيفية تعريف الدوال (غير الطرقية) العامة واستخدامها.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-comment">// تتحقق NoDiff مما إذا كانت مجموعة</span>
<span class="hljs-comment">// من القيم متطابقة كلها أم لا.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">NoDiff</span>[<span class="hljs-title">V</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(vs ...V)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
	}

	v := vs[<span class="hljs-number">0</span>]
	<span class="hljs-keyword">for</span> _, x := <span class="hljs-keyword">range</span> vs[<span class="hljs-number">1</span>:] {
		<span class="hljs-keyword">if</span> v != x {
			<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
		}
	}
	<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> NoDiffString = NoDiff[<span class="hljs-type">string</span>]
	<span class="hljs-built_in">println</span>(NoDiff(<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>)) <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(NoDiffString(<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;go&quot;</span>)) <span class="hljs-comment">// false</span>

	<span class="hljs-built_in">println</span>(NoDiff(<span class="hljs-number">123</span>, <span class="hljs-number">123</span>, <span class="hljs-number">123</span>, <span class="hljs-number">123</span>)) <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(NoDiff[<span class="hljs-type">int</span>](<span class="hljs-number">123</span>, <span class="hljs-number">123</span>, <span class="hljs-number">789</span>)) <span class="hljs-comment">// false</span>

	<span class="hljs-keyword">type</span> A = [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>
	<span class="hljs-built_in">println</span>(NoDiff(A{}, A{}, A{}))     <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(NoDiff(A{}, A{}, A{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>})) <span class="hljs-comment">// false</span>

	<span class="hljs-built_in">println</span>(NoDiff(<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)))           <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(NoDiff(<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>), <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>))) <span class="hljs-comment">// false</span>

	<span class="hljs-built_in">println</span>(NoDiff[<span class="hljs-type">bool</span>]())   <span class="hljs-comment">// true</span>

	<span class="hljs-comment">// _ = NoDiff() // خطأ: لا يمكن استنتاج V</span>

	<span class="hljs-comment">// خطأ: *** لا تطبّق comparable</span>
	<span class="hljs-comment">// _ = NoDiff([]int{}, []int{})</span>
	<span class="hljs-comment">// _ = NoDiff(map[string]int{})</span>
	<span class="hljs-comment">// _ = NoDiff(any(1), any(1))</span>
}
</code></pre>
<p>في المثال أعلاه، <code>NoDiff</code> دالة عامة. على خلاف الدوال غير العامة، وبشكل مشابه للأنواع العامة، يوجد جزء إضافي، هو قائمة وسائط النوع، في تعريف الدالة العامة. هنا، قائمة وسائط النوع للدالة العامة <code>NoDiff</code> هي <code>[V comparable]</code>، حيث <code>V</code> اسم وسيط النوع و<code>comparable</code> قيد <code>V</code>.</p>
<p><code>comparable</code> معرّف مُعلن مسبقاً جديد أُدخل في Go 1.18. وهو يدل على واجهة تطبّقها جميع الأنواع القابلة للمقارنة. وسيُشرح بمزيد من التفاصيل في الفصل التالي.</p>
<p>هنا، يُستخدم وسيط النوع <code>V</code> كنوع للوسيط (القيمة) المتغير.</p>
<p>الترميزات <code>NoDiff[string]</code> و<code>NoDiff[int]</code> و<code>NoDiff[bool]</code> تُسمّى دوالاً مُجسَّدة (للدالة العامة <code>NoDiff</code>). وبشكل مشابه للأنواع المُجسَّدة، تُسمّى <code>[string]</code> و<code>[int]</code> و<code>[bool]</code> في هذه الترميزات قوائم معطيات النوع. وفي هذه القوائم، تُسمّى <code>string</code> و<code>int</code> و<code>bool</code> معطيات نوع، وكلها تُمرَّر إلى وسيط النوع <code>V</code>.</p>
<p>يمكن حذف قائمة معطيات النوع بالكامل من تعبير دالة مُجسَّدة إذا أمكن استنتاج جميع معطيات النوع من معطيات القيم. لهذا السبب لا تحتوي بعض الاستدعاءات للدالة العامة <code>NoDiff</code> على قوائم معطيات نوع في المثال أعلاه.</p>
<ul>
<li>في الاستدعاء NoDiff(&quot;Go&quot;, &quot;Go&quot;, &quot;Go&quot;) ، يُستنتج معطى النوع على أنه string ، وهو النوع الافتراضي لمعطيات القيم.</li>
<li>في الاستدعاء NoDiff(123, 123, 123, 123) ، يُستنتج معطى النوع على أنه int ، وهو النوع الافتراضي لمعطيات القيم.</li>
<li>في الاستدعاءين اللذين معطيات قيمهما A{} و A{1, 2} ، يُستنتج معطى النوع على أنه [2]int ، وهو نوع معطيات القيم.</li>
<li>في الاستدعاءين اللذين معطى قيمتهما new(int) ، يُستنتج معطى النوع على أنه *int ، وهو نوع معطيات القيم.</li>
</ul>
<p>يرجى ملاحظة أن جميع معطيات النوع هذه تطبّق الواجهة <code>comparable</code>. لا يمكن تمرير الأنواع غير القابلة للمقارنة، مثل <code>[]int</code> و<code>map[string]int</code>، كمعطيات نوع في استدعاءات الدالة العامة <code>NoDiff</code>. ويرجى ملاحظة أنه على الرغم من أن <code>any</code> نوع (قيمة) قابل للمقارنة، فإنه لا يطبّق <code>comparable</code>، لذا فهو أيضاً ليس معطى نوع مؤهلاً. سيُتحدَّث عن هذا بالتفصيل في الفصل التالي.</p>
<p>يُظهر المثال أعلاه كيف تتجنّب الأجناس العامة تكرار الشيفرة في تعريفات الدوال. بدون الأجناس العامة المخصّصة، نحتاج إلى تعريف دالة لكل معطى نوع مستخدم في المثال. وستكون أجسام تعريفات الدوال هذه متطابقة تقريباً.</p>
<h2 id="يمكن-النظر-إلى-الدوال-العامة-على-أنها-صيغ-مبسطة-لطرق-الأنواع-العامة">يمكن النظر إلى الدوال العامة على أنها صيغ مبسّطة لطرق الأنواع العامة</h2>
<p>يمكن النظر إلى الدالة العامة المعروضة في القسم أعلاه على أنها صيغة مبسّطة لطريقة لنوع عام، كما تُظهر الشيفرة التالية.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> NoDiff[V comparable] <span class="hljs-keyword">struct</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(nd NoDiff[V])</span></span> Do(vs ...V) <span class="hljs-type">bool</span> {
	... <span class="hljs-comment">// نفس جسم الدالة العامة أعلاه</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> NoDiffString = NoDiff[<span class="hljs-type">string</span>]{}.Do
	<span class="hljs-built_in">println</span>(NoDiffString(<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;go&quot;</span>)) <span class="hljs-comment">// false</span>

	<span class="hljs-built_in">println</span>(NoDiff[<span class="hljs-type">int</span>]{}.Do(<span class="hljs-number">123</span>, <span class="hljs-number">123</span>, <span class="hljs-number">789</span>)) <span class="hljs-comment">// false</span>

	<span class="hljs-built_in">println</span>(NoDiff[*<span class="hljs-type">int</span>]{}.Do(<span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>))) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>في الشيفرة أعلاه، <code>NoDiff[string]{}.Do</code> و<code>NoDiff[int]{}.Do</code> و<code>NoDiff[*int]{}.Do</code> ثلاث قيم طرق لأنواع مُجسَّدة مختلفة.</p>
<p>يمكننا النظر إلى النوع العام على أنه فضاء وسائط نوع، وإلى جميع طرقه على أنها دوال تشترك في فضاء وسائط النوع نفسه.</p>
<p>لتبسيط الأوصاف، تُسمّى طرق الأنواع العامة أحياناً دوال عامة أيضاً في هذا الكتاب.</p>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
