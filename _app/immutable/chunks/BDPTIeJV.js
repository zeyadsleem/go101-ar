const s="666-generic-instantiations-and-type-argument-inferences",a="generics",n="تجسيدات الأجناس العامة واستنتاجات معطيات الأنواع",p=[{depth:2,id:"تجسيدات-الأنواعالدوال-العامة",text:"تجسيدات الأنواع/الدوال العامة"},{depth:2,id:"استنتاجات-معطيات-الأنواع-لتجسيدات-الدوال-العامة",text:"استنتاجات معطيات الأنواع لتجسيدات الدوال العامة"},{depth:2,id:"لا-تعمل-استنتاجات-معطيات-الأنواع-مع-تجسيدات-الأنواع-العامة",text:"لا تعمل استنتاجات معطيات الأنواع مع تجسيدات الأنواع العامة"},{depth:2,id:"الفروق-بين-تمرير-وسائط-الأنواع-والأنواع-العادية-كمعطيات-أنواع",text:"الفروق بين تمرير وسائط الأنواع والأنواع العادية كمعطيات أنواع"},{depth:2,id:"المزيد-عن-الأنواع-المجسدة",text:"المزيد عن الأنواع المجسَّدة"},{depth:2,id:"حول-عدم-اتساق-صياغة-التجسيد-بين-الأجناس-العامة-المخصصة-والأجناس-العامة-المدمجة",text:"حول عدم اتساق صياغة التجسيد بين الأجناس العامة المخصّصة والأجناس العامة المدمجة"}],l=`<p>في الفصلين الأخيرين، استخدمنا عدة تجسيدات لأنواع ودوال عامة. وهنا، يقدّم هذا الفصل مقدمة رسمية للأنواع والدوال المجسَّدة.</p>
<h2 id="تجسيدات-الأنواعالدوال-العامة">تجسيدات الأنواع/الدوال العامة</h2>
<p>يجب تجسيد الأنواع العامة (generic types) لتُستخدم كأنواع للقيم، ويجب تجسيد الدوال العامة لتُستدعى أو تُستخدم كقيم دوال.</p>
<p>يُجسَّد النوع (أو الدالة) العامة بإحلال قائمة معطيات الأنواع (type argument list) محل قائمة وسائط الأنواع (type parameter list) في تعريفه (مواصفته). ويكون طول قائمة معطيات الأنواع (الكاملة) هو نفس طول قائمة وسائط الأنواع. ويقابل كل معطى نوع وسيط نوع ويُمرَّر إلى ذلك الوسيط. بافتراض أن قيد وسيط النوع المقابل لمعطى نوع ما هو <code>C</code>، فيجب أن يكون معطى النوع</p>
<ul>
<li>إما نوعاً عادياً (نوعاً غير واجهي أو نوع واجهة أساسياً) يحقق C (لكن ليس مطلوباً منه تطبيقه)؛</li>
<li>أو وسيط نوع يطبّق C إذا كان التجسيد داخل تعريف دالة عامة أو مواصفة نوع حاويتين. ويكون وسيط النوع معرَّفاً في تعريف الدالة العامة أو مواصفة النوع الحاويتين.</li>
</ul>
<p>الدوال المجسَّدة هي دوال غير عامة. والأنواع المجسَّدة هي أنواع قيم عادية مسمّاة.</p>
<p>مثل قوائم وسائط الأنواع، تُحاط قائمة معطيات الأنواع أيضاً بأقواس مربعة، وتُفصل معطيات الأنواع بفواصل في قائمة معطيات الأنواع. وقاعدة إدراج الفواصل في قوائم معطيات الأنواع هي أيضاً نفسها في قوائم وسائط الأنواع.</p>
<p>تتطابق قائمتا معطيات أنواع إذا تساوى طولا صيغتيهما الكاملتين وتطابقت جميع أنواع المعطيات المقابلة فيهما. ويتطابق نوعان مجسَّدان إذا جُسِّدا من النوع العام نفسه وبقائمة معطيات الأنواع الكاملة نفسها.</p>
<p>كما أُشير عدة مرات في الأوصاف أعلاه، قد تكون قائمة معطيات الأنواع جزئية. يُرجى قراءة قسم «استنتاجات معطيات الأنواع» التالي للتفاصيل.</p>
<p>في البرنامج التالي، يُجسَّد النوع العام <code>Data</code> أربع مرات. ولثلاثة من التجسيدات الأربعة قائمة معطيات الأنواع نفسها (يُرجى ملاحظة أن <code>byte</code> المُعرَّف مسبقاً هو اسم مستعار للنوع <code>uint8</code> المُعرَّف مسبقاً). لذا فإن نوع المتغير <code>x</code>، والنوع الذي يشير إليه الاسم المستعار <code>Z</code>، والنوع الكامن للنوع المعرَّف <code>W</code> هي النوع نفسه.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-keyword">type</span> Data[A <span class="hljs-type">int64</span> | <span class="hljs-type">int32</span>, B <span class="hljs-type">byte</span> | <span class="hljs-type">bool</span>, C comparable] <span class="hljs-keyword">struct</span> {
	a A
	b B
	c C
}

<span class="hljs-keyword">var</span> x = Data[<span class="hljs-type">int64</span>, <span class="hljs-type">byte</span>, [<span class="hljs-number">8</span>]<span class="hljs-type">byte</span>]{<span class="hljs-number">1</span>&lt;&lt;<span class="hljs-number">62</span>, <span class="hljs-number">255</span>, [<span class="hljs-number">8</span>]<span class="hljs-type">byte</span>{}}
<span class="hljs-keyword">type</span> Y = Data[<span class="hljs-type">int32</span>, <span class="hljs-type">bool</span>, <span class="hljs-type">string</span>]
<span class="hljs-keyword">type</span> Z = Data[<span class="hljs-type">int64</span>, <span class="hljs-type">uint8</span>, [<span class="hljs-number">8</span>]<span class="hljs-type">uint8</span>]
<span class="hljs-keyword">type</span> W Data[<span class="hljs-type">int64</span>, <span class="hljs-type">byte</span>, [<span class="hljs-number">8</span>]<span class="hljs-type">byte</span>]

<span class="hljs-comment">// السطر التالي يفشل في التصريف لأن</span>
<span class="hljs-comment">// []uint8 لا يحقق القيد comparable.</span>
<span class="hljs-comment">// type T = Data[int64, uint8, []uint8] // خطأ</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(reflect.TypeOf(x) == reflect.TypeOf(Z{})) <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(reflect.TypeOf(x) == reflect.TypeOf(Y{})) <span class="hljs-comment">// false</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, x)   <span class="hljs-comment">// main.Data[int64,uint8,[8]uint8]</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, Z{}) <span class="hljs-comment">// main.Data[int64,uint8,[8]uint8]</span>
}
</code></pre>
<p>في ما يلي مثال يستخدم بعض الدوال المجسَّدة لدالة عامة.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Ordered <span class="hljs-keyword">interface</span> {
	~<span class="hljs-type">int</span> | ~<span class="hljs-type">uint</span> | ~<span class="hljs-type">int8</span> | ~<span class="hljs-type">uint8</span> | ~<span class="hljs-type">int16</span> | ~<span class="hljs-type">uint16</span> |
	~<span class="hljs-type">int32</span> | ~<span class="hljs-type">uint32</span> | ~<span class="hljs-type">int64</span> | ~<span class="hljs-type">uint64</span> | ~<span class="hljs-type">uintptr</span> |
	~<span class="hljs-type">float32</span> | ~<span class="hljs-type">float64</span> | ~<span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Max</span>[<span class="hljs-title">S</span> ~[]<span class="hljs-title">E</span>, <span class="hljs-title">E</span> <span class="hljs-title">Ordered</span>]<span class="hljs-params">(vs S)</span></span> E {
	<span class="hljs-keyword">if</span> <span class="hljs-built_in">len</span>(vs) == <span class="hljs-number">0</span> {
		<span class="hljs-built_in">panic</span>(<span class="hljs-string">&quot;no elements&quot;</span>)
	}

	<span class="hljs-keyword">var</span> r = vs[<span class="hljs-number">0</span>]
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> vs[<span class="hljs-number">1</span>:] {
		<span class="hljs-keyword">if</span> vs[i] &gt; r {
			r = vs[i]
		}
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-keyword">type</span> Age <span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> ages = []Age{<span class="hljs-number">99</span>, <span class="hljs-number">12</span>, <span class="hljs-number">55</span>, <span class="hljs-number">67</span>, <span class="hljs-number">32</span>, <span class="hljs-number">3</span>}

<span class="hljs-keyword">var</span> langs = []<span class="hljs-type">string</span> {<span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;C++&quot;</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> maxAge = Max[[]Age, Age]
	<span class="hljs-built_in">println</span>(maxAge(ages)) <span class="hljs-comment">// 99</span>

	<span class="hljs-keyword">var</span> maxStr = Max[[]<span class="hljs-type">string</span>, <span class="hljs-type">string</span>]
	<span class="hljs-built_in">println</span>(maxStr(langs)) <span class="hljs-comment">// Go</span>
}
</code></pre>
<p>في المثال أعلاه، تُجسَّد الدالة العامة <code>Max</code> مرتين.</p>
<ul>
<li>التجسيد الأول Max[[]Age, Age] ينتج قيمة دالة من النوع func([]Age] Age.</li>
<li>والتجسيد الثاني، Max[[]string, string]، ينتج قيمة دالة من النوع func([]string) string.</li>
</ul>
<h2 id="استنتاجات-معطيات-الأنواع-لتجسيدات-الدوال-العامة">استنتاجات معطيات الأنواع لتجسيدات الدوال العامة</h2>
<p>في مثال الدالة العامة المعروض في القسم الأخير، يُسمّى تجسيدا الدالة تجسيدَي الصيغة الكاملة، حيث تُعرض جميع معطيات الأنواع في قوائم معطيات الأنواع الحاوية لها. تدعم Go استنتاجات الأنواع (type inferences) لتجسيدات الدوال العامة، بحيث يمكن أن تكون قائمة معطيات الأنواع لدالة مجسَّدة جزئية أو حتى محذوفة كلياً، ما دام يمكن استنتاج معطيات الأنواع المفقودة من وسائط القيم ومعطيات الأنواع المعروضة.</p>
<p>على سبيل المثال، يمكن إعادة كتابة الدالة <code>main</code> في المثال الأخير من القسم السابق كما يلي</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> maxAge = Max[[]Age] <span class="hljs-comment">// قائمة معطيات جزئية</span>
	<span class="hljs-built_in">println</span>(maxAge(ages)) <span class="hljs-comment">// 99</span>

	<span class="hljs-keyword">var</span> maxStr = Max[[]<span class="hljs-type">string</span>] <span class="hljs-comment">// قائمة معطيات جزئية</span>
	<span class="hljs-built_in">println</span>(maxStr(langs)) <span class="hljs-comment">// Go</span>
}
</code></pre>
<p>يجب أن تكون قائمة معطيات الأنواع الجزئية بادئةً لقائمة المعطيات الكاملة. وفي الشيفرة أعلاه، حُذف المعطى الثاني في الحالتين، لأنه يمكن استنتاجه من المعطى الأول.</p>
<p>إذا استُدعيت دالة مجسَّدة مباشرةً وأمكن استنتاج بعض معطيات الأنواع اللاحقة من أنواع معطيات القيم، فيمكن أن تكون قائمة معطيات الأنواع أيضاً جزئية أو حتى محذوفة كلياً. على سبيل المثال، يمكن أيضاً إعادة كتابة الدالة <code>main</code> كما يلي</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(Max(ages))  <span class="hljs-comment">// 99</span>
	<span class="hljs-built_in">println</span>(Max(langs)) <span class="hljs-comment">// Go</span>
}
</code></pre>
<p>تُظهر الدالة <code>main</code> المعاد كتابتها أن استدعاءات الدوال العامة يمكن أن تكون ببساطة الدوال العادية (أحياناً على الأقل)، حتى وإن كانت تعريفات الدوال العامة أكثر إسهاباً.</p>
<p>يُرجى ملاحظة أن قوائم معطيات الأنواع قد تُحذف كلياً لكن لا يجوز أن تكون فارغة. والشيفرة التالية غير قانونية.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(Max[](ages))  <span class="hljs-comment">// خطأ صياغي</span>
	<span class="hljs-built_in">println</span>(Max[](langs)) <span class="hljs-comment">// خطأ صياغي</span>
}
</code></pre>
<p>ذُكر أعلاه أن قائمة معطيات الأنواع الجزئية يجب أن تكون بادئةً لقائمة المعطيات الكاملة. وهذا يعني أيضاً أن معطيات الأنواع المستنتجة في قائمة معطيات الأنواع تنتمي إلى لاحقة قائمة معطيات الأنواع. على سبيل المثال، تفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">A</span>, <span class="hljs-title">B</span>, <span class="hljs-title">C</span> <span class="hljs-title">any</span>]<span class="hljs-params">(v B)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// خطأ: لا يمكن استخدام _ كقيمة أو كنوع</span>
	foo[<span class="hljs-type">int</span>, _, <span class="hljs-type">bool</span>](<span class="hljs-string">&quot;Go&quot;</span>)
}
</code></pre>
<p>يمكن استنتاج معطيات الأنواع من أنواع العناصر وأنواع الحقول وأنواع الوسائط وأنواع النتائج لمعطيات القيم. على سبيل المثال،</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">luk</span>[<span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(v <span class="hljs-keyword">struct</span>{x E})</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">kit</span>[<span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(v []E)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">wet</span>[<span class="hljs-title">E</span> <span class="hljs-title">any</span>]<span class="hljs-params">(v <span class="hljs-keyword">func</span>()</span></span> E) {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	luk(<span class="hljs-keyword">struct</span>{x <span class="hljs-type">int</span>}{<span class="hljs-number">123</span>})        <span class="hljs-comment">// حسن</span>
	kit([]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;go&quot;</span>, <span class="hljs-string">&quot;c&quot;</span>})       <span class="hljs-comment">// حسن</span>
	wet(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span> {<span class="hljs-keyword">return</span> <span class="hljs-literal">true</span>}) <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>إذا كانت مجموعة الأنواع لقيد وسيط نوع ما تحتوي على نوع واحد فقط، وكان وسيط النوع مستخدماً كنوع وسيط قيمة في دالة عامة، فسيحاول المصرِّف استنتاج نوع معطى قيمة غير مُنمَّطة يُمرَّر إلى وسيط القيمة ليكون ذلك النوع الوحيد. وإذا فشلت المحاولة، فيُنظر إلى معطى القيمة غير المُنمَّطة هذا على أنه غير صالح.</p>
<p>على سبيل المثال، في البرنامج التالي، لا يُصرَّف إلا استدعاء الدالة الأول.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">T</span> <span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">int</span>]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// النوع الافتراضي للقيمة 1.0 هو float64، لكن</span>
	<span class="hljs-comment">// 1.0 قابلة للتمثيل أيضاً كقيم صحيحة.</span>

	foo(<span class="hljs-number">1.0</span>)  <span class="hljs-comment">// حسن</span>
	foo(<span class="hljs-number">1.23</span>) <span class="hljs-comment">// خطأ: لا يمكن استخدام 1.23 كـ int</span>

	bar(<span class="hljs-number">1.0</span>)  <span class="hljs-comment">// خطأ: float64 لا يطبّق ~int</span>
	bar(<span class="hljs-number">1.23</span>) <span class="hljs-comment">// خطأ: float64 لا يطبّق ~int</span>
}
</code></pre>
<p>لا تزال قواعد استنتاج معطيات الأنواع وتنفيذه في عملية تحسين مستمرة من إصدار إلى آخر. على سبيل المثال، فشلت الشيفرة التالية في التصريف قبل Go 1.21 لكنها تُصرَّف بشكل صحيح منذ Go 1.21 (يُستنتج <code>T</code> على أنه <code>float64</code>).</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Less</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">int</span> | ~<span class="hljs-title">float64</span>]<span class="hljs-params">(x, y T)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> x &lt; y
}

<span class="hljs-keyword">var</span> _ = Less(<span class="hljs-number">1</span>, <span class="hljs-number">0.0</span>) <span class="hljs-comment">// لا يُصرَّف إلا منذ 1.21</span>
</code></pre>
<p>قبل Go 1.21، عند استخدام دالة عامة كقيمة دالة، وجب أن تكون قائمة معطيات الأنواع للدالة المجسَّدة كاملة. ومنذ Go 1.21، يُسمح بأن تكون قائمة معطيات الأنواع جزئية إذا أمكن استنتاج بعض معطيات الأنواع اللاحقة. على سبيل المثال</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Sum</span>[<span class="hljs-title">T</span> ~<span class="hljs-title">float32</span> | ~<span class="hljs-title">float64</span>]<span class="hljs-params">(x, y T)</span></span> T {
	<span class="hljs-keyword">return</span> x + y
}

<span class="hljs-comment">// لا يُصرَّف السطران التاليان إلا منذ Go 1.21.</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">float32</span>, <span class="hljs-type">float32</span>)</span></span> <span class="hljs-type">float32</span> = Sum
<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)</span></span> <span class="hljs-type">float64</span> = Sum

<span class="hljs-comment">// قبل Go 1.21، وجب كتابة السطرين أعلاه كما يلي:</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">float32</span>, <span class="hljs-type">float32</span>)</span></span> <span class="hljs-type">float32</span> = Sum[<span class="hljs-type">float32</span>]
<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">float64</span>, <span class="hljs-type">float64</span>)</span></span> <span class="hljs-type">float64</span> = Sum[<span class="hljs-type">float64</span>]
</code></pre>
<p>مثال كامل:</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Convert</span>[<span class="hljs-title">S</span> ~[]<span class="hljs-title">E</span>, <span class="hljs-title">E</span>, <span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">(s S, conv <span class="hljs-keyword">func</span>(E)</span></span> T) []T {
	r := <span class="hljs-built_in">make</span>([]T, <span class="hljs-built_in">len</span>(s))
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> s {
		r[i] = conv(s[i])
	}
	<span class="hljs-keyword">return</span> r
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">isEven</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> n&amp;<span class="hljs-number">1</span> == <span class="hljs-number">0</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">intsToBools</span><span class="hljs-params">(s []<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">bool</span> {
	<span class="hljs-comment">// لا يُصرَّف السطر التالي إلا منذ Go 1.21.</span>
	<span class="hljs-keyword">var</span> conv <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">([]<span class="hljs-type">int</span>, <span class="hljs-keyword">func</span>(<span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>) []<span class="hljs-type">bool</span> = Convert
	<span class="hljs-comment">// قبل Go 1.21، لجعل السطر أعلاه يُصرَّف، وجب كتابة</span>
	<span class="hljs-comment">// طرفه الأيمن كما يلي: Convert[[]int, int bool]</span>

	<span class="hljs-keyword">return</span> conv(s, isEven)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">8</span>}
	fmt.Println(intsToBools(s)) <span class="hljs-comment">// [true false false true]</span>
}
</code></pre>
<p>وبالمثل، منذ Go 1.21، يمكن استنتاج معطيات الأنواع عبر تحليل أنواع وسائط الطرق وأنواع نتائجها. على سبيل المثال، فشلت الشيفرة التالية في التصريف قبل Go 1.21 لكنها تُصرَّف بشكل صحيح منذ Go 1.21.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> C[I, O any] <span class="hljs-keyword">interface</span> {
	M(I) O
}

<span class="hljs-keyword">type</span> Foo <span class="hljs-keyword">struct</span> {
	v <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(f Foo)</span></span> M(n <span class="hljs-type">int</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> n == f.v
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">bar</span>[<span class="hljs-title">T</span> <span class="hljs-title">C</span>[<span class="hljs-title">I</span>, <span class="hljs-title">O</span>], <span class="hljs-title">I</span>, <span class="hljs-title">O</span> <span class="hljs-title">any</span>]<span class="hljs-params">(t T)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> foo Foo

	<span class="hljs-comment">// 1.20:  خطأ: لا يمكن استنتاج I. ويجب كتابتها</span>
	<span class="hljs-comment">//        كـ bar[Foo, int, bool](foo) ليتم تصريفها.</span>
	<span class="hljs-comment">// 1.21+: تُصرَّف بشكل صحيح.</span>
	bar(foo)
}
</code></pre>
<p>مثال أكثر تعقيداً (يُصرَّف بشكل صحيح منذ Go 1.21):</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Getter[T any] <span class="hljs-keyword">interface</span> {
	Get() T
}

<span class="hljs-keyword">type</span> Age[T <span class="hljs-type">uint8</span> | <span class="hljs-type">int16</span>] <span class="hljs-keyword">struct</span> {
	n T
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a Age[T])</span></span> Get() T {
	<span class="hljs-keyword">return</span> a.n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">doSomething</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">(g Getter[T])</span></span> T {
	<span class="hljs-keyword">return</span> g.Get()
}

<span class="hljs-comment">// لا يُصرَّف السطران إلا منذ Go 1.21.</span>
<span class="hljs-keyword">var</span> _ = doSomething(Age[<span class="hljs-type">uint8</span>]{<span class="hljs-number">255</span>}) <span class="hljs-comment">// خطأ</span>
<span class="hljs-keyword">var</span> _ = doSomething(Age[<span class="hljs-type">int16</span>]{<span class="hljs-number">256</span>}) <span class="hljs-comment">// خطأ</span>

<span class="hljs-comment">// قبل Go 1.21، لجعل السطرين أعلاه</span>
<span class="hljs-comment">// يُصرَّفان، وجب كتابتهما كما يلي:</span>
<span class="hljs-keyword">var</span> _ = doSomething[<span class="hljs-type">uint8</span>](Age[<span class="hljs-type">uint8</span>]{<span class="hljs-number">255</span>})
<span class="hljs-keyword">var</span> _ = doSomething[<span class="hljs-type">int16</span>](Age[<span class="hljs-type">int16</span>]{<span class="hljs-number">256</span>})
</code></pre>
<p>لا يشرح الكتاب الآليات التفصيلية المتضمنة في عملية الاستنتاج. يُرجى قراءة <a href="https://go.dev/ref/spec#Type_inference">مواصفة Go</a> و<a href="https://go.dev/blog/type-inference">هذه التدوينة</a> للاطلاع على تفاصيل استنتاجات معطيات الأنواع.</p>
<h2 id="لا-تعمل-استنتاجات-معطيات-الأنواع-مع-تجسيدات-الأنواع-العامة">لا تعمل استنتاجات معطيات الأنواع مع تجسيدات الأنواع العامة</h2>
<p>حالياً (Go 1.25)، لا يُدعَم استنتاج معطيات الأنواع للأنواع المجسَّدة من القيم الحرفية. وهذا يعني أن قائمة معطيات الأنواع لتجسيد نوع عام يجب أن تكون دائماً بالصيغة الكاملة.</p>
<p>على سبيل المثال، في مقطع الشيفرة التالي، سطر تعريف المتغير <code>y</code> غير صالح، حتى وإن كان ممكناً استنتاج معطى النوع على أنه <code>int16</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Set[E comparable] <span class="hljs-keyword">map</span>[E]<span class="hljs-type">bool</span>

<span class="hljs-comment">// يُصرَّف بشكل صحيح</span>
<span class="hljs-keyword">var</span> x = Set[<span class="hljs-type">int16</span>]{<span class="hljs-number">123</span>: <span class="hljs-literal">false</span>, <span class="hljs-number">789</span>: <span class="hljs-literal">true</span>}

<span class="hljs-comment">// خطأ: لا يمكن استخدام نوع عام دون تجسيد.</span>
<span class="hljs-keyword">var</span> y = Set{<span class="hljs-type">int16</span>(<span class="hljs-number">123</span>): <span class="hljs-literal">false</span>, <span class="hljs-type">int16</span>(<span class="hljs-number">789</span>): <span class="hljs-literal">true</span>}
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> Lockable[T any] <span class="hljs-keyword">struct</span> {
	sync.Mutex
	Data T
}

<span class="hljs-comment">// يُصرَّف بشكل صحيح</span>
<span class="hljs-keyword">var</span> a = Lockable[<span class="hljs-type">float64</span>]{Data: <span class="hljs-number">1.23</span>}

<span class="hljs-comment">// خطأ: لا يمكن استخدام نوع عام دون تجسيد</span>
<span class="hljs-keyword">var</span> b = Lockable{Data: <span class="hljs-type">float64</span>(<span class="hljs-number">1.23</span>)} <span class="hljs-comment">// خطأ</span>
</code></pre>
<p>من غير الواضح ما إذا كان سيُدعَم <a href="https://github.com/golang/go/issues/50482">استنتاج معطيات الأنواع لتجسيدات الأنواع العامة</a> في إصدارات Go المستقبلية أم لا.</p>
<h2 id="الفروق-بين-تمرير-وسائط-الأنواع-والأنواع-العادية-كمعطيات-أنواع">الفروق بين تمرير وسائط الأنواع والأنواع العادية كمعطيات أنواع</h2>
<p>ذُكر أعلاه أن</p>
<ul>
<li>عندما يُستخدم نوع عادي كمعطى نوع، لا يُشترط في النوع العادي إلا أن يحقق قيد وسيط النوع المقابل. وهذا تغيير أُجري في Go 1.20.</li>
<li>وعندما يُستخدم وسيط نوع كمعطى نوع، يُشترط في وسيط النوع أن يطبّق قيد وسيط النوع المقابل.</li>
</ul>
<p>على سبيل المثال، منذ Go 1.20، جميع التجسيدات في البرنامج التالي صالحة (وكانت غير صالحة قبل Go 1.20). ولا يطبّق أي من معطيات الأنواع، وهي كلها أنواع عادية، القيود <code>comparable</code>، لكنها كلها تحقق القيود.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Base[T comparable] []T

<span class="hljs-keyword">type</span> _ Base[any]
<span class="hljs-keyword">type</span> _ Base[<span class="hljs-type">error</span>]
<span class="hljs-keyword">type</span> _ Base[[<span class="hljs-number">2</span>]any]
<span class="hljs-keyword">type</span> _ Base[<span class="hljs-keyword">struct</span>{x any}]

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Gf</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-keyword">var</span> _ = Gf[any]
<span class="hljs-keyword">var</span> _ = Gf[<span class="hljs-type">error</span>]
<span class="hljs-keyword">var</span> _ = Gf[[<span class="hljs-number">2</span>]any]
<span class="hljs-keyword">var</span> _ = Gf[<span class="hljs-keyword">struct</span>{x any}]

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	Gf[any](<span class="hljs-number">123</span>)
	Gf[<span class="hljs-type">error</span>](<span class="hljs-literal">nil</span>)
	Gf[[<span class="hljs-number">2</span>]any]([<span class="hljs-number">2</span>]any{})
	Gf[<span class="hljs-keyword">struct</span>{x any}](<span class="hljs-keyword">struct</span>{x any}{})
}
</code></pre>
<p>من ناحية أخرى، جميع التجسيدات في البرنامج التالي غير صالحة. فجميع معطيات الأنواع هي وسائط أنواع، ولا يطبّق أي منها القيود <code>comparable</code>، ولهذا فهي كلها معطيات أنواع غير صالحة.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Base[T comparable] []T

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Gf</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">vut</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> {
	_ = Gf[T]     <span class="hljs-comment">// T لا يطبّق comparable</span>
	<span class="hljs-keyword">var</span> _ Base[T] <span class="hljs-comment">// T لا يطبّق comparable</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">law</span>[<span class="hljs-title">T</span> <span class="hljs-title">struct</span></span>{x any}]() {
	_ = Gf[T]     <span class="hljs-comment">// T لا يطبّق comparable</span>
	<span class="hljs-keyword">var</span> _ Base[T] <span class="hljs-comment">// T لا يطبّق comparable</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pod</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> {
	_ = Gf[T]     <span class="hljs-comment">// T لا يطبّق comparable</span>
	<span class="hljs-keyword">var</span> _ Base[T] <span class="hljs-comment">// T لا يطبّق comparable</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>جميع معطيات الأنواع المستخدمة في البرنامج التالي صالحة. فكلها وسائط أنواع وتطبّق القيود <code>comparable</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Base[T comparable] []T

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Gf</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">vut</span>[<span class="hljs-title">T</span> <span class="hljs-title">comparable</span>]<span class="hljs-params">()</span></span> {
	_ = Gf[T]
	<span class="hljs-keyword">var</span> _ Base[T]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">law</span>[<span class="hljs-title">T</span> <span class="hljs-title">struct</span></span>{x <span class="hljs-type">int</span>}]() {
	_ = Gf[T]
	<span class="hljs-keyword">var</span> _ Base[T]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">pod</span>[<span class="hljs-title">T</span> [2]<span class="hljs-title">string</span>]<span class="hljs-params">()</span></span> {
	_ = Gf[T]
	<span class="hljs-keyword">var</span> _ Base[T]
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<h2 id="المزيد-عن-الأنواع-المجسدة">المزيد عن الأنواع المجسَّدة</h2>
<p>بما أن النوع المجسَّد نوع عادي،</p>
<ul>
<li>فيمكن استخدامه كحدود اتحاد (union terms) إذا كان نوعاً غير واجهي.</li>
<li>ويمكن استخدامه كحدود اتحاد إذا كان نوع واجهة بلا طرق.</li>
<li>ويمكن استخدامه كقيد نوع إذا كان نوع واجهة.</li>
<li>ويمكن تضمينه في أنواع البنى إذا حقق متطلبات الحقول المضمَّنة.</li>
</ul>
<p>تعريفا النوعين العامين <code>C1</code> و<code>C2</code> في الشيفرة التالية صالحان.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Slice[T any] []T

<span class="hljs-keyword">type</span> C1[E any] <span class="hljs-keyword">interface</span> {
	Slice[E] <span class="hljs-comment">// اسم نوع عادي</span>
}

<span class="hljs-keyword">type</span> C2[E any] <span class="hljs-keyword">interface</span> {
	[]E | Slice[E] <span class="hljs-comment">// حسن</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo</span>[<span class="hljs-title">E</span> <span class="hljs-title">any</span>, <span class="hljs-title">T</span> <span class="hljs-title">C2</span>[<span class="hljs-title">E</span>]]<span class="hljs-params">(x T)</span></span> {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x Slice[<span class="hljs-type">bool</span>]
	<span class="hljs-keyword">var</span> y Slice[<span class="hljs-type">string</span>]
	foo(x)
	foo(y)
}
</code></pre>
<p>تعرض الشيفرة التالية تعريف نوع بنية عادي يضمّن تجسيدين للنوع العام <code>Set</code>. ولتجنّب تكرار أسماء الحقول، يستخدم أحد الحقلين المضمَّنين اسماً مستعاراً لتجسيد من النوع العام.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> Set[T comparable] <span class="hljs-keyword">map</span>[T]<span class="hljs-keyword">struct</span>{}

<span class="hljs-keyword">type</span> Strings = Set[<span class="hljs-type">string</span>]

<span class="hljs-keyword">type</span> MyData <span class="hljs-keyword">struct</span> {
	Set[<span class="hljs-type">int</span>]
	Strings
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> md = MyData {
		Set:     Set[<span class="hljs-type">int</span>]{},
		Strings: Strings{},
	}
	md.Set[<span class="hljs-number">123</span>] = <span class="hljs-keyword">struct</span>{}{}
	md.Strings[<span class="hljs-string">&quot;Go&quot;</span>] = <span class="hljs-keyword">struct</span>{}{}
}
</code></pre>
<h2 id="حول-عدم-اتساق-صياغة-التجسيد-بين-الأجناس-العامة-المخصصة-والأجناس-العامة-المدمجة">حول عدم اتساق صياغة التجسيد بين الأجناس العامة المخصّصة والأجناس العامة المدمجة</h2>
<p>من المحتويات السابقة، يمكننا أن نجد أن صياغة التجسيد في الأجناس العامة المخصّصة في Go لا تتسق مع الأجناس العامة المدمجة في Go.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> TreeMap[K comparable, V any] <span class="hljs-keyword">struct</span> {
	<span class="hljs-comment">// ... // التنفيذ الداخلي</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">MyNew</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> *T {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">new</span>(T)
}

<span class="hljs-comment">// تختلف طريقة التجسيدين.</span>
<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> _ TreeMap[<span class="hljs-type">string</span>, <span class="hljs-type">int</span>]

<span class="hljs-comment">// تختلف طريقة التجسيدين.</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-built_in">new</span>(<span class="hljs-type">bool</span>)
<span class="hljs-keyword">var</span> _ = MyNew[<span class="hljs-type">bool</span>]()
</code></pre>
<p>شخصياً، أرى أن عدم الاتساق مؤسف وأنه يزيد العبء المعرفي في برمجة Go. ومن ناحية أخرى، أعترف أنه من الصعب (أو حتى المستحيل) جعل الصياغة متسقة. ومن المؤسف أن Go لم تدعم الأجناس العامة المخصّصة منذ البداية.</p>
`,c={slug:s,group:a,title:n,headings:p,html:l};export{c as default,a as group,p as headings,l as html,s as slug,n as title};
