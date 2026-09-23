const s="777-operations-on-values-of-type-parameter-types",a="generics",n="العمليات على قيم أنواع وسائط الأنواع",l=[{depth:2,id:"يجب-أن-يكون-لكل-قيمة-منمطة-نوع-محدد-وكذلك-القيم-المستخدمة-في-دالة-عامة",text:"يجب أن يكون لكل قيمة مُنمَّطة نوع محدَّد، وكذلك القيم المستخدمة في دالة عامة"},{depth:2,id:"يمكن-إجراء-تأكيد-النوع-على-وسائط-الأنواع",text:"يمكن إجراء تأكيد النوع على وسائط الأنواع"},{depth:2,id:"لا-يجوز-استخدام-وسائط-الأنواع-كأنواع-للثوابت-المسماة-المحلية",text:"لا يجوز استخدام وسائط الأنواع كأنواع للثوابت المسمّاة (المحلية)"},{depth:2,id:"لا-يمكن-استدعاء-دالة-من-وسيط-نوع-إلا-إذا-شاركت-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه",text:"لا يمكن استدعاء دالة من وسيط نوع إلا إذا شاركت جميع الأنواع في مجموعة الأنواع لوسيط النوع النوع الكامن نفسه"},{depth:2,id:"إذا-كان-النوع-t-في-قيمة-حرفية-مركبة-وسيط-نوع-فيجب-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه",text:"إذا كان النوع T في قيمة حرفية مركّبة وسيط نوع، فيجب أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع النوع الكامن نفسه"},{depth:2,id:"تتطلب-عملية-فهرسة-عنصر-ألا-تتضمن-مجموعة-الأنواع-للمعامل-به-الحاوي-خرائط-وغير-خرائط-في-الوقت-نفسه",text:"تتطلب عملية فهرسة عنصر ألا تتضمن مجموعة الأنواع للمعامَل به الحاوي خرائط وغير خرائط في الوقت نفسه"},{depth:2,id:"يتطلب-اشتقاق-شريحة-من-قيمة-من-وسيط-نوع-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه",text:"يتطلب اشتقاق شريحة من قيمة من وسيط نوع أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع النوع الكامن نفسه"},{depth:2,id:"إذا-كان-الحاوي-المكرر-عليه-في-حلقة-for-range-وسيط-نوع-فيجب-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه",text:"إذا كان الحاوي المُكرَّر عليه في حلقة for-range وسيط نوع، فيجب أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع النوع الكامن نفسه"},{depth:2,id:"التحويلات-التي-تتضمن-وسائط-أنواع",text:"التحويلات التي تتضمن وسائط أنواع"},{depth:2,id:"الإسنادات-التي-تتضمن-وسائط-أنواع",text:"الإسنادات التي تتضمن وسائط أنواع"},{depth:2,id:"استدعاءات-الدوال-المعرفة-مسبقا",text:"استدعاءات الدوال المُعرَّفة مسبقاً"},{depth:2,id:"يكون-استدعاء-الدالتين-len-أو-cap-المعرفتين-مسبقا-صالحا-إذا-كان-صالحا-لجميع-الأنواع-في-مجموعة-الأنواع-الخاصة-بالمعطى",text:"يكون استدعاء الدالتين len أو cap المُعرَّفتين مسبقاً صالحاً إذا كان صالحاً لجميع الأنواع في مجموعة الأنواع الخاصة بالمعطى"},{depth:2,id:"لا-توجد-متطلبات-إضافية-لمعطى-استدعاء-الدالة-new-المعرفة-مسبقا",text:"لا توجد متطلبات إضافية لمعطى استدعاء الدالة new المُعرَّفة مسبقاً"},{depth:2,id:"متطلبات-استدعاء-الدالة-make-المعرفة-مسبقا-عندما-يكون-المعطى-الأول-وسيط-نوع",text:"متطلبات استدعاء الدالة make المُعرَّفة مسبقاً عندما يكون المعطى الأول وسيط نوع"},{depth:2,id:"يتطلب-استدعاء-الدالة-delete-المعرفة-مسبقا-أن-يكون-لجميع-الأنواع-في-مجموعة-الأنواع-لمعطاه-الأول-نوع-المفتاح-نفسه",text:"يتطلب استدعاء الدالة delete المُعرَّفة مسبقاً أن يكون لجميع الأنواع في مجموعة الأنواع لمعطاه الأول نوع المفتاح نفسه"},{depth:2,id:"يتطلب-استدعاء-الدالة-close-المعرفة-مسبقا-أن-تكون-جميع-الأنواع-في-مجموعة-الأنواع-لمعطاه-أنواع-قنوات",text:"يتطلب استدعاء الدالة close المُعرَّفة مسبقاً أن تكون جميع الأنواع في مجموعة الأنواع لمعطاه أنواع قنوات"},{depth:2,id:"لا-تقبل-استدعاءات-الدوال-complex-وreal-وimag-المعرفة-مسبقا-معطيات-من-وسائط-الأنواع-الآن",text:"لا تقبل استدعاءات الدوال complex وreal وimag المُعرَّفة مسبقاً معطيات من وسائط الأنواع الآن"},{depth:2,id:"حول-القيود-ذات-مجموعات-الأنواع-الفارغة",text:"حول القيود ذات مجموعات الأنواع الفارغة"}],p=`<p>سيتناول هذا الفصل العمليات التي تكون صالحة على قيم وسائط الأنواع والعمليات التي تكون غير صالحة في أجسام الدوال العامة.</p>
<p>داخل جسم دالة عامة، لا تكون عملية على قيمة من وسيط نوع صالحة إلا إذا كانت صالحة لقيم كل نوع في مجموعة الأنواع (type set) لقيد وسيط النوع. وفي التصميم والتنفيذ الحاليين للأجناس العامة المخصّصة (Go 1.25)، لا ينطبق العكس دائماً. فيجب استيفاء بعض المتطلبات الإضافية لتكون العملية صالحة.</p>
<p>حالياً، توجد قيود كثيرة من هذا القبيل. بعضها مؤقت وقد يُزال من إصدارات Go المستقبلية، وبعضها دائم. القيود المؤقتة سببها أساساً عبء التنفيذ، لذا تحتاج إلى بعض الوقت والجهد لتُزال في النهاية. أما القيود الدائمة فسببها مبادئ تصميم الأجناس العامة المخصّصة.</p>
<p>ستسرد المحتويات التالية من هذا الفصل هذه القيود. وستُسرد أيضاً بعض الحقائق والمفاهيم المتعلقة بها.</p>
<h2 id="يجب-أن-يكون-لكل-قيمة-منمطة-نوع-محدد-وكذلك-القيم-المستخدمة-في-دالة-عامة">يجب أن يكون لكل قيمة مُنمَّطة نوع محدَّد، وكذلك القيم المستخدمة في دالة عامة</h2>
<p>كما ذُكر في فصل سابق، منذ Go 1.18، يمكن تصنيف أنواع القيم في Go إلى فئتين:</p>
<ul>
<li>أنواع وسائط الأنواع: الأنواع المعرَّفة في قوائم وسائط الأنواع.</li>
<li>الأنواع العادية: أنواع القيم غير المعرَّفة في قوائم وسائط الأنواع. وقبل Go 1.18، لم تكن توجد إلا أنواع عادية.</li>
</ul>
<p>لا تُنفَّذ الأجناس العامة المخصّصة في Go كقوالب نصية بسيطة للشيفرة. وهذا فرق جوهري عن توليد الشيفرة. وهناك قاعدة مبدئية في برمجة Go: يجب أن يكون لكل تعبير مُنمَّط نوع محدَّد، وقد يكون نوعاً عادياً أو وسيط نوع.</p>
<p>على سبيل المثال، في مقطع الشيفرة التالي، لا تُصرَّف الدالة <code>dot</code> وحدها، أما الدوال الأخرى فتُصرَّف بشكل صحيح. والأسباب بسيطة:</p>
<ul>
<li>في الدالة foo، نوع x هو T، وهو وسيط نوع. وبالتأكيد، في استخدامات الدالة، قد يُجسَّد x على أنه int أو string، لكن هذا لا يغيّر حقيقة أن نوعه، من وجهة نظر المصرِّفات، وسيط نوع.</li>
<li>في الدالة bar، نوعا x[i] وx[y] كلاهما وسيط نوع، وهو E.</li>
<li>في الدالة win، نوعا x[1] وx[y] كلاهما نوع عادي محدَّد، وهو int.</li>
<li>في الدالة dot، قد يكون نوعا x[1] وx[y] هو int أو string (نوعان عاديان مختلفان)، مع أنهما متطابقان دائماً.</li>
</ul>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> <span class="hljs-title">int</span> | <span class="hljs-title">string</span>]<span class="hljs-params">(x T)</span></span> {
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">interface</span>{} = x <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> []<span class="hljs-title">E</span>, <span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(x T, i, j <span class="hljs-type">int</span>)</span></span> () {
	x[i] = x[j] <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">win</span>[<span class="hljs-title">T</span> ~[2]<span class="hljs-title">int</span> | ~[8]<span class="hljs-title">int</span>]<span class="hljs-params">(x T, i, j <span class="hljs-type">int</span>)</span></span> {
	x[i] = x[j] <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dot</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">int</span> | [2]<span class="hljs-title">string</span>]<span class="hljs-params">(x T, i, j <span class="hljs-type">int</span>)</span></span> {
	x[i] = x[j]      <span class="hljs-comment">// خطأ: عملية غير صالحة</span>
	<span class="hljs-keyword">var</span> _ any = x[i] <span class="hljs-comment">// خطأ: عملية غير صالحة</span>
}
</code></pre>
<p>يُنظر إلى أنواع عناصر النصوص على أنها <code>byte</code>، لذا تُصرَّف الشيفرة التالية،</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ele</span>[<span class="hljs-title">ByteSeq</span> ~<span class="hljs-title">string</span>|~[]<span class="hljs-title">byte</span>]<span class="hljs-params">(x ByteSeq, n <span class="hljs-type">int</span>)</span></span> {
	_ = x[n] <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>وللسبب نفسه (القاعدة المبدئية)، في مقطع الشيفرة التالي، تُصرَّف الدالتان <code>nop</code> و<code>jam</code> بشكل صحيح، أما الدالة <code>mud</code> فلا.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">nop</span>[<span class="hljs-title">T</span> *<span class="hljs-title">Base</span>, <span class="hljs-title">Base</span> <span class="hljs-title">int32</span>|<span class="hljs-title">int64</span>]<span class="hljs-params">(x T)</span></span> {
	*x = *x + <span class="hljs-number">1</span> <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">jam</span>[<span class="hljs-title">T</span> <span class="hljs-title">int32</span>|<span class="hljs-title">int64</span>]<span class="hljs-params">(x *T)</span></span> {
	*x = *x + <span class="hljs-number">1</span> <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">mud</span>[<span class="hljs-title">T</span> *<span class="hljs-title">int32</span>|*<span class="hljs-title">int64</span>]<span class="hljs-params">(x T)</span></span> {
	*x = *x + <span class="hljs-number">1</span> <span class="hljs-comment">// خطأ: عملية غير صالحة</span>
}
</code></pre>
<p>وبالمثل، في مقطع الشيفرة التالي، تفشل الدالة <code>box</code> وحدها في التصريف، أما الدالتان الأخريان فتُصرَّفان بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">box</span>[<span class="hljs-title">T</span> <span class="hljs-title">chan</span> <span class="hljs-title">int</span> | <span class="hljs-title">chan</span> <span class="hljs-title">byte</span>]<span class="hljs-params">(c T)</span></span> {
	_ = &lt;-c <span class="hljs-comment">// خطأ</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">sed</span>[<span class="hljs-title">T</span> <span class="hljs-title">chan</span> <span class="hljs-title">E</span>, <span class="hljs-title">E</span> <span class="hljs-title">int</span> | <span class="hljs-title">byte</span>]<span class="hljs-params">(c T)</span></span> {
	_ = &lt;-c <span class="hljs-comment">// حسن</span>
}

<span class="hljs-keyword">type</span> Ch &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">cat</span>[<span class="hljs-title">T</span> <span class="hljs-title">chan</span> <span class="hljs-title">int</span> | <span class="hljs-title">Ch</span>]<span class="hljs-params">(c T)</span></span> {
	_ = &lt;-c <span class="hljs-comment">// حسن</span>
}
</code></pre>
<h2 id="يمكن-إجراء-تأكيد-النوع-على-وسائط-الأنواع">يمكن إجراء تأكيد النوع على وسائط الأنواع</h2>
<p>بما أن وسيط النوع نوع محدَّد، يمكن إجراء تأكيد النوع (type assertion) عليه. وتُصرَّف الشيفرة التالية، حتى مع وجود تعبيرات نوع <code>case</code> مكررة في وقت التشغيل في كتلة الشيفرة <code>type-switch</code> ضمن الدالة <code>wua</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">nel</span>[<span class="hljs-title">T</span> <span class="hljs-title">int</span> | <span class="hljs-title">string</span>]<span class="hljs-params">(x any)</span></span> {
	<span class="hljs-keyword">if</span> v, ok := x.(T); ok {
		fmt.Printf(<span class="hljs-string">&quot;x is a %T\\n&quot;</span>, v)
	} <span class="hljs-keyword">else</span> {
		fmt.Printf(<span class="hljs-string">&quot;x is not a %T\\n&quot;</span>, v)
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">wua</span>[<span class="hljs-title">T</span> <span class="hljs-title">int</span> | <span class="hljs-title">string</span>]<span class="hljs-params">(x any)</span></span> {
	<span class="hljs-keyword">switch</span> v := x.(<span class="hljs-keyword">type</span>) {
	<span class="hljs-keyword">case</span> T:
		fmt.Println(v)
	<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
		fmt.Println(<span class="hljs-string">&quot;int&quot;</span>)
	<span class="hljs-keyword">case</span> <span class="hljs-type">string</span>:
		fmt.Println(<span class="hljs-string">&quot;string&quot;</span>)
	}
}
</code></pre>
<h2 id="لا-يجوز-استخدام-وسائط-الأنواع-كأنواع-للثوابت-المسماة-المحلية">لا يجوز استخدام وسائط الأنواع كأنواع للثوابت المسمّاة (المحلية)</h2>
<p>وهذا يعني أن قيم وسائط الأنواع كلها غير ثوابت.</p>
<p>على سبيل المثال، تفشل الدالة التالية في التصريف.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span>[<span class="hljs-title">P</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> y P = <span class="hljs-number">5</span> <span class="hljs-comment">// خطأ: نوع الثابت P غير صالح</span>
}
</code></pre>
<p>هذه الحقيقة <a href="https://github.com/golang/go/issues/50202">لن تتغيّر أبداً</a>.</p>
<p>بسبب هذه الحقيقة، ينتج عن تحويل ثابت إلى وسيط نوع قيمة غير ثابتة من المعطى الممرَّر إلى وسيط النوع. على سبيل المثال، في الشيفرة التالية، تُصرَّف الدالة <code>h</code>، أما الدالة <code>g</code> فلا.</p>
<pre><code class="language-go"><span class="hljs-keyword">const</span> N = <span class="hljs-number">5</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span>[<span class="hljs-title">P</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> _ = P(N) <span class="hljs-comment">// خطأ: P(N) ليست ثابتة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">h</span>[<span class="hljs-title">P</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> _ = P(N) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>بسبب قاعدة التحويل، تختلف نتيجتا الإرجاع للدالتين <code>mud</code> و<code>tex</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;Go&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">mud</span><span class="hljs-params">()</span></span> <span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">64</span> &lt;&lt; <span class="hljs-built_in">len</span>(<span class="hljs-type">string</span>(S)) &gt;&gt; <span class="hljs-built_in">len</span>(<span class="hljs-type">string</span>(S))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tex</span>[<span class="hljs-title">T</span> <span class="hljs-title">string</span>]<span class="hljs-params">()</span></span> <span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">64</span> &lt;&lt; <span class="hljs-built_in">len</span>(T(S)) &gt;&gt; <span class="hljs-built_in">len</span>(T(S))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(mud()) <span class="hljs-comment">// 64</span>
	<span class="hljs-built_in">println</span>(tex()) <span class="hljs-comment">// 0</span>
}
</code></pre>
<p>يُرجى قراءة مقالة <a href="/article/fundamentals/string">النصوص في Go</a> و<a href="https://github.com/golang/go/issues/28591">هذه المسألة</a> لمعرفة سبب إرجاع الدالتين نتيجتين مختلفتين.</p>
<h2 id="لا-يمكن-استدعاء-دالة-من-وسيط-نوع-إلا-إذا-شاركت-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه">لا يمكن استدعاء دالة من وسيط نوع إلا إذا شاركت جميع الأنواع في مجموعة الأنواع لوسيط النوع <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الكامن</a> نفسه</h2>
<p>على سبيل المثال، حالياً (Go 1.25)، في الشيفرة التالية، لا تُصرَّف الدالتان <code>foo</code> و<code>bar</code>، أما الدالة <code>tag</code> فتُصرَّف.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">F</span> <span class="hljs-title">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span> | <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(any)</span></span>] (f F, x <span class="hljs-type">int</span>) {
	f(x) <span class="hljs-comment">// خطأ: عملية غير صالحة: لا يمكن استدعاء f لأنه ليس دالة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">F</span> <span class="hljs-title">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span> | <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span><span class="hljs-type">int</span>] (f F, x <span class="hljs-type">int</span>) {
	f(x) <span class="hljs-comment">// خطأ: عملية غير صالحة: لا يمكن استدعاء f لأنه ليس دالة</span>
}

<span class="hljs-keyword">type</span> Fun <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tag</span>[<span class="hljs-title">F</span> <span class="hljs-title">func</span><span class="hljs-params">(<span class="hljs-type">int</span>)</span></span> | Fun] (f F, x <span class="hljs-type">int</span>) {
	f(x) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>من غير الواضح ما إذا كانت القاعدة ستُخفَّف في إصدارات Go المستقبلية أم لا.</p>
<h2 id="إذا-كان-النوع-t-في-قيمة-حرفية-مركبة-وسيط-نوع-فيجب-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه">إذا كان النوع <code>T</code> في قيمة حرفية مركّبة وسيط نوع، فيجب أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الكامن</a> نفسه</h2>
<p>على سبيل المثال، حالياً (Go 1.25)، في مقطع الشيفرة التالي، تُصرَّف الدالتان <code>foo</code> و<code>bar</code> بشكل صحيح، أما الدوال الأخرى فلا.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> ~[]<span class="hljs-title">int</span>] <span class="hljs-params">()</span></span> {
	_ = T{}
}

<span class="hljs-keyword">type</span> Ints []<span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | <span class="hljs-title">Ints</span>] <span class="hljs-params">()</span></span> {
	_ = T{} <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ken</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | []<span class="hljs-title">string</span>] <span class="hljs-params">()</span></span> {
	_ = T{} <span class="hljs-comment">// خطأ: نوع القيمة الحرفية المركّبة T غير صالح</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">jup</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span>] <span class="hljs-params">()</span></span> {
	_ = T{} <span class="hljs-comment">// خطأ: نوع القيمة الحرفية المركّبة T غير صالح</span>
}
</code></pre>
<h2 id="تتطلب-عملية-فهرسة-عنصر-ألا-تتضمن-مجموعة-الأنواع-للمعامل-به-الحاوي-خرائط-وغير-خرائط-في-الوقت-نفسه">تتطلب عملية فهرسة عنصر ألا تتضمن مجموعة الأنواع للمعامَل به الحاوي خرائط وغير خرائط في الوقت نفسه</h2>
<p>وإذا كانت جميع الأنواع في مجموعة الأنواع خرائط، فيجب أن تتطابق أنواعها الكامنة. وإلا، فيجب أن تتطابق أنواع عناصرها. ويُنظر إلى عناصر النصوص على أنها قيم <code>byte</code>.</p>
<p>على سبيل المثال، حالياً (Go 1.25)، في مقطع الشيفرة التالي، لا تُصرَّف بشكل صحيح إلا الدالتان <code>foo</code> و<code>bar</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> []<span class="hljs-title">byte</span> | [2]<span class="hljs-title">byte</span> | <span class="hljs-title">string</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[<span class="hljs-number">0</span>] <span class="hljs-comment">// حسن</span>
}

<span class="hljs-keyword">type</span> Map <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">string</span> | <span class="hljs-title">Map</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[<span class="hljs-number">0</span>] <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">lag</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[<span class="hljs-number">0</span>] <span class="hljs-comment">// عملية غير صالحة: لا يمكن فهرسة c</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">vet</span>[<span class="hljs-title">T</span> <span class="hljs-title">map</span>[<span class="hljs-title">string</span>]<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[<span class="hljs-number">0</span>] <span class="hljs-comment">// عملية غير صالحة: لا يمكن فهرسة c</span>
}
</code></pre>
<p>قد يُزال هذا القيد في إصدارات Go المستقبلية (هذا مجرد أمل لي، في الواقع لست متأكداً من ذلك).</p>
<p>إذا كان نوع تعبير الفهرس وسيط نوع، فيجب أن تكون جميع الأنواع في مجموعة الأنواع أعداداً صحيحة. والدالة التالية تُصرَّف بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ind</span>[<span class="hljs-title">K</span> <span class="hljs-title">byte</span> | <span class="hljs-title">int</span> | <span class="hljs-title">int16</span>]<span class="hljs-params">(s []<span class="hljs-type">int</span>, i K)</span></span> {
	_ = s[i] <span class="hljs-comment">// حسن</span>
}
</code></pre>
<h2 id="يتطلب-اشتقاق-شريحة-من-قيمة-من-وسيط-نوع-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه">يتطلب اشتقاق شريحة من قيمة من وسيط نوع أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الكامن</a> نفسه</h2>
<p>على سبيل المثال، حالياً (Go 1.25)، تفشل الدالتان التاليتان في التصريف، حتى مع أن عمليات الشريحة الفرعية صالحة لجميع الأنواع في مجموعات الأنواع المقابلة.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | [2]<span class="hljs-title">int</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[:] <span class="hljs-comment">// لا يمكن أخذ شريحة من c</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> [8]<span class="hljs-title">int</span> | [2]<span class="hljs-title">int</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[:] <span class="hljs-comment">// لا يمكن أخذ شريحة من c</span>
}
</code></pre>
<p>قد يُزال هذا القيد في إصدارات Go المستقبلية (مرة أخرى، هذا مجرد أمل لي، في الواقع لست متأكداً من ذلك).</p>
<p>يُرجى ملاحظة أنه يُسمح بالاشتقاق من قيمة من وسيط نوع تحتوي مجموعة الأنواع الخاصة به على أنواع النصوص وشرائح البايتات فقط. على سبيل المثال، تُصرَّف الدالة التالية بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">lol</span>[<span class="hljs-title">T</span> <span class="hljs-title">string</span> | []<span class="hljs-title">byte</span>]<span class="hljs-params">(c T)</span></span> {
	_ = c[:] <span class="hljs-comment">// حسن</span>
}
</code></pre>
<h2 id="إذا-كان-الحاوي-المكرر-عليه-في-حلقة-for-range-وسيط-نوع-فيجب-أن-تتشارك-جميع-الأنواع-في-مجموعة-الأنواع-لوسيط-النوع-النوع-الكامن-نفسه">إذا كان الحاوي المُكرَّر عليه في حلقة <code>for-range</code> وسيط نوع، فيجب أن تتشارك جميع الأنواع في مجموعة الأنواع لوسيط النوع <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الكامن</a> نفسه</h2>
<p>على سبيل المثال، حالياً (Go 1.25)، في الشيفرة التالية، لا تُصرَّف بشكل صحيح إلا الدالتان الأخيرتان، <code>dot1</code> و<code>dot2</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">values</span>[<span class="hljs-title">T</span> []<span class="hljs-title">E</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">E</span>, <span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(kvs T)</span></span> []E {
	r := <span class="hljs-built_in">make</span>([]E, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(kvs))
	<span class="hljs-comment">// خطأ: لا يمكن التكرار على kvs</span>
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> kvs {
		r = <span class="hljs-built_in">append</span>(r, v)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">keys</span>[<span class="hljs-title">T</span> <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">string</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span>]<span class="hljs-params">(kvs T)</span></span> []<span class="hljs-type">int</span> {
	r := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(kvs))
	<span class="hljs-keyword">for</span> k := <span class="hljs-keyword">range</span> kvs { <span class="hljs-comment">// خطأ: لا يمكن التكرار على kvs</span>
		r = <span class="hljs-built_in">append</span>(r, k)
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">sum</span>[<span class="hljs-title">M</span> <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">string</span>]<span class="hljs-title">int</span>]<span class="hljs-params">(m M)</span></span> (sum <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> m { <span class="hljs-comment">// خطأ: لا يمكن التكرار على m</span>
		sum += v
	}
	<span class="hljs-keyword">return</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | []<span class="hljs-title">string</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// خطأ: لا يمكن التكرار على v</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> [3]<span class="hljs-title">int</span> | [6]<span class="hljs-title">int</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// خطأ: لا يمكن التكرار على v</span>
}

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">cat</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | []<span class="hljs-title">MyInt</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// خطأ: لا يمكن التكرار على v</span>
}

<span class="hljs-keyword">type</span> Slice []<span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dot1</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span> | <span class="hljs-title">Slice</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dot2</span>[<span class="hljs-title">T</span> ~[]<span class="hljs-title">int</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>هذا القيد مقصود. وأعتقد أن الغاية منه ضمان أن يكون لمتغيرَي التكرار دائماً نوع محدَّد (إما نوع عادي وإما نوع وسيط نوع). لكن هذا القيد متشدد أكثر من اللازم بالنسبة لهذه الغاية. لأنه في الممارسة العملية، تتطابق أنواع المفاتيح أو أنواع العناصر لبعض الحاويات، حتى إذا اختلف النوع الكامن للحاويات. وفي حالات استخدام كثيرة، يُتجاهل أحد متغيرَي التكرار.</p>
<p>لست متأكداً مما إذا كان <a href="https://github.com/golang/go/issues/49551">هذا القيد سيُزال في إصدارات Go المستقبلية</a> أم لا. وفي رأيي، يقلّل هذا القيد من فائدة الأجناس العامة المخصّصة في Go إلى حد ما.</p>
<p>إذا كانت جميع الأنواع الممكنة شرائح ومصفوفات، وكانت أنواع عناصرها متطابقة، فيمكننا استخدام حلقات <code>for</code> عادية للالتفاف حول هذا القيد.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">cat</span>[<span class="hljs-title">T</span> [3]<span class="hljs-title">int</span> | [6]<span class="hljs-title">int</span> | []<span class="hljs-title">int</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(v); i++ { <span class="hljs-comment">// حسن</span>
		_ = v[i] <span class="hljs-comment">// حسن</span>
	}
}
</code></pre>
<p>استدعاء الدالة <code>len</code> المُعرَّفة مسبقاً صالح هنا. وسيتناول قسم لاحق هذا الأمر.</p>
<p>الشيفرة التالية أيضاً لا تُصرَّف، لكن هذا معقول. لأن العناصر المُكرَّر عليها في <code>string</code> هي قيم <code>rune</code>، بينما العناصر المُكرَّر عليها في <code>[]byte</code> هي قيم <code>byte</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">mud</span>[<span class="hljs-title">T</span> <span class="hljs-title">string</span> | []<span class="hljs-title">byte</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> v {} <span class="hljs-comment">// خطأ: لا يمكن التكرار على v</span>
}
</code></pre>
<p>إذا كان المقصود هو التكرار على البايتات في شرائح البايتات والنصوص على حد سواء، فيمكننا استخدام الشيفرة التالية لتحقيق الهدف.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">mud</span>[<span class="hljs-title">T</span> <span class="hljs-title">string</span> | []<span class="hljs-title">byte</span>] <span class="hljs-params">(v T)</span></span> {
	<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> []<span class="hljs-type">byte</span>(v) {} <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>التحويل <code>[]byte(v)</code> (إذا تبع الكلمة المفتاحية <code>range</code>) <a href="/article/fundamentals/string#conversion-optimizations">يُحسَّنه المصرِّف القياسي الرسمي لـ Go تحديداً</a> بحيث لا ينسخ البايتات الكامنة.</p>
<p>لا تُصرَّف الدالة التالية الآن (Go 1.25)، حتى مع أن نوعي متغيرَي التكرار هما دائماً <code>int</code> و<code>rune</code>. ومن غير الواضح ما إذا كانت ستُصرَّف في إصدارات Go المستقبلية أم لا.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">aka</span>[<span class="hljs-title">T</span> <span class="hljs-title">string</span> | []<span class="hljs-title">rune</span>]<span class="hljs-params">(runes T)</span></span> {
	<span class="hljs-keyword">for</span> i, r := <span class="hljs-keyword">range</span> runes { <span class="hljs-comment">// لا يمكن التكرار على runes</span>
		_ = i
		_ = r
	}
}
</code></pre>
<h2 id="التحويلات-التي-تتضمن-وسائط-أنواع">التحويلات التي تتضمن وسائط أنواع</h2>
<p>أولاً، ينبغي أن نعرف <a href="/article/fundamentals/value-conversions-assignments-and-comparisons">قواعد التحويل للأنواع/القيم العادية</a>.</p>
<p>بحسب المواصفة الحالية (Go 1.25)، بافتراض نوعين <code>From</code> و<code>To</code>، افترض أن أحدهما على الأقل وسيط نوع، فإن قيمة من <code>From</code> يمكن تحويلها إلى <code>To</code> إذا كان يمكن تحويل قيمة من كل نوع في مجموعة الأنواع الخاصة بـ <code>From</code> إلى كل نوع في مجموعة الأنواع الخاصة بـ <code>T</code> (لاحظ أن مجموعة الأنواع لنوع عادي لا تحتوي إلا على النوع العادي نفسه).</p>
<p>على سبيل المثال، تُصرَّف جميع الدوال التالية بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pet</span>[<span class="hljs-title">A</span> ~<span class="hljs-title">int32</span> | ~<span class="hljs-title">int64</span>, <span class="hljs-title">B</span> ~<span class="hljs-title">float32</span> | ~<span class="hljs-title">float64</span>]<span class="hljs-params">(x A, y B)</span></span>{
	x = A(y)
	y = B(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dig</span>[<span class="hljs-title">From</span> ~<span class="hljs-title">byte</span> | ~<span class="hljs-title">rune</span>, <span class="hljs-title">To</span> ~<span class="hljs-title">string</span> | ~<span class="hljs-title">int</span>]<span class="hljs-params">(x From)</span></span> To {
	<span class="hljs-keyword">return</span> To(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">cov</span>[<span class="hljs-title">V</span> ~[]<span class="hljs-title">byte</span> | ~[]<span class="hljs-title">rune</span>]<span class="hljs-params">(x V)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-type">string</span>(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">voc</span>[<span class="hljs-title">V</span> ~[]<span class="hljs-title">byte</span> | ~[]<span class="hljs-title">rune</span>]<span class="hljs-params">(x <span class="hljs-type">string</span>)</span></span> V {
	<span class="hljs-keyword">return</span> V(x)
}
</code></pre>
<p>لكن الدالة التالية تفشل في التصريف، لأن قيم <code>string</code> لا يمكن تحويلها إلى <code>int</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">eve</span>[<span class="hljs-title">X</span>, <span class="hljs-title">Y</span> <span class="hljs-title">int</span> | <span class="hljs-title">string</span>]<span class="hljs-params">(x X)</span></span> Y {
	<span class="hljs-keyword">return</span> Y(x) <span class="hljs-comment">// خطأ</span>
}
</code></pre>
<p>لا تُصرَّف الدالة التالية، حتى مع أن التحويل فيها صالح لجميع معطيات الأنواع الممكنة. والسبب أن <code>[]T</code> نوع عادي، وليس وسيط نوع، ونوعه الكامن هو نفسه. ولا توجد قاعدة تسمح بتحويل القيم من <code>[]T</code> إلى <code>string</code>.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">jon</span>[<span class="hljs-title">T</span> <span class="hljs-title">byte</span>]<span class="hljs-params">(x <span class="hljs-type">string</span>)</span></span> []T {
	<span class="hljs-keyword">return</span> []T(x) <span class="hljs-comment">// خطأ</span>
}
</code></pre>
<p>قد <a href="https://github.com/golang/go/issues/50421">تُخفِّف إصدارات Go المستقبلية القواعد</a> لجعل التحويل في المثال أعلاه صالحاً.</p>
<p>باستخدام المصرِّف القياسي الرسمي لـ Go، في البرنامج التالي،</p>
<ul>
<li>لا تُصرَّف الدالتان tup وpad. والسبب أن قيم النوع AgePtr لا يمكن تحويلها مباشرةً إلى *int.</li>
<li>وتُصرَّف الدوال العامة الثلاث الأخرى كلها بشكل صحيح. لكن الدالة dot يجب ألا تُصرَّف وفق القاعدة الموصوفة أعلاه. وقد يكون هذا خللاً في المصرِّف القياسي، أو أن القاعدة الموصوفة في مواصفة Go الحالية تحتاج إلى تعديل صغير.</li>
</ul>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Age <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> AgePtr *Age

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dot</span>[<span class="hljs-title">T</span> ~*<span class="hljs-title">Age</span>]<span class="hljs-params">(x T)</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">int</span>)(x) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tup</span><span class="hljs-params">(x AgePtr)</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-comment">// خطأ: لا يمكن تحويل x (متغير من النوع AgePtr)</span>
	<span class="hljs-comment">//        إلى النوع *int</span>
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">int</span>)(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tup2</span><span class="hljs-params">(x AgePtr)</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">int</span>)((*Age)(x))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pad</span>[<span class="hljs-title">T</span> <span class="hljs-title">AgePtr</span>]<span class="hljs-params">(x T)</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-comment">// خطأ: لا يمكن تحويل x إلى النوع *int</span>
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">int</span>)(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pad2</span>[<span class="hljs-title">T</span> <span class="hljs-title">AgePtr</span>]<span class="hljs-params">(x T)</span></span> *<span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> (*<span class="hljs-type">int</span>)((*Age)(x))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x AgePtr
	<span class="hljs-keyword">var</span> _ = dot[AgePtr](x)
	<span class="hljs-keyword">var</span> _ = tup2(x)
	<span class="hljs-keyword">var</span> _ = pad2[AgePtr](x)
}
</code></pre>
<h2 id="الإسنادات-التي-تتضمن-وسائط-أنواع">الإسنادات التي تتضمن وسائط أنواع</h2>
<p>أولاً، ينبغي أن نعرف <a href="/article/fundamentals/value-conversions-assignments-and-comparisons">قواعد الإسناد للأنواع/القيم العادية</a>.</p>
<p>في الأوصاف التالية، يُسمّى نوع القيمة الوجهة النوع الوجهة، ويُسمّى نوع القيمة المصدر النوع المصدر.</p>
<p>بحسب المواصفة الحالية (Go 1.25)، في الإسناد الذي يتضمن وسيط نوع،</p>
<ul>
<li>إذا كان النوع الوجهة وسيط نوع وكانت القيمة المصدر قيمة غير مُنمَّطة، فلا يكون الإسناد صالحاً إلا إذا كانت القيمة غير المُنمَّطة قابلة للإسناد إلى كل نوع في مجموعة الأنواع لوسيط النوع الوجهة.</li>
<li>وإذا كان النوع الوجهة وسيط نوع لكن النوع المصدر نوع عادي، فلا يكون الإسناد صالحاً إلا إذا كان النوع العادي المصدر غير مسمّى وقيمه قابلة للإسناد إلى كل نوع في مجموعة الأنواع لوسيط النوع الوجهة.</li>
<li>وإذا كان النوع المصدر وسيط نوع لكن النوع الوجهة نوع عادي، فلا يكون الإسناد صالحاً إلا إذا كان النوع العادي الوجهة غير مسمّى وقيم كل نوع في مجموعة الأنواع لوسيط النوع المصدر قابلة للإسناد إلى النوع العادي الوجهة.</li>
<li>وإذا كان النوع الوجهة والنوع المصدر كليهما وسيطَي نوع، فالإسناد غير صالح.</li>
</ul>
<p>من هذه القواعد، نستنتج أنه لا يمكن إسناد قيمة من نوع مسمّى إلى نوع مسمّى آخر.</p>
<p>في مقطع الشيفرة التالي، توجد أربعة إسنادات غير صالحة.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dat</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">int</span> | ~<span class="hljs-title">float64</span>, <span class="hljs-title">S</span> *<span class="hljs-title">int</span> | []<span class="hljs-title">bool</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> _ T = <span class="hljs-number">123</span> <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">var</span> _ S = <span class="hljs-literal">nil</span> <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">zum</span>[<span class="hljs-title">T</span> []<span class="hljs-title">byte</span>]<span class="hljs-params">(x []<span class="hljs-type">byte</span>)</span></span> {
	<span class="hljs-keyword">var</span> t T = x <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">type</span> Bytes []<span class="hljs-type">byte</span>
	<span class="hljs-keyword">var</span> y Bytes = x <span class="hljs-comment">// حسن (كلاهما نوعان عاديان)</span>
	x = t <span class="hljs-comment">// حسن</span>
	x = y <span class="hljs-comment">// حسن</span>

	<span class="hljs-comment">// كلاهما نوعان مسمّيان.</span>
	t = y <span class="hljs-comment">// خطأ</span>
	y = t <span class="hljs-comment">// خطأ</span>

	<span class="hljs-comment">// لجعل الإسنادين أعلاه صالحين،</span>
	<span class="hljs-comment">// يجب تحويل المصدرين فيهما.</span>
	t = T(y)     <span class="hljs-comment">// حسن</span>
	y = Bytes(t) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pet</span>[<span class="hljs-title">A</span>, <span class="hljs-title">B</span> []<span class="hljs-title">byte</span>]<span class="hljs-params">(x A, y B)</span></span>{
	<span class="hljs-comment">// كلاهما وسيطا نوع.</span>
	x = y <span class="hljs-comment">// خطأ: لا يمكن استخدام y كنوع A في الإسناد</span>
	y = x <span class="hljs-comment">// خطأ: لا يمكن استخدام x كنوع B في الإسناد</span>
}
</code></pre>
<p>من غير الواضح ما إذا كانت قواعد الإسناد ستُخفَّف في إصدارات Go المستقبلية أم لا. ويبدو أن <a href="https://github.com/golang/go/issues/51501">الاحتمال ضعيف</a>.</p>
<h2 id="استدعاءات-الدوال-المعرفة-مسبقا">استدعاءات الدوال المُعرَّفة مسبقاً</h2>
<p>في ما يلي بعض القواعد والتفاصيل لاستدعاءات بعض الدوال المُعرَّفة مسبقاً عندما تكون وسائط الأنواع متضمنة.</p>
<h2 id="يكون-استدعاء-الدالتين-len-أو-cap-المعرفتين-مسبقا-صالحا-إذا-كان-صالحا-لجميع-الأنواع-في-مجموعة-الأنواع-الخاصة-بالمعطى">يكون استدعاء الدالتين <code>len</code> أو <code>cap</code> المُعرَّفتين مسبقاً صالحاً إذا كان صالحاً لجميع الأنواع في مجموعة الأنواع الخاصة بالمعطى</h2>
<p>في مقطع الشيفرة التالي، تفشل الدالة <code>capacity</code> في التصريف، أما الدالتان الأخريان فتُصرَّفان بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Container[T any] <span class="hljs-keyword">interface</span> {
	~<span class="hljs-keyword">chan</span> T | ~[]T | ~[<span class="hljs-number">8</span>]T | ~*[<span class="hljs-number">8</span>]T | ~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]T | ~<span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">size</span>[<span class="hljs-title">T</span> <span class="hljs-title">Container</span>[<span class="hljs-title">int</span>]]<span class="hljs-params">(x T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">capacity</span>[<span class="hljs-title">T</span> <span class="hljs-title">Container</span>[<span class="hljs-title">int</span>]]<span class="hljs-params">(x T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// خطأ: معطى غير صالح x للدالة cap</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">capacity2</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">chan</span> <span class="hljs-title">int</span> | ~[]<span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>يُرجى ملاحظة أن استدعاء <code>len</code> أو <code>cap</code> يُرجع دائماً قيمة غير ثابتة إذا كان نوع معطى الاستدعاء وسيط نوع، حتى إذا كانت مجموعة الأنواع للمعطى تحتوي فقط على مصفوفات ومؤشرات إلى مصفوفات. على سبيل المثال، في الشيفرة التالية، تفشل جميع استدعاءات <code>cap</code> و<code>len</code> الأولى ضمن الدالتين الأوليين في التصريف.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> {
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// خطأ: cap(x) ليست ثابتة</span>
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// خطأ: len(x) ليست ثابتة</span>

	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span>[<span class="hljs-title">P</span> *[2]<span class="hljs-title">int</span>]<span class="hljs-params">(x P)</span></span> {
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// خطأ: cap(x) ليست ثابتة</span>
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// خطأ: len(x) ليست ثابتة</span>

	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">h</span><span class="hljs-params">(x [2]<span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">cap</span>(x) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">len</span>(x) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">cap</span>(&amp;x) <span class="hljs-comment">// حسن</span>
	<span class="hljs-keyword">const</span> _ = <span class="hljs-built_in">len</span>(&amp;x) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>قد <a href="https://github.com/golang/go/issues/50226">تُغيَّر القاعدة</a>. لكن بصراحة، الاحتمال ضعيف جداً. وشخصياً، أرى أن السلوك الحالي أكثر منطقية.</p>
<p>بسبب هذه القاعدة، تُرجع الدالتان التاليتان نتيجتين مختلفتين.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> S = <span class="hljs-string">&quot;Go&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ord</span><span class="hljs-params">(x [8]<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(x) &gt;&gt; <span class="hljs-built_in">len</span>(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">gen</span>[<span class="hljs-title">T</span> [8]<span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> <span class="hljs-type">byte</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-built_in">len</span>(x) &gt;&gt; <span class="hljs-built_in">len</span>(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x [<span class="hljs-number">8</span>]<span class="hljs-type">int</span>
	<span class="hljs-built_in">println</span>(ord(x), gen(x)) <span class="hljs-comment">// 1 0</span>
}
</code></pre>
<p>مرة أخرى، يُرجى قراءة مقالة <a href="/article/fundamentals/string">النصوص في Go</a> و<a href="https://github.com/golang/go/issues/28591">هذه المسألة</a> لمعرفة سبب إرجاع الدالتين نتيجتين مختلفتين.</p>
<p>يُرجى ملاحظة أن الدالة التالية لا تُصرَّف، لأن نوع <code>&amp;x</code> هو <code>*T</code>، وهو مؤشر إلى وسيط نوع، وليس مؤشراً إلى مصفوفة.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">e</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x T
	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">len</span>(&amp;x) <span class="hljs-comment">// معطى غير صالح: &amp;x للدالة len</span>
	<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">cap</span>(&amp;x) <span class="hljs-comment">// معطى غير صالح: &amp;x للدالة cap</span>
}
</code></pre>
<p>وبعبارة أخرى، وسيط نوع تحتوي مجموعة أنواعه على نوع واحد فقط لا يكافئ ذلك النوع الوحيد. فوسيط النوع له ازدواجية موجة-جسيم. ففي بعض الحالات، يتصرف كالأنواع في مجموعة أنواعه. وفي حالات أخرى، يتصرف كنوع متميّز. وبشكل أدق، يتصرف وسيط النوع كنوع متميّز (لا يتشارك النوع الكامن مع أي أنواع أخرى) عندما يُستخدم كمكوّن من نوع مركّب. وفي المثال أعلاه، <code>*T</code> و<code>*[2]int</code> نوعان (عاديان) مختلفان.</p>
<h2 id="لا-توجد-متطلبات-إضافية-لمعطى-استدعاء-الدالة-new-المعرفة-مسبقا">لا توجد متطلبات إضافية لمعطى استدعاء الدالة <code>new</code> المُعرَّفة مسبقاً</h2>
<p>الدالة التالية تُصرَّف بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MyNew</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> *T {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">new</span>(T)
}
</code></pre>
<p>وهي مكافئة لـ</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MyNew</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> *T {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">return</span> &amp;t
}
</code></pre>
<h2 id="متطلبات-استدعاء-الدالة-make-المعرفة-مسبقا-عندما-يكون-المعطى-الأول-وسيط-نوع">متطلبات استدعاء الدالة <code>make</code> المُعرَّفة مسبقاً عندما يكون المعطى الأول وسيط نوع</h2>
<p>المتطلبات الخاصة بمجموعة الأنواع لوسيط النوع:</p>
<ul>
<li>يجب أن تتشارك جميع الأنواع في مجموعة الأنواع النوع الكامن نفسه، أو</li>
<li>أن تكون جميع الأنواع في مجموعة الأنواع أنواع قنوات تتشارك نوع العنصر نفسه، ويجب ألا تتعارض اتجاهات القنوات (يجب ألا تحتوي مجموعة الأنواع على أنواع قنوات استقبال فقط وإرسال فقط معاً).</li>
</ul>
<p>حالياً (Go 1.25)، في مقطع الشيفرة التالي، تفشل الدالتان <code>voc</code> و<code>ted</code> في التصريف، أما الدالتان الأخريان فتُصرَّفان بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">voc</span>[<span class="hljs-title">T</span> <span class="hljs-title">chan</span> <span class="hljs-title">bool</span> | <span class="hljs-title">chan</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// خطأ: معطى غير صالح: لا يمكن إنشاء T</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">ted</span>[<span class="hljs-title">T</span> <span class="hljs-title">chan</span>&lt;- <span class="hljs-title">int</span> | &lt;-<span class="hljs-title">chan</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// خطأ: معطى غير صالح: لا يمكن إنشاء T</span>
}

<span class="hljs-keyword">type</span> Stream <span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> Queue Stream

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fat</span>[<span class="hljs-title">T</span> <span class="hljs-title">Stream</span> | <span class="hljs-title">chan</span> <span class="hljs-title">int</span> | <span class="hljs-title">Queue</span> | <span class="hljs-title">chan</span>&lt;- <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">nub</span>[<span class="hljs-title">T</span> <span class="hljs-title">Stream</span> | <span class="hljs-title">chan</span> <span class="hljs-title">int</span> | <span class="hljs-title">Queue</span> | &lt;-<span class="hljs-title">chan</span> <span class="hljs-title">int</span>]<span class="hljs-params">()</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>بحسب فهمي، هذا المتطلب وُضع لجعل العمليات اللاحقة على الحاويات المُنشأة (وهي قنوات في المثال أعلاه) قانونية دائماً. على سبيل المثال، لضمان أن تكون قيمة مستلمة من القناة المُنشأة ذات نوع محدَّد (إما وسيط نوع وإما نوع عادي).</p>
<p>شخصياً، أرى أن المتطلب متشدد أكثر من اللازم. فبعد كل شيء، في بعض الحالات، لا تحدث العمليات اللاحقة المفترضة.</p>
<p>بسبب المتطلب نفسه، لا تُصرَّف أي من الدالتين التاليتين.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">zig</span>[<span class="hljs-title">T</span> ~[]<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">int</span>]<span class="hljs-params">(c T)</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// خطأ: معطى غير صالح: لا يمكن إنشاء T</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">rat</span>[<span class="hljs-title">T</span> ~[]<span class="hljs-title">int</span> | ~[]<span class="hljs-title">bool</span>]<span class="hljs-params">(c T)</span></span> {
	_ = <span class="hljs-built_in">make</span>(T) <span class="hljs-comment">// خطأ: معطى غير صالح: لا يمكن إنشاء T</span>
}
</code></pre>
<p>استدعاءات الدالة <code>new</code> المُعرَّفة مسبقاً ليس عليها هذا المتطلب.</p>
<h2 id="يتطلب-استدعاء-الدالة-delete-المعرفة-مسبقا-أن-يكون-لجميع-الأنواع-في-مجموعة-الأنواع-لمعطاه-الأول-نوع-المفتاح-نفسه">يتطلب استدعاء الدالة <code>delete</code> المُعرَّفة مسبقاً أن يكون لجميع الأنواع في مجموعة الأنواع لمعطاه الأول نوع المفتاح نفسه</h2>
<p>لاحظ هنا أن نوع المفتاح المتماثل قد يكون نوعاً عادياً أو نوع وسيط نوع.</p>
<p>الدالتان التاليتان تُصرَّفان بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">zuk</span>[<span class="hljs-title">M</span> ~<span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">string</span> | ~<span class="hljs-title">map</span>[<span class="hljs-title">int</span>]<span class="hljs-title">bool</span>]<span class="hljs-params">(x M, k <span class="hljs-type">int</span>)</span></span> {
	<span class="hljs-built_in">delete</span>(x, k)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pod</span>[<span class="hljs-title">M</span> <span class="hljs-title">map</span>[<span class="hljs-title">K</span>]<span class="hljs-title">int</span> | <span class="hljs-title">map</span>[<span class="hljs-title">K</span>]<span class="hljs-title">bool</span>, <span class="hljs-title">K</span> ~<span class="hljs-title">int</span> | ~<span class="hljs-title">string</span>]<span class="hljs-params">(x M, k K)</span></span> {
	<span class="hljs-built_in">delete</span>(x, k)
}
</code></pre>
<h2 id="يتطلب-استدعاء-الدالة-close-المعرفة-مسبقا-أن-تكون-جميع-الأنواع-في-مجموعة-الأنواع-لمعطاه-أنواع-قنوات">يتطلب استدعاء الدالة <code>close</code> المُعرَّفة مسبقاً أن تكون جميع الأنواع في مجموعة الأنواع لمعطاه أنواع قنوات</h2>
<p>الدالة التالية تُصرَّف بشكل صحيح.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">dig</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">chan</span> <span class="hljs-title">int</span> | ~<span class="hljs-title">chan</span> <span class="hljs-title">bool</span> | ~<span class="hljs-title">chan</span>&lt;- <span class="hljs-title">string</span>]<span class="hljs-params">(x T)</span></span> {
	<span class="hljs-built_in">close</span>(x)
}
</code></pre>
<h2 id="لا-تقبل-استدعاءات-الدوال-complex-وreal-وimag-المعرفة-مسبقا-معطيات-من-وسائط-الأنواع-الآن">لا تقبل استدعاءات الدوال <code>complex</code> و<code>real</code> و<code>imag</code> المُعرَّفة مسبقاً معطيات من وسائط الأنواع الآن</h2>
<p>قد يخالف استدعاء الدوال الثلاث بمعطيات من وسائط الأنواع القاعدة المبدئية المذكورة في القسم الأول من هذا الفصل.</p>
<p>هذه مشكلة لا يستطيع التصميم الحالي للأجناس العامة المخصّصة حلّها. وتوجد <a href="https://github.com/golang/go/issues/50937">مسألة</a> بهذا الشأن.</p>
<h2 id="حول-القيود-ذات-مجموعات-الأنواع-الفارغة">حول القيود ذات مجموعات الأنواع الفارغة</h2>
<p>قد تكون مجموعات الأنواع لبعض أنواع الواجهات فارغة. ونوع الواجهة ذو مجموعة الأنواع الفارغة يطبّق أي نوع واجهة، بما في ذلك نفسه.</p>
<p>أنواع الواجهات ذات مجموعات الأنواع الفارغة عديمة الفائدة تماماً في الممارسة العملية، لكنها قد تؤثر في كمال التنفيذ من وجهة النظر النظرية.</p>
<p>توجد في الواقع عدة نقائص في تنفيذ المصرِّف القياسي الرسمي الحالي لـ Go (v1.25.n).</p>
<p>في ما يلي <a href="https://github.com/golang/go/issues/51917#issuecomment-1084188702">مثال</a>، حيث يجب أن تُصرَّف جميع استدعاءات الدوال في الدالة <code>g</code> بشكل صحيح. لكن اثنين منها يفشلان في التصريف مع أحدث مصرِّف قياسي رسمي لـ Go (v1.25.n).</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">(x T)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(x T)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f3</span>[<span class="hljs-title">T</span> []<span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f4</span>[<span class="hljs-title">T</span> <span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-comment">// هذا نوع واجهة ذو مجموعة أنواع فارغة.</span>
<span class="hljs-keyword">type</span> C <span class="hljs-keyword">interface</span> {
	[]<span class="hljs-type">int</span>
	m()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">g</span>[<span class="hljs-title">V</span> <span class="hljs-title">C</span>]<span class="hljs-params">(v V)</span></span> {
	f1(v) <span class="hljs-comment">// حسن</span>
	f2(v) <span class="hljs-comment">// خطأ: V لا يطبّق comparable</span>
	f3(v) <span class="hljs-comment">// حسن</span>
	f4(v) <span class="hljs-comment">// خطأ: V لا يطبّق int</span>
}
</code></pre>
<p>تنص مواصفة Go الحالية تحديداً على ما يلي:</p>
<blockquote>
<p>قيد تنفيذي: لا يلزم أن يُبلّغ المصرِّف عن خطأ إذا كان نوع معامَل به وسيط نوع بمجموعة أنواع فارغة. فالدوال التي تحتوي على وسائط أنواع كهذه لا يمكن تجسيدها؛ وأي محاولة ستؤدي إلى خطأ في موضع التجسيد.</p>
</blockquote>
<p>إذن، النقائص المعروضة أعلاه ليست أخطاءً في المصرِّف القياسي الرسمي لـ Go.</p>
`,t={slug:s,group:a,title:n,headings:l,html:p};export{t as default,a as group,l as headings,p as html,s as slug,n as title};
