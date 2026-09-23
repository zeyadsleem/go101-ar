const s="blocks-and-scopes",n="fundamentals",a="كتل الشيفرة ونطاقات المعرّفات",p=[{depth:2,id:"كتل-الشيفرة",text:"كتل الشيفرة"},{depth:2,id:"مواضع-تعريف-عناصر-الشيفرة-المصدرية",text:"مواضع تعريف عناصر الشيفرة المصدرية"},{depth:2,id:"نطاقات-عناصر-الشيفرة-المصدرية-المعرفة",text:"نطاقات عناصر الشيفرة المصدرية المعرَّفة"},{depth:2,id:"حجب-المعرفات",text:"حجب المعرّفات"}],l=`<p>ستشرح هذه المقالة كتل الشيفرة ونطاقات المعرّفات في Go.</p>
<p>(يُرجى ملاحظة أن تعريفات التسلسل الهرمي لكتل الشيفرة في هذه المقالة تختلف قليلاً عن وجهة نظر حزم <code>go/*</code> القياسية.)</p>
<h2 id="كتل-الشيفرة">كتل الشيفرة</h2>
<p>في مشروع Go، توجد أربعة أنواع من كتل الشيفرة (وتُسمى الكتل فيما بعد):</p>
<ul>
<li>كتلة الكون (universe block) تحتوي على كل شيفرة المشروع المصدرية.</li>
<li>لكل حزمة كتلة حزمة (package block) تحتوي على كل الشيفرة المصدرية، باستثناء تعريفات استيراد الحزمة في تلك الحزمة.</li>
<li>ولكل ملف كتلة ملف (file block) تحتوي على كل الشيفرة المصدرية في ذلك الملف، بما في ذلك تعريفات استيراد الحزمة.</li>
<li>عموماً، يحيط زوج من الأقواس <code>{}</code> بكتلة محلية (local block). لكن بعض الكتل المحلية لا تكون محاطة بـ <code>{}</code>، وتُسمى هذه الكتل كتلاً محلية ضمنية. أما الكتل المحلية المحاطة بـ <code>{}</code> فتُسمى كتلاً محلية صريحة. لا تشكّل <code>{}</code> في القيم الحرفية المركّبة وتعريفات الأنواع كتلاً محلية.</li>
</ul>
<p>تتبع بعض الكلمات المفتاحية في جميع أنواع تدفقات التحكم بعض كتل الشيفرة الضمنية.</p>
<ul>
<li>تتبع الكلمة المفتاحية <code>if</code> أو <code>switch</code> أو <code>for</code> كتلتان محليتان متداخلتان. إحداهما ضمنية والأخرى صريحة. الكتلة الصريحة متداخلة في الكتلة الضمنية. وإذا تبع الكلمة المفتاحية تعريف متغير قصير، فإن المتغيرات تُعرَّف في الكتلة الضمنية.</li>
<li>تتبع الكلمة المفتاحية <code>else</code> كتلة واحدة صريحة أو ضمنية، وهي متداخلة في الكتلة الضمنية التي تتبع الكلمة المفتاحية المقابلة لها <code>if</code>. وإذا تبع الكلمة المفتاحية <code>else</code> كلمة مفتاحية أخرى <code>if</code>، فيمكن أن تكون كتلة الشيفرة التي تتبع <code>else</code> ضمنية، وإلا وجب أن تكون الكتلة صريحة.</li>
<li>تتبع الكلمة المفتاحية <code>select</code> كتلة صريحة واحدة.</li>
<li>تتبع كل كلمة مفتاحية <code>case</code> و <code>default</code> كتلة ضمنية واحدة، وهي متداخلة في الكتلة الصريحة التي تتبع الكلمة المفتاحية المقابلة لها <code>switch</code> أو <code>select</code>.</li>
</ul>
<p>الكتل المحلية غير المتداخلة في أي كتل محلية أخرى تُسمى كتلاً محلية عليا (أو على مستوى الحزمة). والكتل المحلية العليا كلها أجسام دوال.</p>
<p>لاحظ أن وسائط الإدخال ونتائج الإخراج للدالة تُعتبر معرَّفة في كتلة شيفرة الجسم الصريحة للدالة، حتى لو بقيت تعريفاتها خارج زوج الأقواس المحيط بكتلة جسم الدالة.</p>
<p>التسلسل الهرمي لكتل الشيفرة:</p>
<ul>
<li>كتل الحزم متداخلة في كتلة الكون.</li>
<li>كتل الملفات أيضاً متداخلة مباشرة في كتلة الكون، وليس في كتل الحزم. (هذا الشرح يختلف عن حزم <code>go/*</code> القياسية.)</li>
<li>كل كتلة محلية عليا متداخلة في كل من كتلة الحزمة وكتلة الملف. (هذا الشرح يختلف أيضاً عن حزم <code>go/*</code> القياسية.)</li>
<li>الكتلة المحلية غير العليا يجب أن تكون متداخلة في كتلة محلية أخرى.</li>
</ul>
<p>(الاختلافات عن مواصفات Go هدفها تبسيط الشروحات التالية حول حجب المعرّفات.)</p>
<p>هذه صورة تُظهر التسلسل الهرمي للكتل في برنامج:</p>
<p><img src="/images/go101/fundamentals/blocks.png" alt=""></p>
<p>تُستخدم كتل الشيفرة أساساً لشرح مواضع التعريف المسموح بها ونطاقات معرّفات عناصر الشيفرة المصدرية.</p>
<h2 id="مواضع-تعريف-عناصر-الشيفرة-المصدرية">مواضع تعريف عناصر الشيفرة المصدرية</h2>
<p>توجد ستة أنواع من عناصر الشيفرة المصدرية التي يمكن تعريفها:</p>
<ul>
<li>استيرادات الحزم.</li>
<li>الأنواع المعرَّفة وأسماء الأنواع البديلة (type alias).</li>
<li>الثوابت المسمّاة.</li>
<li>المتغيرات.</li>
<li>الدوال.</li>
<li>التسميات (labels).</li>
</ul>
<p>تُستخدم التسميات في جمل <code>break</code> و <code>continue</code> و <code>goto</code>.</p>
<p>يربط التعريف معرّفاً غير فارغ بعنصر من عناصر الشيفرة المصدرية (ثابت أو نوع أو متغير أو دالة أو تسمية أو حزمة). بعبارة أخرى، في التعريف يُسمّى عنصر الشيفرة المصدرية المعرَّف بالمعرّف غير الفارغ. وبعد التعريف، يمكننا استخدام المعرّف غير الفارغ لتمثيل عنصر الشيفرة المصدرية المعرَّف.</p>
<p>يوضّح الجدول التالي كتل الشيفرة التي يمكن أن تُعرَّف فيها جميع أنواع عناصر الشيفرة المصدرية مباشرةً:</p>
<p>|  | كتلة الكون | كتل الحزم | كتل الملفات | الكتل المحلية |
| --- | --- | --- | --- |
| المعرَّفة مسبقاً (العناصر المدمجة) <sup>(1)</sup> | نعم |  |  |  |
| استيرادات الحزم |  |  | نعم |  |
| الأنواع المعرَّفة وأسماء الأنواع البديلة (غير المدمجة) |  | نعم | نعم | نعم |
| الثوابت المسمّاة (غير المدمجة) |  | نعم | نعم | نعم |
| المتغيرات (غير المدمجة) <sup>(2)</sup> |  | نعم | نعم | نعم |
| الدوال (غير المدمجة) |  | نعم | نعم |  |
| المتغيرات (غير المدمجة) <sup>(2)</sup> |  |  |  | نعم |</p>
<p><sup>(1)</sup> العناصر المعرَّفة مسبقاً موثّقة في <a href="https://golang.org/pkg/builtin/">حزمة <code>builtin</code> القياسية</a>.
<sup>(2)</sup> باستثناء متغيرات حقول البنى.</p>
<p>لذا،</p>
<ul>
<li>لا يمكن أبداً تعريف استيرادات الحزم في كتل الحزم والكتل المحلية.</li>
<li>لا يمكن أبداً تعريف الدوال في الكتل المحلية. (يمكن إحاطة الدوال المجهولة داخل الكتل المحلية لكنها ليست تعريفات.)</li>
<li>لا يمكن تعريف التسميات إلا في الكتل المحلية.</li>
</ul>
<p>يُرجى ملاحظة ما يلي:</p>
<ul>
<li>إذا كانت الكتلة الحاوية الأعمق لتعريفَي عنصرَي شيفرة هي الكتلة نفسها، فلا يمكن أن يكون اسمَا (معرّفا) العنصرين متطابقين.</li>
<li>يجب ألا يكون اسم (معرّف) عنصر شيفرة على مستوى الحزمة معرَّف في حزمة ما مطابقاً لأي اسم استيراد حزمة معرَّف في أي ملف مصدري في الحزمة (أي يجب ألا يكون اسم استيراد حزمة في حزمة ما مطابقاً لأي عنصر شيفرة على مستوى الحزمة معرَّف في الحزمة). قد تُخفَّف هذه القاعدة <a href="https://github.com/golang/go/issues/7429">لاحقاً</a>.</li>
<li>إذا كانت كتلة جسم الدالة الحاوية الأعمق لتعريفَي تسميتين هي الكتلة نفسها، فلا يمكن أن يكون اسمَا (معرّفا) التسميتين متطابقين.</li>
<li>يجب أن تكون إشارات التسمية ضمن كتلة جسم الدالة الأعمق التي تحتوي على تعريف التسمية.</li>
<li>لبعض الأجزاء الخاصة في الكتل المحلية الضمنية في جميع أنواع تدفقات التحكم متطلبات خاصة. عموماً، لا يُسمح بتعريف أي عناصر شيفرة مباشرةً في مثل هذه الكتل المحلية الضمنية، باستثناء بعض تعريفات المتغيرات القصيرة. - يمكن أن تتبع كل كلمة مفتاحية <code>if</code> أو <code>switch</code> أو <code>for</code> مباشرةً تعريف متغير قصير.</li>
<li>يمكن أن تتبع كل كلمة مفتاحية <code>case</code> في تدفق تحكم <code>select</code> مباشرةً تعريف متغير قصير.</li>
</ul>
<p>(بالمناسبة، ترى حزم <code>go/*</code> القياسية أن كتل شيفرة الملفات لا يمكن أن تحتوي إلا على تعريفات استيراد الحزم.)</p>
<p>عناصر الشيفرة المصدرية المعرَّفة في كتل الحزم لكن خارج أي كتل محلية تُسمى عناصر شيفرة مصدرية على مستوى الحزمة. ويمكن أن تكون عناصر الشيفرة المصدرية على مستوى الحزمة ثوابت مسمّاة أو متغيرات أو دوال أو أنواعاً معرَّفة أو أسماء أنواع بديلة.</p>
<h2 id="نطاقات-عناصر-الشيفرة-المصدرية-المعرفة">نطاقات عناصر الشيفرة المصدرية المعرَّفة</h2>
<p>نطاق المعرّف المعرَّف يعني المدى الذي يكون فيه المعرّف قابلاً للتعرّف عليه (أو المدى المرئي).</p>
<p>دون النظر في حجب المعرّفات الذي سيُشرح في القسم الأخير من هذه المقالة، <a href="https://golang.org/ref/spec#Declarations_and_scope">تعريفات النطاق</a> لمعرّفات جميع أنواع عناصر الشيفرة المصدرية مذكورة أدناه.</p>
<ul>
<li>نطاق معرّف معرَّف مسبقاً/مدمج هو كتلة الكون.</li>
<li>نطاق معرّف استيراد حزمة هو كتلة الملف التي تحتوي على تعريف استيراد الحزمة.</li>
<li>نطاق معرّف يدل على ثابت أو نوع أو متغير أو دالة (وليس طريقة) معرَّف على مستوى الحزمة هو كتلة الحزمة.</li>
<li>نطاق معرّف يدل على مستقبِل طريقة أو وسيط دالة أو متغير نتيجة هو جسم الدالة المقابل (كتلة محلية).</li>
<li>يبدأ نطاق معرّف ثابت أو متغير معرَّف داخل جسم دالة من نهاية مواصفة الثابت أو المتغير (أو نهاية التعريف بالنسبة لمتغير معرَّف تعريفاً قصيراً) وينتهي عند نهاية الكتلة الحاوية الأعمق.</li>
<li>يبدأ نطاق معرّف نوع أو اسم نوع بديل معرَّف داخل جسم دالة من نهاية المعرّف في مواصفة النوع المقابلة وينتهي عند نهاية الكتلة الحاوية الأعمق.</li>
<li>نطاق التسمية هو جسم كتلة الدالة الأعمق التي تحتوي على تعريف التسمية، لكنه يستثني جميع أجسام الدوال المجهولة المتداخلة في الدالة الحاوية.</li>
<li>حول نطاقات وسائط الأنواع، يُرجى قراءة كتاب <a href="/article/generics/555-type-constraints-and-parameters#type-parameter-scope">Go generics 101</a>.</li>
</ul>
<p>لا نطاقات للمعرّفات الفارغة.</p>
<p>(لاحظ أن <code>iota</code> المعرَّف مسبقاً مرئي فقط في تعريفات الثوابت.)</p>
<p>ربما لاحظت الفرق الطفيف في تعريفات نطاق المعرّفات بين تعريفات الأنواع المحلية والمتغيرات المحلية، والثوابت المحلية وأسماء الأنواع البديلة المحلية. يعني هذا الفرق أن النوع المعرَّف قد يكون قادراً على الإشارة إلى نفسه في تعريفه. إليك مثالاً يُظهر الفرق.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// var v int = v   // خطأ: v غير معرَّف</span>
	<span class="hljs-comment">// const C int = C // خطأ: C غير معرَّف</span>
	<span class="hljs-comment">/*
	type T = struct {
		*T    // خطأ: T يستخدم &lt;T&gt;
		x []T // خطأ: T يستخدم &lt;T&gt;
	}
	*/</span>

	<span class="hljs-comment">// تعريفات الأنواع التالية كلها صالحة.</span>
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
		*T
		x []T
	}
	<span class="hljs-keyword">type</span> A [<span class="hljs-number">5</span>]*A
	<span class="hljs-keyword">type</span> S []S
	<span class="hljs-keyword">type</span> M <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]M
	<span class="hljs-keyword">type</span> F <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(F)</span></span> F
	<span class="hljs-keyword">type</span> Ch <span class="hljs-keyword">chan</span> Ch
	<span class="hljs-keyword">type</span> P *P

	<span class="hljs-comment">// ...</span>
	<span class="hljs-keyword">var</span> p P
	p = &amp;p
	p = ***********************p
	***********************p = p

	<span class="hljs-keyword">var</span> s = <span class="hljs-built_in">make</span>(S, <span class="hljs-number">3</span>)
	s[<span class="hljs-number">0</span>] = s
	s = s[<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>][<span class="hljs-number">0</span>]

	<span class="hljs-keyword">var</span> m = M{}
	m[<span class="hljs-number">1</span>] = m
	m = m[<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>][<span class="hljs-number">1</span>]
}
</code></pre>
<p>لاحظ أن استدعاء <code>fmt.Print(s)</code> واستدعاء <code>fmt.Print(m)</code> يؤديان كلاهما إلى panic (بسبب طفح المكدس).</p>
<p>والفرق في النطاق بين التعريفات على مستوى الحزمة والتعريفات المحلية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// هنا المعرّفان في كل سطر هما</span>
<span class="hljs-comment">// المعرّف نفسه. المعرّفان الأيمنان ليسا</span>
<span class="hljs-comment">// المعرّفين المعرَّفين مسبقاً. بل هما</span>
<span class="hljs-comment">// نفس المعرّف الأيسر في كل سطر. لذا</span>
<span class="hljs-comment">// يفشل السطران معاً في التصريف.</span>
<span class="hljs-comment">/*
const iota = iota // خطأ: حلقة تعريف ثابت
var true = true   // خطأ: حلقة فحص الأنواع
*/</span>

<span class="hljs-keyword">var</span> a = b <span class="hljs-comment">// يمكن الإشارة إلى متغيرات معرَّفة لاحقاً</span>
<span class="hljs-keyword">var</span> b = <span class="hljs-number">123</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// المعرّفان في الجانب الأيمن في</span>
	<span class="hljs-comment">// السطرين التاليين هما المعرَّفان مسبقاً.</span>
	<span class="hljs-keyword">const</span> <span class="hljs-literal">iota</span> = <span class="hljs-literal">iota</span> <span class="hljs-comment">// صحيح</span>
	<span class="hljs-keyword">var</span> <span class="hljs-literal">true</span> = <span class="hljs-literal">true</span>   <span class="hljs-comment">// صحيح</span>
	_ = <span class="hljs-literal">true</span>

	<span class="hljs-comment">// تفشل الأسطر التالية في التصريف، لأن</span>
	<span class="hljs-comment">// c يشير إلى متغير d معرَّف لاحقاً.</span>
	<span class="hljs-comment">/*
	var c = d
	var d = 123
	_ = c
	*/</span>
}
</code></pre>
<h2 id="حجب-المعرفات">حجب المعرّفات</h2>
<p>باستثناء التسميات، يمكن حجب معرّف معرَّف في كتلة شيفرة خارجية بالمعرّف نفسه المعرَّف في كتل شيفرة متداخلة (مباشرةً أو غير مباشرة) في الكتلة الخارجية.</p>
<p>لا يمكن حجب التسميات.</p>
<p>إذا حُجب معرّف، فإن نطاقه سيستثني نطاقات المعرّفات الحاجبة له.</p>
<p>فيما يلي مثال مثير للاهتمام. تحتوي الشيفرة على 6 متغيرات معرَّفة باسم <code>x</code>. ويحجب كل <code>x</code> معرَّف في كتلة أعمق كل متغيرات <code>x</code> المعرَّفة في كتل أقل عمقاً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> p0, p1, p2, p3, p4, p5 *<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> x = <span class="hljs-number">9999</span> <span class="hljs-comment">// x#0</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	p0 = &amp;x
	<span class="hljs-keyword">var</span> x = <span class="hljs-number">888</span>  <span class="hljs-comment">// x#1</span>
	p1 = &amp;x
	<span class="hljs-keyword">for</span> x := <span class="hljs-number">70</span>; x &lt; <span class="hljs-number">77</span>; x++ {  <span class="hljs-comment">// x#2</span>
		p2 = &amp;x
		x := x - <span class="hljs-number">70</span> <span class="hljs-comment">//  // x#3</span>
		p3 = &amp;x
		<span class="hljs-keyword">if</span> x := x - <span class="hljs-number">3</span>; x &gt; <span class="hljs-number">0</span> { <span class="hljs-comment">// x#4</span>
			p4 = &amp;x
			x := -x <span class="hljs-comment">// x#5</span>
			p5 = &amp;x
		}
	}

	<span class="hljs-comment">// 9999 888 77 6 3 -3</span>
	fmt.Println(*p0, *p1, *p2, *p3, *p4, *p5)
}
</code></pre>
<p>مثال آخر: يطبع البرنامج التالي <code>Sheep Goat</code> بدلاً من <code>Sheep Sheep</code>. يُرجى قراءة التعليقات للتفسيرات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span> {
	fmt.Print(<span class="hljs-string">&quot;Goat&quot;</span>)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span> {
		fmt.Print(<span class="hljs-string">&quot;Sheep&quot;</span>)
		<span class="hljs-keyword">if</span> b {
			fmt.Print(<span class="hljs-string">&quot; &quot;</span>)
			f(!b) <span class="hljs-comment">// الـ f هو f على مستوى الحزمة.</span>
		}
	}
	f(<span class="hljs-literal">true</span>) <span class="hljs-comment">// الـ f هو f المحلي.</span>
}
</code></pre>
<p>إذا عدّلنا البرنامج أعلاه كما هو موضّح فيما يلي، فسيطبع <code>Sheep Sheep</code>.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span>
	f = <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(b <span class="hljs-type">bool</span>)</span></span> {
		fmt.Print(<span class="hljs-string">&quot;Sheep&quot;</span>)
		<span class="hljs-keyword">if</span> b {
			fmt.Print(<span class="hljs-string">&quot; &quot;</span>)
			f(!b) <span class="hljs-comment">// الـ f هو أيضاً f المحلي الآن.</span>
		}
	}
	f(<span class="hljs-literal">true</span>)
}
</code></pre>
<p>في بعض الحالات، عندما تُحجب المعرّفات بمتغيرات معرَّفة بتعريفات متغيرات قصيرة، قد يلتبس على بعض الـ gophers الجدد ما إذا كان المتغير في تعريف متغير قصير مُعاداً تعريفه أم معرَّفاً من جديد. يُظهر المثال التالي (الذي يحتوي على أخطاء) الفخ الشهير في Go. لقد وقع فيه كل gopher تقريباً في أيامه الأولى من استخدام Go.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;strconv&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">parseInt</span><span class="hljs-params">(s <span class="hljs-type">string</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">error</span>) {
	n, err := strconv.Atoi(s)
	<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
		<span class="hljs-comment">// قد يعتقد بعض الـ gophers الجدد أن err متغير</span>
		<span class="hljs-comment">// معرَّف بالفعل في تعريف المتغير القصير التالي.</span>
		<span class="hljs-comment">// لكن في الحقيقة، كل من b و err معرَّفان</span>
		<span class="hljs-comment">// تعريفاً جديداً هنا. ومتغير err المعرَّف</span>
		<span class="hljs-comment">// تعريفاً جديداً يحجب متغير err المعرَّف</span>
		<span class="hljs-comment">// أعلاه.</span>
		b, err := strconv.ParseBool(s)
		<span class="hljs-keyword">if</span> err != <span class="hljs-literal">nil</span> {
			<span class="hljs-keyword">return</span> <span class="hljs-number">0</span>, err
		}

		<span class="hljs-comment">// إذا وصل التنفيذ إلى هنا، فقد يتوقع بعض</span>
		<span class="hljs-comment">// الـ gophers الجدد إرجاع خطأ nil.</span>
		<span class="hljs-comment">// لكن في الواقع، سيُرجَع الخطأ الخارجي</span>
		<span class="hljs-comment">// غير الـ nil بدلاً من ذلك، لأن نطاق متغير</span>
		<span class="hljs-comment">// err الداخلي ينتهي عند نهاية شرط</span>
		<span class="hljs-comment">// if الخارجي.</span>
		<span class="hljs-keyword">if</span> b {
			n = <span class="hljs-number">1</span>
		}
	}
	<span class="hljs-keyword">return</span> n, err
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(parseInt(<span class="hljs-string">&quot;TRUE&quot;</span>))
}
</code></pre>
<p>الناتج:</p>
<pre><code>
1 strconv.Atoi: parsing &quot;TRUE&quot;: invalid syntax
</code></pre>
<p>لدى Go <a href="/article/fundamentals/keywords-and-identifiers#keyword">25 كلمة مفتاحية</a> فقط. لا يمكن استخدام الكلمات المفتاحية كمعرّفات. وكثير من الكلمات المألوفة في Go ليست كلمات مفتاحية، مثل <code>int</code> و <code>bool</code> و <code>string</code> و <code>len</code> و <code>cap</code> و <code>nil</code> وغيرها. إنها مجرد معرّفات معرَّفة مسبقاً (مدمجة). وهذه المعرّفات المعرَّفة مسبقاً معرَّفة في كتلة الكون، لذا يمكن للمعرّفات المعرَّفة حسب الطلب أن تحجبها. إليك مثالاً غريباً تُحجب فيه معرّفات كثيرة معرَّفة مسبقاً. وهو يُصرَّف ويعمل بشكل سليم.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-comment">// يحجب معرّف الدالة المدمجة &quot;len&quot;.</span>
<span class="hljs-keyword">const</span> <span class="hljs-built_in">len</span> = <span class="hljs-number">3</span>
<span class="hljs-comment">// يحجب معرّف الثابت المدمج &quot;true&quot;.</span>
<span class="hljs-keyword">var</span> <span class="hljs-literal">true</span> = <span class="hljs-number">0</span>
<span class="hljs-comment">// يحجب معرّف المتغير المدمج &quot;nil&quot;.</span>
<span class="hljs-keyword">type</span> <span class="hljs-literal">nil</span> <span class="hljs-keyword">struct</span> {}
<span class="hljs-comment">// يحجب معرّف النوع المدمج &quot;int&quot;.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">int</span><span class="hljs-params">()</span></span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(<span class="hljs-string">&quot;a weird program&quot;</span>)
	<span class="hljs-keyword">var</span> output = fmt.Println

	<span class="hljs-comment">// يحجب استيراد الحزمة &quot;fmt&quot;.</span>
	<span class="hljs-keyword">var</span> fmt = [<span class="hljs-built_in">len</span>]<span class="hljs-literal">nil</span>{{}, {}, {}}
	<span class="hljs-comment">// عذراً، &quot;len&quot; ثابت.</span>
	<span class="hljs-comment">// var n = len(fmt)</span>
	<span class="hljs-comment">// استخدم دالة cap المدمجة بدلاً منها، :(</span>
	<span class="hljs-keyword">var</span> n = <span class="hljs-built_in">cap</span>(fmt)

	<span class="hljs-comment">// تتبع الكلمة المفتاحية &quot;for&quot; كتلة شيفرة</span>
	<span class="hljs-comment">// محلية ضمنية واحدة وكتلة شيفرة محلية</span>
	<span class="hljs-comment">// صريحة واحدة. ويحجب متغير التكرار</span>
	<span class="hljs-comment">// &quot;true&quot; المتغير &quot;true&quot; على مستوى الحزمة</span>
	<span class="hljs-comment">// المعرَّف أعلاه.</span>
	<span class="hljs-keyword">for</span> <span class="hljs-literal">true</span> := <span class="hljs-number">0</span>; <span class="hljs-literal">true</span> &lt; n; <span class="hljs-literal">true</span>++ {
		<span class="hljs-comment">// يحجب الثابت المدمج &quot;false&quot;.</span>
		<span class="hljs-keyword">var</span> <span class="hljs-literal">false</span> = fmt[<span class="hljs-literal">true</span>]
		<span class="hljs-comment">// المتغير &quot;true&quot; المعرَّف تعريفاً</span>
		<span class="hljs-comment">// جديداً يحجب متغير التكرار &quot;true&quot;.</span>
		<span class="hljs-keyword">var</span> <span class="hljs-literal">true</span> = <span class="hljs-literal">true</span>+<span class="hljs-number">1</span>
		<span class="hljs-comment">// عذراً، &quot;fmt&quot; مصفوفة وليست حزمة.</span>
		<span class="hljs-comment">// fmt.Println(true, false)</span>
		output(<span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>)
	}
}
</code></pre>
<p>الناتج:</p>
<pre><code>
a weird program
1 {}
2 {}
3 {}
</code></pre>
<p>نعم، هذا المثال متطرف. فهو يحتوي على كثير من الممارسات السيئة. حجب المعرّفات مفيد، لكن يُرجى عدم الإفراط في استخدامه.</p>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
