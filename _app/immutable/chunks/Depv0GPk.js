const s="888-the-status-quo-of-go-custom-generics",a="generics",n="الوضع الراهن للأجناس العامة المخصّصة في Go",p=[{depth:2,id:"تضمين-وسائط-النوع-غير-مسموح-به-حاليا",text:"تضمين وسائط النوع غير مسموح به حالياً"},{depth:2,id:"لا-تحسب-مجموعة-طرق-القيد-بالكامل-في-بعض-الحالات",text:"لا تُحسب مجموعة طرق القيد بالكامل في بعض الحالات"},{depth:2,id:"لا-توجد-طرق-لتحديد-مجموعة-حقول-لقيد",text:"لا توجد طرق لتحديد مجموعة حقول لقيد"},{depth:2,id:"لا-يمكن-الوصول-إلى-حقول-قيم-وسائط-النوع",text:"لا يمكن الوصول إلى حقول قيم وسائط النوع"},{depth:2,id:"لا-تدعم-كتل-الشيفرة-type-switch-على-قيم-وسائط-النوع-حاليا",text:"لا تُدعم كتل الشيفرة type-switch على قيم وسائط النوع حالياً"},{depth:2,id:"لا-تدعم-الطرق-العامة",text:"لا تُدعم الطرق العامة"},{depth:2,id:"لا-توجد-طرق-لإنشاء-قيد-يسمح-بإسنادات-تتضمن-أنواعا-ذات-أنواع-كامنة-غير-محددة",text:"لا توجد طرق لإنشاء قيد يسمح بإسنادات تتضمّن أنواعاً ذات أنواع كامنة غير محدّدة"},{depth:2,id:"لا-توجد-طرق-لإنشاء-قيد-يسمح-بتحويلات-تتضمن-أنواعا-ذات-أنواع-كامنة-غير-محددة",text:"لا توجد طرق لإنشاء قيد يسمح بتحويلات تتضمّن أنواعاً ذات أنواع كامنة غير محدّدة"},{depth:2,id:"لا-توجد-طرق-لإنشاء-قيد-لا-تحققه-إلا-أنواع-الواجهات-أو-الأنواع-غير-الواجهية",text:"لا توجد طرق لإنشاء قيد لا تحققه إلا أنواع الواجهات أو الأنواع غير الواجهية"}],l=`<p>شرحت الفصول السابقة المعرفة الأساسية عن الأجناس العامة المخصّصة في Go. وسيسرد هذا الفصل بعض الميزات الناقصة في التصميم والتطبيق الحاليين للأجناس العامة المخصّصة في Go.</p>
<h2 id="تضمين-وسائط-النوع-غير-مسموح-به-حاليا">تضمين وسائط النوع غير مسموح به حالياً</h2>
<p>بسبب تعقيدات التصميم والتطبيق، حالياً (Go 1.25)، لا يُسمح بتضمين وسائط النوع في أنواع الواجهات ولا في أنواع البنى.</p>
<p>مثلاً، تعريف النوع التالي غير قانوني.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Derived[Base any] <span class="hljs-keyword">struct</span> {
	Base <span class="hljs-comment">// خطأ</span>

	x <span class="hljs-type">bool</span>
}
</code></pre>
<p>يرجى الاطلاع على <a href="https://github.com/golang/go/issues/43621">هذه المسألة</a> لمعرفة الأسباب.</p>
<h2 id="لا-تحسب-مجموعة-طرق-القيد-بالكامل-في-بعض-الحالات">لا تُحسب مجموعة طرق القيد بالكامل في بعض الحالات</h2>
<p>تنص مواصفة Go على ما يلي:</p>
<blockquote>
<p>مجموعة طرق نوع الواجهة هي تقاطع مجموعات طرق كل نوع في مجموعة أنواع الواجهة.</p>
</blockquote>
<p>لكن حالياً (سلسلة أدوات Go 1.25)، تُحسب في مجموعات الطرق فقط الطرق المحدّدة صراحةً في أنواع الواجهات. مثلاً، في الشيفرة التالية، ينبغي أن تحتوي مجموعة طرق القيد على كل من <code>Foo</code> و<code>Bar</code>، وينبغي أن تُصرَّف الشيفرة دون مشاكل، لكنها لا تُصرَّف (اعتباراً من سلسلة أدوات Go 1.25).</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span>{}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(S)</span></span> Bar() {}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">interface</span> {
	S
	Foo()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foobar</span>[<span class="hljs-title">T</span> <span class="hljs-title">C</span>]<span class="hljs-params">(v T)</span></span> {
	v.Foo() <span class="hljs-comment">// حسن</span>
	v.Bar() <span class="hljs-comment">// v.Bar غير معرّفة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>من المقرر <a href="https://github.com/golang/go/issues/51183">إزالة هذا القيد في إصدارات سلسلة أدوات Go المستقبلية</a>.</p>
<h2 id="لا-توجد-طرق-لتحديد-مجموعة-حقول-لقيد">لا توجد طرق لتحديد مجموعة حقول لقيد</h2>
<p>نعلم أن نوع الواجهة قد يحدّد مجموعة طرق. لكن حتى الآن (Go 1.25)، لا يمكنه تحديد مجموعة حقول (بنية).</p>
<p>يوجد اقتراح بهذا الشأن: <a href="https://github.com/golang/go/issues/51259">https://github.com/golang/go/issues/51259</a>.</p>
<p>قد يُرفع هذا القيد في إصدارات Go المستقبلية.</p>
<h2 id="لا-يمكن-الوصول-إلى-حقول-قيم-وسائط-النوع">لا يمكن الوصول إلى حقول قيم وسائط النوع</h2>
<p>حالياً (Go 1.25)، حتى لو كانت جميع الأنواع في مجموعة أنواع قيد ما بنى وتشترك في بعض الحقول الشائعة، فلا تزال الحقول الشائعة غير قابلة للاستخدام.</p>
<p>مثلاً، تفشل جميع الدوال العامة في المثال التالي في التصريف.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> S1 <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span>
}

<span class="hljs-keyword">type</span> S2 <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span> <span class="hljs-string">\`json:X\`</span>
}

<span class="hljs-keyword">type</span> S3 <span class="hljs-keyword">struct</span> {
	X <span class="hljs-type">int</span>
	Z <span class="hljs-type">bool</span>
}

<span class="hljs-keyword">type</span> S4 <span class="hljs-keyword">struct</span> {
	S1
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">F12</span>[<span class="hljs-title">T</span> <span class="hljs-title">S1</span> | <span class="hljs-title">S2</span>]<span class="hljs-params">(v T)</span></span> {
	_ = v.X <span class="hljs-comment">// خطأ: v.x غير معرّفة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">F13</span>[<span class="hljs-title">T</span> <span class="hljs-title">S1</span> | <span class="hljs-title">S3</span>]<span class="hljs-params">(v T)</span></span> {
	_ = v.X <span class="hljs-comment">// خطأ: v.x غير معرّفة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">F14</span>[<span class="hljs-title">T</span> <span class="hljs-title">S1</span> | <span class="hljs-title">S4</span>]<span class="hljs-params">(v T)</span></span> {
	_ = v.X <span class="hljs-comment">// خطأ: v.x غير معرّفة</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {}
</code></pre>
<p>وفي حالة خاصة، لا تُصرَّف الشيفرة التالية أيضاً.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span>{x, y, z <span class="hljs-type">int</span>}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">mod</span>[<span class="hljs-title">T</span> <span class="hljs-title">S</span>]<span class="hljs-params">(v T)</span></span> {
	_ = v.x <span class="hljs-comment">// خطأ: v.x غير معرّفة</span>
}
</code></pre>
<p>يتمثل أحد الحلول المؤقتة (المطوّلة جداً) في تحديد/تعريف بعض طرق الجلب (getter) والتعيين (setter) للقيود والأنواع الملموسة المعنية.</p>
<p>أُضيف هذا القيد (الموصوف في القسم الحالي) <a href="https://github.com/golang/go/issues/51576">قبل إصدار Go 1.18 بقليل</a>. وقد يُزال ابتداءً من إصدار Go مستقبلي.</p>
<h2 id="لا-تدعم-كتل-الشيفرة-type-switch-على-قيم-وسائط-النوع-حاليا">لا تُدعم كتل الشيفرة <code>type-switch</code> على قيم وسائط النوع حالياً</h2>
<p>ذُكر أن <a href="/article/generics/555-type-constraints-and-parameters#type-parameters-are-interfaces">وسيط النوع هو نوع واجهة من منظور دلالي</a>. ومن ناحية أخرى، لوسيط النوع ازدواجية موجة-جسيم. فهو في بعض الحالات يتصرّف كالأنواع الموجودة في مجموعة أنواعه.</p>
<p>حتى الآن (Go 1.25)، لا يمكن تأكيد قيم وسائط النوع. وتفشل الدالتان التاليتان معاً في التصريف.</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tab</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">(x T)</span></span> {
	<span class="hljs-keyword">if</span> n, ok := x.(<span class="hljs-type">int</span>); ok { <span class="hljs-comment">// خطأ</span>
		_ = n
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">kol</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x T
	<span class="hljs-keyword">switch</span> x.(<span class="hljs-keyword">type</span>) { <span class="hljs-comment">// خطأ</span>
	<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
	<span class="hljs-keyword">case</span> []<span class="hljs-type">bool</span>:
	<span class="hljs-keyword">default</span>:
	}
}
</code></pre>
<p>تُصرَّف النسختان المعدَّلتان التاليتان من الدالتين أعلاه دون مشاكل:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">tab2</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">(x T)</span></span> {
	<span class="hljs-keyword">if</span> n, ok := any(x).(<span class="hljs-type">int</span>); ok {
		_ = n
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">kol2</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x T
	<span class="hljs-keyword">switch</span> any(x).(<span class="hljs-keyword">type</span>) {
	<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
	<span class="hljs-keyword">case</span> []<span class="hljs-type">bool</span>:
	<span class="hljs-keyword">default</span>:
	}
}
</code></pre>
<p>يوجد اقتراح لاستخدام كتل الشيفرة <code>type-switch</code> مباشرةً على وسائط النوع، هكذا:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">kol3</span>[<span class="hljs-title">T</span> <span class="hljs-title">any</span>]<span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">switch</span> T {
	<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>:
	<span class="hljs-keyword">case</span> []<span class="hljs-type">bool</span>:
	<span class="hljs-keyword">default</span>:
	}
}
</code></pre>
<p>يرجى متابعة <a href="https://github.com/golang/go/issues/45380">هذه المسألة</a> لمعرفة تقدّم هذه المشكلة.</p>
<h2 id="لا-تدعم-الطرق-العامة">لا تُدعم الطرق العامة</h2>
<p>حالياً (Go 1.25)، وبسبب صعوبات التصميم والتطبيق، لا <a href="https://go.googlesource.com/proposal/+/refs/heads/master/design/43651-type-parameters.md#methods-may-not-take-additional-type-arguments">تُدعم</a> الطرق العامة (وليست طرق الأنواع العامة).</p>
<p>مثلاً، الشيفرة التالية غير قانونية.</p>
<pre><code class="language-go"><span class="hljs-keyword">import</span> <span class="hljs-string">&quot;sync&quot;</span>

<span class="hljs-keyword">type</span> Lock <span class="hljs-keyword">struct</span> {
	mu sync.Mutex
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(l *Lock)</span></span> Inc[T ~<span class="hljs-type">uint32</span> | ~<span class="hljs-type">uint64</span>](x *T) {
	l.Lock()
	<span class="hljs-keyword">defer</span> l.Unlock()
	*x++
}
</code></pre>
<p>كم عدد الطرق الملموسة التي يملكها النوع <code>Lock</code>؟ لا نهائي! لأنه توجد أنواع uint32 وuint64 لا نهائية. وهذا يجلب صعوبات كبيرة لجعل الحزمة القياسية <code>reflect</code> تحافظ على التوافق العكسي.</p>
<p>توجد <a href="https://github.com/golang/go/issues/49085">مسألة</a> بهذا الشأن.</p>
<h2 id="لا-توجد-طرق-لإنشاء-قيد-يسمح-بإسنادات-تتضمن-أنواعا-ذات-أنواع-كامنة-غير-محددة">لا توجد طرق لإنشاء قيد يسمح بإسنادات تتضمّن أنواعاً ذات أنواع كامنة غير محدّدة</h2>
<p>ولا توجد قيود مُعلنة مسبقاً مثل القيدين المفترضين <code>assignableTo</code> و<code>assignableFrom</code> التاليين.</p>
<pre><code class="language-go"><span class="hljs-comment">// هذه الدوال لا تُصرَّف.</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">yex0</span>[<span class="hljs-title">Tx</span> <span class="hljs-title">assignableTo</span>[<span class="hljs-title">Ty</span>], <span class="hljs-title">Ty</span> <span class="hljs-title">assignableFrom</span>[<span class="hljs-title">Tx</span>]]<span class="hljs-params">(x Tx, y Ty)</span></span> {
	y = x
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">yex1</span>[<span class="hljs-title">Tx</span> <span class="hljs-title">any</span>, <span class="hljs-title">Ty</span> <span class="hljs-title">assignableFrom</span>[<span class="hljs-title">Tx</span>]]<span class="hljs-params">(x Tx, y Ty)</span></span> {
	y = x
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">yex2</span>[<span class="hljs-title">Tx</span> <span class="hljs-title">assignableTo</span>[<span class="hljs-title">Ty</span>], <span class="hljs-title">Ty</span> <span class="hljs-title">any</span>]<span class="hljs-params">(x Tx, y Ty)</span></span> {
	y = x
}
</code></pre>
<h2 id="لا-توجد-طرق-لإنشاء-قيد-يسمح-بتحويلات-تتضمن-أنواعا-ذات-أنواع-كامنة-غير-محددة">لا توجد طرق لإنشاء قيد يسمح بتحويلات تتضمّن أنواعاً ذات أنواع كامنة غير محدّدة</h2>
<p>ولا توجد <a href="https://go.googlesource.com/proposal/+/refs/heads/master/design/43651-type-parameters.md#no-way-to-express-convertibility">قيود مُعلنة مسبقاً</a> مثل القيدين المفترضين <code>convertibleTo</code> و<code>convertibleFrom</code> التاليين.</p>
<pre><code class="language-go"><span class="hljs-comment">// هذه الدالة لا تُصرَّف.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">x2y</span>[<span class="hljs-title">Tx</span> <span class="hljs-title">convertibleTo</span>[<span class="hljs-title">Ty</span>], <span class="hljs-title">Ty</span> <span class="hljs-title">convertibleFrom</span>[<span class="hljs-title">Tx</span>],</span>
		<span class="hljs-comment">// معطى القيمة الثاني</span>
		<span class="hljs-comment">// لأغراض استنتاج النوع.</span>
		](xs []Tx, _ Ty) []Ty {
	<span class="hljs-keyword">if</span> xs == <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
	}
	ys := <span class="hljs-built_in">make</span>([]Ty, <span class="hljs-built_in">len</span>(xs))
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> xs {
		ys[i] = Ty(xs[i])
	}
	<span class="hljs-keyword">return</span> ys
}

<span class="hljs-keyword">var</span> bs = []<span class="hljs-type">byte</span>{<span class="hljs-number">61</span>, <span class="hljs-number">62</span>, <span class="hljs-number">63</span>, <span class="hljs-number">64</span>, <span class="hljs-number">65</span>, <span class="hljs-number">66</span>}
<span class="hljs-keyword">var</span> ss = x2y(bs, <span class="hljs-string">&quot;&quot;</span>)
<span class="hljs-keyword">var</span> is = x2y(bs, <span class="hljs-number">0</span>)
<span class="hljs-keyword">var</span> fs = x2y(bs, <span class="hljs-number">.0</span>)
</code></pre>
<p>حالياً، يوجد تطبيق بديل غير أنيق:</p>
<pre><code class="language-go"><span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">x2y</span>[<span class="hljs-title">Tx</span> <span class="hljs-title">any</span>, <span class="hljs-title">Ty</span> <span class="hljs-title">any</span>]<span class="hljs-params">(xs []Tx, f <span class="hljs-keyword">func</span>(Tx)</span></span> Ty) []Ty {
	<span class="hljs-keyword">if</span> xs == <span class="hljs-literal">nil</span> {
		<span class="hljs-keyword">return</span> <span class="hljs-literal">nil</span>
	}
	ys := <span class="hljs-built_in">make</span>([]Ty, <span class="hljs-built_in">len</span>(xs))
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> xs {
		ys[i] = f(xs[i])
	}
	<span class="hljs-keyword">return</span> ys
}

<span class="hljs-keyword">var</span> bs = []<span class="hljs-type">byte</span>{<span class="hljs-number">61</span>, <span class="hljs-number">62</span>, <span class="hljs-number">63</span>, <span class="hljs-number">64</span>, <span class="hljs-number">65</span>, <span class="hljs-number">66</span>}
<span class="hljs-keyword">var</span> ss = x2y(bs, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-type">string</span>(x)
})
<span class="hljs-keyword">var</span> is = x2y(bs, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-type">int</span>(x)
})
<span class="hljs-keyword">var</span> fs = x2y(bs, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">byte</span>)</span></span> <span class="hljs-type">float64</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-type">float64</span>(x)
})
</code></pre>
<p>يحتاج الحل البديل إلى دالة رد نداء، مما يجعل الشيفرة مطوّلة جداً وأقل كفاءة بكثير، مع أنني أعترف بأن له حالات استخدام أكثر.</p>
<h2 id="لا-توجد-طرق-لإنشاء-قيد-لا-تحققه-إلا-أنواع-الواجهات-أو-الأنواع-غير-الواجهية">لا توجد طرق لإنشاء قيد لا تحققه إلا أنواع الواجهات أو الأنواع غير الواجهية</h2>
<p>لا توجد طرق.</p>
`,t={slug:s,group:a,title:n,headings:p,html:l};export{t as default,a as group,p as headings,l as html,s as slug,n as title};
