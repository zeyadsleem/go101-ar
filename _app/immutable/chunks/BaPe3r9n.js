const s="reflection",n="fundamentals",a="الانعكاس في Go",e=[{depth:2,id:"نظرة-عامة-على-الانعكاس-في-go",text:"نظرة عامة على الانعكاس في Go"},{depth:2,id:"نوع-reflecttype-وقيمه",text:"نوع reflect.Type وقيمه"},{depth:2,id:"نوع-reflectvalue-وقيمه",text:"نوع reflect.Value وقيمه"}],l=`<p>Go لغة ساكنة (static language) ذات دعم جيد للانعكاس. سيشرح باقي هذا المقال وظائف الانعكاس الموفَّرة في الحزمة القياسية <code>reflect</code>.</p>
<p>من المفيد جدًا قراءة مقالَي <a href="/article/fundamentals/type-system-overview">نظرة عامة على نظام الأنواع في Go</a> و<a href="/article/fundamentals/interface">الواجهات في Go</a> قبل قراءة باقي هذا المقال.</p>
<h2 id="نظرة-عامة-على-الانعكاس-في-go">نظرة عامة على الانعكاس في Go</h2>
<p>يجلب الانعكاس في Go العديد من الوظائف الديناميكية إلى برمجة Go. وتعتمد العديد من حزم الشيفرة القياسية، مثل حزمتَي <code>fmt</code> و<code>encoding</code>، اعتمادًا كبيرًا على وظائف الانعكاس.</p>
<p>يمكننا فحص قيم Go من خلال قيم النوعين <code>Type</code> و<code>Value</code> المعرَّفين في الحزمة القياسية <code>reflect</code>. وسيعرض باقي هذا المقال بعض الأمثلة على كيفية استخدام قيم هذين النوعين.</p>
<p>أحد أهداف تصميم الانعكاس في Go هو أن تكون أي عملية غير انعكاسية قابلة للتطبيق أيضًا بالطرق الانعكاسية. ولأسباب شتى، لم يتحقق هذا الهدف بنسبة 100 بالمئة. ومع ذلك، يمكن الآن تطبيق معظم العمليات غير الانعكاسية بالطرق الانعكاسية. ومن ناحية أخرى، يمكننا عبر الطرق الانعكاسية تنفيذ بعض العمليات التي يستحيل تحقيقها بالطرق غير الانعكاسية. وستُذكر في الأقسام التالية العمليات التي لا يمكن تحقيقها إلا بالطرق الانعكاسية.</p>
<h2 id="نوع-reflecttype-وقيمه">نوع <code>reflect.Type</code> وقيمه</h2>
<p>في Go، يمكننا إنشاء قيمة <code>reflect.Type</code> من أي قيمة غير واجهية عبر استدعاء الدالة <code>reflect.TypeOf</code>. وتمثّل قيمة <code>reflect.Type</code> الناتجة نوع القيمة غير الواجهية. وبالتأكيد، يمكننا أيضًا تمرير قيمة واجهية إلى استدعاء الدالة <code>reflect.TypeOf</code>، لكن الاستدعاء سيعيد قيمة <code>reflect.Type</code> تمثّل النوع الديناميكي للقيمة الواجهية. في الواقع، للدالة <code>reflect.TypeOf</code> وسيط واحد فقط من النوع <code>interface{}</code>، وهي تعيد دائمًا قيمة <code>reflect.Type</code> تمثّل النوع الديناميكي للوسيط الواجهي الوحيد. وللحصول على قيمة <code>reflect.Type</code> تمثّل نوع واجهة باستخدام الدالة <code>reflect.TypeOf</code>، يجب علينا استخدام طرق غير مباشرة ستُقدَّم أدناه لتحقيق هذا الهدف.</p>
<p>منذ Go 1.22، يمكننا أيضًا استخدام <a href="https://docs.go101.org/std/pkg/reflect.html#name-TypeFor">الدالة <code>reflect.TypeFor</code></a> للحصول على قيمة <code>reflect.Type</code> تمثّل نوعًا معروفًا في وقت التصريف. وقد يكون النوع المعروف في وقت التصريف إما غير واجهي أو واجهيًا.</p>
<p>نوع <code>reflect.Type</code> هو نوع واجهة. وهو <a href="https://golang.org/pkg/reflect/#Type">يحدد عدة طرق</a>. يمكننا استدعاء هذه الطرق لفحص معلومات النوع الذي تمثّله قيمة المستقبِل <code>reflect.Type</code>. وبعض هذه الطرق ينطبق على جميع <a href="https://golang.org/pkg/reflect/#Kind">أصناف الأنواع</a>، وبعضها خاص بصنف واحد أو عدة أصناف. يُرجى قراءة توثيق كل طريقة للتفاصيل. وسيُنتج استدعاء إحدى هذه الطرق عبر قيمة مستقبِل <code>reflect.Type</code> غير مناسبة panic.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> A = [<span class="hljs-number">16</span>]<span class="hljs-type">int16</span>
	<span class="hljs-keyword">var</span> c &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-keyword">map</span>[A][]<span class="hljs-type">byte</span>
	tc := reflect.TypeOf(c)
	fmt.Println(tc.Kind())    <span class="hljs-comment">// chan</span>
	fmt.Println(tc.ChanDir()) <span class="hljs-comment">// &lt;-chan</span>
	tm := tc.Elem()
	ta, tb := tm.Key(), tm.Elem()
	<span class="hljs-comment">// السطر التالي يطبع: map array slice</span>
	fmt.Println(tm.Kind(), ta.Kind(), tb.Kind())
	tx, ty := ta.Elem(), tb.Elem()

	<span class="hljs-comment">// byte هو اسم بديل لـ uint8</span>
	fmt.Println(tx.Kind(), ty.Kind()) <span class="hljs-comment">// int16 uint8</span>
	fmt.Println(tx.Bits(), ty.Bits()) <span class="hljs-comment">// 16 8</span>
	fmt.Println(tx.ConvertibleTo(ty)) <span class="hljs-comment">// true</span>
	fmt.Println(tb.ConvertibleTo(ta)) <span class="hljs-comment">// false</span>

	<span class="hljs-comment">// نوعا الشريحة والخريطة غير قابلين للمقارنة.</span>
	fmt.Println(tb.Comparable()) <span class="hljs-comment">// false</span>
	fmt.Println(tm.Comparable()) <span class="hljs-comment">// false</span>
	fmt.Println(ta.Comparable()) <span class="hljs-comment">// true</span>
	fmt.Println(tc.Comparable()) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>يوجد <a href="https://golang.org/pkg/reflect/#Kind">26 صنفًا من الأنواع</a> في Go.</p>
<p>في المثال أعلاه، نستخدم الطريقة <code>Elem</code> للحصول على أنواع العناصر لبعض أنواع الحاويات (نوع قناة ونوع خريطة ونوع شريحة ونوع مصفوفة). في الواقع، يمكننا أيضًا استخدام هذه الطريقة للحصول على النوع الأساسي لنوع مؤشر. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T []<span class="hljs-keyword">interface</span>{m()}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(T)</span></span> m() {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	tp := reflect.TypeOf(<span class="hljs-built_in">new</span>(<span class="hljs-keyword">interface</span>{}))
	tt := reflect.TypeOf(T{})
	fmt.Println(tp.Kind(), tt.Kind()) <span class="hljs-comment">// ptr slice</span>

	<span class="hljs-comment">// احصل على نوعَي واجهة بشكل غير مباشر.</span>
	ti, tim := tp.Elem(), tt.Elem()
	<span class="hljs-comment">// السطر التالي يطبع: interface interface</span>
	fmt.Println(ti.Kind(), tim.Kind())

	fmt.Println(tt.Implements(tim))  <span class="hljs-comment">// true</span>
	fmt.Println(tp.Implements(tim))  <span class="hljs-comment">// false</span>
	fmt.Println(tim.Implements(tim)) <span class="hljs-comment">// true</span>

	<span class="hljs-comment">// كل الأنواع تُنفِّذ أي نوع واجهة فارغة.</span>
	fmt.Println(tp.Implements(ti))  <span class="hljs-comment">// true</span>
	fmt.Println(tt.Implements(ti))  <span class="hljs-comment">// true</span>
	fmt.Println(tim.Implements(ti)) <span class="hljs-comment">// true</span>
	fmt.Println(ti.Implements(ti))  <span class="hljs-comment">// true</span>
}
</code></pre>
<p>يوضح المثال أعلاه أيضًا كيفية الحصول (بشكل غير مباشر) على قيمة <code>reflect.Type</code> تمثّل نوع واجهة.</p>
<p>يمكننا الحصول على جميع أنواع الحقول (لنوع بنية) ومعلومات طرق نوع ما عبر الانعكاس. ويمكننا أيضًا الحصول على معلومات أنواع الوسائط والنتائج لنوع دالة عبر الانعكاس.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> F <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(<span class="hljs-type">string</span>, <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(f F)</span></span> m(s <span class="hljs-type">string</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> f(s, <span class="hljs-number">32</span>)
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(f F)</span></span> M() {}

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span>{m(s <span class="hljs-type">string</span>) <span class="hljs-type">bool</span>; M()}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">struct</span> {
		F F
		i I
	}
	tx := reflect.TypeOf(x)
	fmt.Println(tx.Kind())        <span class="hljs-comment">// struct</span>
	fmt.Println(tx.NumField())    <span class="hljs-comment">// 2</span>
	fmt.Println(tx.Field(<span class="hljs-number">1</span>).Name) <span class="hljs-comment">// i</span>
	<span class="hljs-comment">// مسار الحزمة خاصية أصلية للمحدِّدات</span>
	<span class="hljs-comment">// غير المُصدَّرة (الحقول أو الطرق).</span>
	fmt.Println(tx.Field(<span class="hljs-number">0</span>).PkgPath) <span class="hljs-comment">//</span>
	fmt.Println(tx.Field(<span class="hljs-number">1</span>).PkgPath) <span class="hljs-comment">// main</span>

	tf, ti := tx.Field(<span class="hljs-number">0</span>).Type, tx.Field(<span class="hljs-number">1</span>).Type
	fmt.Println(tf.Kind())               <span class="hljs-comment">// func</span>
	fmt.Println(tf.IsVariadic())         <span class="hljs-comment">// false</span>
	fmt.Println(tf.NumIn(), tf.NumOut()) <span class="hljs-comment">// 2 1</span>
	t0, t1, t2 := tf.In(<span class="hljs-number">0</span>), tf.In(<span class="hljs-number">1</span>), tf.Out(<span class="hljs-number">0</span>)
	<span class="hljs-comment">// السطر التالي يطبع: string int bool</span>
	fmt.Println(t0.Kind(), t1.Kind(), t2.Kind())

	fmt.Println(tf.NumMethod(), ti.NumMethod()) <span class="hljs-comment">// 1 2</span>
	fmt.Println(tf.Method(<span class="hljs-number">0</span>).Name)              <span class="hljs-comment">// M</span>
	fmt.Println(ti.Method(<span class="hljs-number">1</span>).Name)              <span class="hljs-comment">// m</span>
	_, ok1 := tf.MethodByName(<span class="hljs-string">&quot;m&quot;</span>)
	_, ok2 := ti.MethodByName(<span class="hljs-string">&quot;m&quot;</span>)
	fmt.Println(ok1, ok2) <span class="hljs-comment">// false true</span>
}
</code></pre>
<p>من المثال أعلاه، يمكننا أن نجد ما يلي:</p>
<ol>
<li>بالنسبة للأنواع غير الواجهية، لا تعيد <code>reflect.Type.NumMethod</code> سوى عدد الطرق المُصدَّرة (بما فيها المعلنة ضمنيًا) لنوع ما. ولا يمكننا الحصول على معلومات طريقة غير مُصدَّرة باستخدام الطريقة <code>reflect.Type.MethodByName</code>. أما بالنسبة لأنواع الواجهات فلا توجد هذه القيود (لم تُذكر هذه الحقيقة في توثيق الطريقتين قبل Go 1.16). وينطبق هذا الوضع أيضًا على الطرق المقابلة لنوع <code>reflect.Value</code> المُقدَّم في القسم التالي.</li>
<li>على الرغم من أن استدعاء الطريقة <code>reflect.Type.NumField</code> يعيد عدد جميع الحقول (بما فيها غير المُصدَّرة) لنوع بنية، فإن استخدام الطريقة <code>reflect.Type.FieldByName</code> للحصول على معلومات حقل غير مُصدَّر <a href="https://golang.org/pkg/reflect/#pkg-note-BUG">ليس فكرة جيدة</a>.</li>
</ol>
<p>يمكننا <a href="https://golang.org/pkg/reflect/#StructTag">فحص وسوم حقول البنيات عبر الانعكاس</a>. ونوع وسوم حقول البنيات هو <code>reflect.StructTag</code>، وله طريقتان، <code>Get</code> و<code>Lookup</code>، لفحص أزواج المفتاح-القيمة المحددة في وسوم الحقول. مثال على فحص وسوم حقول البنيات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	X    <span class="hljs-type">int</span>  <span class="hljs-string">\`max:&quot;99&quot; min:&quot;0&quot; default:&quot;0&quot;\`</span>
	Y, Z <span class="hljs-type">bool</span> <span class="hljs-string">\`optional:&quot;yes&quot;\`</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := reflect.TypeOf(T{})
	x := t.Field(<span class="hljs-number">0</span>).Tag
	y := t.Field(<span class="hljs-number">1</span>).Tag
	z := t.Field(<span class="hljs-number">2</span>).Tag
	fmt.Println(reflect.TypeOf(x)) <span class="hljs-comment">// reflect.StructTag</span>
	<span class="hljs-comment">// v نص</span>
	v, present := x.Lookup(<span class="hljs-string">&quot;max&quot;</span>)
	fmt.Println(<span class="hljs-built_in">len</span>(v), present)      <span class="hljs-comment">// 2 true</span>
	fmt.Println(x.Get(<span class="hljs-string">&quot;max&quot;</span>))         <span class="hljs-comment">// 99</span>
	fmt.Println(x.Lookup(<span class="hljs-string">&quot;optional&quot;</span>)) <span class="hljs-comment">//  false</span>
	fmt.Println(y.Lookup(<span class="hljs-string">&quot;optional&quot;</span>)) <span class="hljs-comment">// yes true</span>
	fmt.Println(z.Lookup(<span class="hljs-string">&quot;optional&quot;</span>)) <span class="hljs-comment">// yes true</span>
}
</code></pre>
<p>ملاحظة:</p>
<ul>
<li>قد لا تحتوي مفاتيح الوسوم على محارف المسافة (قيمة Unicode 32)، والاقتباس (قيمة Unicode 34)، والنقطتين الرأسيتين (قيمة Unicode 58).</li>
<li>لتشكيل زوج مفتاح-قيمة صالح، لا يُسمح بوجود محارف مسافة بعد الفاصلة المنقوطة في زوج المفتاح-القيمة المفترض. لذا فإنّ
<code>optional: &quot;yes&quot;</code> لا تشكّل أزواج مفتاح-قيمة.</li>
<li>محارف المسافة في قيم الوسوم مهمة (لا تُتجاهل). لذا فإنّ
<code>json:&quot;author, omitempty&quot;</code>،
<code>json:&quot; author,omitempty&quot;</code> و
<code>json:&quot;author,omitempty&quot;</code> مختلفة عن بعضها البعض.</li>
<li>يجب أن يظهر كل وسم حقل بنية في سطر واحد ليكون ذا معنى كامل.</li>
</ul>
<p>إلى جانب الدالة <code>reflect.TypeOf</code>، يمكننا أيضًا استخدام بعض الدوال الأخرى في الحزمة القياسية <code>reflect</code> لإنشاء قيم <code>reflect.Type</code> تمثّل بعض أنواع التركيب غير المسماة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	ta := reflect.ArrayOf(<span class="hljs-number">5</span>, reflect.TypeOf(<span class="hljs-number">123</span>))
	fmt.Println(ta) <span class="hljs-comment">// [5]int</span>
	tc := reflect.ChanOf(reflect.SendDir, ta)
	fmt.Println(tc) <span class="hljs-comment">// chan&lt;- [5]int</span>
	tp := reflect.PtrTo(ta)
	fmt.Println(tp) <span class="hljs-comment">// *[5]int</span>
	ts := reflect.SliceOf(tp)
	fmt.Println(ts) <span class="hljs-comment">// []*[5]int</span>
	tm := reflect.MapOf(ta, tc)
	fmt.Println(tm) <span class="hljs-comment">// map[[5]int]chan&lt;- [5]int</span>
	tf := reflect.FuncOf([]reflect.Type{ta},
				[]reflect.Type{tp, tc}, <span class="hljs-literal">false</span>)
	fmt.Println(tf) <span class="hljs-comment">// func([5]int) (*[5]int, chan&lt;- [5]int)</span>
	tt := reflect.StructOf([]reflect.StructField{
		{Name: <span class="hljs-string">&quot;Age&quot;</span>, Type: reflect.TypeOf(<span class="hljs-string">&quot;abc&quot;</span>)},
	})
	fmt.Println(tt)            <span class="hljs-comment">// struct { Age string }</span>
	fmt.Println(tt.NumField()) <span class="hljs-comment">// 1</span>
}
</code></pre>
<p>هناك المزيد من طرق <code>reflect.Type</code> التي لم تُستخدم في الأمثلة أعلاه، يُرجى قراءة توثيق حزمة <code>reflect</code> لمعرفة استخداماتها.</p>
<p>ملاحظة، حتى الآن (Go 1.25):</p>
<ul>
<li>لا توجد طرق لإنشاء أنواع واجهات عبر الانعكاس.</li>
<li>على الرغم من أنه يمكننا إنشاء نوع بنية بحقول تضمين عبر الانعكاس، فإن هذه الطريقة تنطوي على مزالق كثيرة.</li>
</ul>
<h2 id="نوع-reflectvalue-وقيمه">نوع <code>reflect.Value</code> وقيمه</h2>
<p>بالمثل، يمكننا إنشاء قيمة <code>reflect.Value</code> من أي قيمة غير واجهية عبر استدعاء الدالة <code>reflect.ValueOf</code>. وتمثّل قيمة <code>reflect.Value</code> الناتجة القيمة غير الواجهية. وكما في الدالة <code>reflect.TypeOf</code>، فللدالة <code>reflect.ValueOf</code> أيضًا وسيط واحد فقط من النوع <code>interface{}</code>. وعند تمرير معطى واجهي إلى استدعاء الدالة <code>reflect.ValueOf</code>، سيعيد الاستدعاء قيمة <code>reflect.Value</code> تمثّل القيمة الديناميكية للمعطى الواجهي. وللحصول على قيمة <code>reflect.Value</code> تمثّل قيمة واجهية، يجب علينا استخدام طرق غير مباشرة ستُقدَّم أدناه لتحقيق هذا الهدف.</p>
<p>غالبًا ما تُسمّى القيمة التي تمثّلها قيمة <code>reflect.Value</code> المسماة <code>v</code> القيمة الأساسية (underlying value) لـ <code>v</code>.</p>
<p>هناك <a href="https://golang.org/pkg/reflect/">طرق وفيرة</a> معلنة لنوع <code>reflect.Value</code>. يمكننا استدعاء هذه الطرق لفحص معلومات (والتلاعب بـ) القيمة الأساسية لقيمة المستقبِل <code>reflect.Value</code>. وبعض هذه الطرق ينطبق على جميع أصناف القيم، وبعضها خاص بصنف واحد أو عدة أصناف. يُرجى قراءة توثيق الحزمة القياسية <code>reflect</code> للتفاصيل. وسيُنتج استدعاء طريقة خاصة بصنف معيّن بقيمة مستقبِل <code>reflect.Value</code> غير مناسبة panic.</p>
<p>تعيد الطريقة <code>CanSet</code> لقيمة <code>reflect.Value</code> ما إذا كانت القيمة الأساسية لقيمة <code>reflect.Value</code> قابلة للتعديل (يمكن الإسناد إليها) أم لا. وإذا كانت قيمة Go قابلة للتعديل، يمكننا استدعاء الطريقة <code>Set</code> لقيمة <code>reflect.Value</code> المقابلة لتعديل قيمة Go. ملاحظة: قيم <code>reflect.Value</code> التي تعيدها استدعاءات الدالة <code>reflect.ValueOf</code> مباشرةً هي دائمًا للقراءة فقط.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	n := <span class="hljs-number">123</span>
	p := &amp;n
	vp := reflect.ValueOf(p)
	fmt.Println(vp.CanSet(), vp.CanAddr()) <span class="hljs-comment">// false false</span>
	vn := vp.Elem() <span class="hljs-comment">// احصل على القيمة المشار إليها بواسطة vp</span>
	fmt.Println(vn.CanSet(), vn.CanAddr()) <span class="hljs-comment">// true true</span>
	vn.Set(reflect.ValueOf(<span class="hljs-number">789</span>)) <span class="hljs-comment">// &lt;=&gt; vn.SetInt(789)</span>
	fmt.Println(n)               <span class="hljs-comment">// 789</span>
}
</code></pre>
<p>لا يمكن تعديل الحقول غير المُصدَّرة لقيم البنيات عبر الانعكاس.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s <span class="hljs-keyword">struct</span> {
		X <span class="hljs-keyword">interface</span>{} <span class="hljs-comment">// حقل مُصدَّر</span>
		y <span class="hljs-keyword">interface</span>{} <span class="hljs-comment">// حقل غير مُصدَّر</span>
	}
	vp := reflect.ValueOf(&amp;s)
	<span class="hljs-comment">// إذا كانت vp تمثّل مؤشرًا، فالسطر</span>
	<span class="hljs-comment">// التالي مكافئ لـ &quot;vs := vp.Elem()&quot;.</span>
	vs := reflect.Indirect(vp)
	<span class="hljs-comment">// تمثّل كل من vx وvy قيمتين واجهيتين.</span>
	vx, vy := vs.Field(<span class="hljs-number">0</span>), vs.Field(<span class="hljs-number">1</span>)
	fmt.Println(vx.CanSet(), vx.CanAddr()) <span class="hljs-comment">// true true</span>
	<span class="hljs-comment">// يمكن أخذ عنوان vy لكنها غير قابلة للتعديل.</span>
	fmt.Println(vy.CanSet(), vy.CanAddr()) <span class="hljs-comment">// false true</span>
	vb := reflect.ValueOf(<span class="hljs-number">123</span>)
	vx.Set(vb)     <span class="hljs-comment">// لا بأس، لأن vx قابلة للتعديل</span>
	<span class="hljs-comment">// vy.Set(vb)  // سيحدث panic، لأن vy غير قابلة للتعديل</span>
	fmt.Println(s) <span class="hljs-comment">// {123 &lt;nil&gt;}</span>
	fmt.Println(vx.IsNil(), vy.IsNil()) <span class="hljs-comment">// false true</span>
}
</code></pre>
<p>من المثالين أعلاه، يمكننا أن نتعلّم أن هناك طريقتين للحصول على قيمة <code>reflect.Value</code> تمثّل القيمة التي تشير إليها القيمة الأساسية (قيمة مؤشر) لقيمة <code>reflect.Value</code> أخرى.</p>
<ol>
<li>إحدى الطريقتين هي استدعاء الطريقة <code>Elem</code> لقيمة <code>reflect.Value</code> تمثّل قيمة المؤشر.</li>
<li>والطريقة الأخرى هي تمرير قيمة <code>reflect.Value</code> تمثّل قيمة المؤشر إلى استدعاء الدالة <code>reflect.Indirect</code>. (إذا كان المعطى الممرَّر إلى استدعاء الدالة <code>reflect.Indirect</code> لا يمثّل قيمة مؤشر، فإن الاستدعاء يعيد نسخة من المعطى.)</li>
</ol>
<p>ملاحظة: يمكن أيضًا استخدام الطريقة <code>reflect.Value.Elem</code> للحصول على قيمة <code>reflect.Value</code> تمثّل القيمة الديناميكية لقيمة واجهية. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> z = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> y = &amp;z
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = y
	v := reflect.ValueOf(&amp;x)
	vx := v.Elem()
	vy := vx.Elem()
	vz := vy.Elem()
	vz.Set(reflect.ValueOf(<span class="hljs-number">789</span>))
	fmt.Println(z) <span class="hljs-comment">// 789</span>
}
</code></pre>
<p>تعلن الحزمة القياسية <code>reflect</code> أيضًا بعض الدوال المتعلقة بـ <code>reflect.Value</code>. وتقابل كل دالة من هذه الدوال دالة مدمجة أو وظيفة غير انعكاسية. ويوضح المثال التالي كيفية ربط دالة جنيسة مخصصة (من صنف معيّن) بقيم دوال مختلفة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">InvertSlice</span><span class="hljs-params">(args []reflect.Value)</span></span> []reflect.Value {
	inSlice, n := args[<span class="hljs-number">0</span>], args[<span class="hljs-number">0</span>].Len()
	outSlice := reflect.MakeSlice(inSlice.Type(), <span class="hljs-number">0</span>, n)
	<span class="hljs-keyword">for</span> i := n<span class="hljs-number">-1</span>; i &gt;= <span class="hljs-number">0</span>; i-- {
		element := inSlice.Index(i)
		outSlice = reflect.Append(outSlice, element)
	}
	<span class="hljs-keyword">return</span> []reflect.Value{outSlice}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Bind</span><span class="hljs-params">(p <span class="hljs-keyword">interface</span>{},
		f <span class="hljs-keyword">func</span> ([]reflect.Value)</span></span> []reflect.Value) {
	<span class="hljs-comment">// invert يمثل قيمة دالة.</span>
	invert := reflect.ValueOf(p).Elem()
	invert.Set(reflect.MakeFunc(invert.Type(), f))
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> invertInts <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">([]<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span>
	Bind(&amp;invertInts, InvertSlice)
	fmt.Println(invertInts([]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>})) <span class="hljs-comment">// [5 3 2]</span>

	<span class="hljs-keyword">var</span> invertStrs <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">([]<span class="hljs-type">string</span>)</span></span> []<span class="hljs-type">string</span>
	Bind(&amp;invertStrs, InvertSlice)
	fmt.Println(invertStrs([]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>})) <span class="hljs-comment">// [C Go]</span>
}
</code></pre>
<p>إذا كانت القيمة الأساسية لقيمة <code>reflect.Value</code> قيمة دالة، فيمكننا استدعاء الطريقة <code>Call</code> لقيمة <code>reflect.Value</code> لاستدعاء الدالة الأساسية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	A, b <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> AddSubThenScale(n <span class="hljs-type">int</span>) (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>) {
	<span class="hljs-keyword">return</span> n * (t.A + t.b), n * (t.A - t.b)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := T{<span class="hljs-number">5</span>, <span class="hljs-number">2</span>}
	vt := reflect.ValueOf(t)
	vm := vt.MethodByName(<span class="hljs-string">&quot;AddSubThenScale&quot;</span>)
	results := vm.Call([]reflect.Value{reflect.ValueOf(<span class="hljs-number">3</span>)})
	fmt.Println(results[<span class="hljs-number">0</span>].Int(), results[<span class="hljs-number">1</span>].Int()) <span class="hljs-comment">// 21 9</span>

	neg := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(x <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">int</span> {
		<span class="hljs-keyword">return</span> -x
	}
	vf := reflect.ValueOf(neg)
	fmt.Println(vf.Call(results[:<span class="hljs-number">1</span>])[<span class="hljs-number">0</span>].Int()) <span class="hljs-comment">// -21</span>
	fmt.Println(vf.Call([]reflect.Value{
		vt.FieldByName(<span class="hljs-string">&quot;A&quot;</span>), <span class="hljs-comment">// panic عند التغيير إلى &quot;b&quot;</span>
	})[<span class="hljs-number">0</span>].Int()) <span class="hljs-comment">// -5</span>
}
</code></pre>
<p>يُرجى ملاحظة أنه لا ينبغي استخدام الحقول غير المُصدَّرة كمعطيات لاستدعاءات الانعكاس. وإذا استُبدل السطر <code>vt.FieldByName(&quot;A&quot;)</code> في المثال أعلاه بـ <code>vt.FieldByName(&quot;b&quot;)</code>، فسيحدث panic.</p>
<p>مثال انعكاسي على قيم الخرائط.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	valueOf := reflect.ValueOf
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;Unix&quot;</span>: <span class="hljs-number">1973</span>, <span class="hljs-string">&quot;Windows&quot;</span>: <span class="hljs-number">1985</span>}
	v := valueOf(m)
	<span class="hljs-comment">// معطى Value ثانٍ صفري يعني حذف عنصر.</span>
	v.SetMapIndex(valueOf(<span class="hljs-string">&quot;Windows&quot;</span>), reflect.Value{})
	v.SetMapIndex(valueOf(<span class="hljs-string">&quot;Linux&quot;</span>), valueOf(<span class="hljs-number">1991</span>))
	<span class="hljs-keyword">for</span> i := v.MapRange(); i.Next(); {
		fmt.Println(i.Key(), <span class="hljs-string">&quot;\\t:&quot;</span>, i.Value())
	}
}
</code></pre>
<p>يُرجى ملاحظة أن الطريقة <code>MapRange</code> مدعومة منذ Go 1.12.</p>
<p>مثال انعكاسي على قيم القنوات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>, <span class="hljs-number">2</span>)
	vc := reflect.ValueOf(c)
	vc.Send(reflect.ValueOf(<span class="hljs-string">&quot;C&quot;</span>))
	succeeded := vc.TrySend(reflect.ValueOf(<span class="hljs-string">&quot;Go&quot;</span>))
	fmt.Println(succeeded) <span class="hljs-comment">// true</span>
	succeeded = vc.TrySend(reflect.ValueOf(<span class="hljs-string">&quot;C++&quot;</span>))
	fmt.Println(succeeded) <span class="hljs-comment">// false</span>
	fmt.Println(vc.Len(), vc.Cap()) <span class="hljs-comment">// 2 2</span>
	vs, succeeded := vc.TryRecv()
	fmt.Println(vs.String(), succeeded) <span class="hljs-comment">// C true</span>
	vs, sentBeforeClosed := vc.Recv()
	fmt.Println(vs.String(), sentBeforeClosed) <span class="hljs-comment">// Go true</span>
	vs, succeeded = vc.TryRecv()
	fmt.Println(vs.String()) <span class="hljs-comment">// &lt;invalid Value&gt;</span>
	fmt.Println(succeeded)   <span class="hljs-comment">// false</span>
}
</code></pre>
<p>تقابل الطريقتان <code>TrySend</code> و<code>TryRecv</code> <a href="/article/fundamentals/channel#select">كتل شيفرة التحكم <code>select</code></a> ذات الحالة الواحدة والافتراضي الواحد.</p>
<p>يمكننا استخدام الدالة <code>reflect.Select</code> لمحاكاة كتلة شيفرة <code>select</code> بعدد ديناميكي من فروع <code>case</code> في وقت التشغيل.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">1</span>)
	vc := reflect.ValueOf(c)
	succeeded := vc.TrySend(reflect.ValueOf(<span class="hljs-number">123</span>))
	fmt.Println(succeeded, vc.Len(), vc.Cap()) <span class="hljs-comment">// true 1 1</span>

	vSend, vZero := reflect.ValueOf(<span class="hljs-number">789</span>), reflect.Value{}
	branches := []reflect.SelectCase{
		{Dir: reflect.SelectDefault, Chan: vZero, Send: vZero},
		{Dir: reflect.SelectRecv, Chan: vc, Send: vZero},
		{Dir: reflect.SelectSend, Chan: vc, Send: vSend},
	}
	selIndex, vRecv, sentBeforeClosed := reflect.Select(branches)
	fmt.Println(selIndex)         <span class="hljs-comment">// 1</span>
	fmt.Println(sentBeforeClosed) <span class="hljs-comment">// true</span>
	fmt.Println(vRecv.Int())      <span class="hljs-comment">// 123</span>
	vc.Close()
	<span class="hljs-comment">// احذف فرع الإرسال case هذه المرة،</span>
	<span class="hljs-comment">// لأنه قد يسبب panic.</span>
	selIndex, _, sentBeforeClosed = reflect.Select(branches[:<span class="hljs-number">2</span>])
	fmt.Println(selIndex, sentBeforeClosed) <span class="hljs-comment">// 1 false</span>
}
</code></pre>
<p>قد لا تكون القيم الأساسية المقابلة لبعض قيم <code>reflect.Value</code> شيئًا. مثلاً، قيم <code>reflect.Value</code> الصفرية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;reflect&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> z reflect.Value <span class="hljs-comment">// قيمة Value صفرية</span>
	fmt.Println(z)      <span class="hljs-comment">// &lt;invalid reflect.Value&gt;</span>
	v := reflect.ValueOf((*<span class="hljs-type">int</span>)(<span class="hljs-literal">nil</span>)).Elem()
	fmt.Println(v)      <span class="hljs-comment">// &lt;invalid reflect.Value&gt;</span>
	fmt.Println(v == z) <span class="hljs-comment">// true</span>
	<span class="hljs-keyword">var</span> i = reflect.ValueOf([]<span class="hljs-keyword">interface</span>{}{<span class="hljs-literal">nil</span>}).Index(<span class="hljs-number">0</span>)
	fmt.Println(i)             <span class="hljs-comment">// &lt;nil&gt;</span>
	fmt.Println(i.Elem() == z) <span class="hljs-comment">// true</span>
	fmt.Println(i.Elem())      <span class="hljs-comment">// &lt;invalid reflect.Value&gt;</span>
}
</code></pre>
<p>بالنسبة لقيمة Go، يمكننا استخدام الدالة <code>reflect.ValueOf</code> لإنشاء قيمة <code>reflect.Value</code> تمثّل قيمة Go، بمساعدة <code>interface{}</code>. والعملية العكسية مشابهة، إذ يمكننا استدعاء الطريقة <code>Interface</code> لقيمة <code>reflect.Value</code> للحصول على قيمة <code>interface{}</code>، ثم إجراء تأكيد نوع (type assert) على قيمة <code>interface{}</code> للحصول على قيمة Go التي تمثّلها (أي القيمة الأساسية لـ) قيمة <code>reflect.Value</code>. لكن يُرجى ملاحظة أن استدعاء الطريقة <code>Interface</code> لقيمة <code>reflect.Value</code> تمثّل حقلًا غير مُصدَّر يسبب panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	vx := reflect.ValueOf(<span class="hljs-number">123</span>)
	vy := reflect.ValueOf(<span class="hljs-string">&quot;abc&quot;</span>)
	vz := reflect.ValueOf([]<span class="hljs-type">bool</span>{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>})
	vt := reflect.ValueOf(time.Time{})

	x := vx.Interface().(<span class="hljs-type">int</span>)
	y := vy.Interface().(<span class="hljs-type">string</span>)
	z := vz.Interface().([]<span class="hljs-type">bool</span>)
	m := vt.MethodByName(<span class="hljs-string">&quot;IsZero&quot;</span>).Interface().(<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">bool</span>)
	fmt.Println(x, y, z, m()) <span class="hljs-comment">// 123 abc [false true] true</span>

	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {x <span class="hljs-type">int</span>}
	t := &amp;T{<span class="hljs-number">3</span>}
	v := reflect.ValueOf(t).Elem().Field(<span class="hljs-number">0</span>)
	fmt.Println(v)             <span class="hljs-comment">// 3</span>
	fmt.Println(v.Interface()) <span class="hljs-comment">// panic</span>
}
</code></pre>
<p>قُدِّمت الطريقة <code>reflect.Value.IsZero</code> في Go 1.13. وتُستخدم للتحقق مما إذا كانت القيمة الأساسية لقيمة <code>reflect.Value</code> قيمة صفرية أم لا.</p>
<p>منذ Go 1.17، <a href="/article/fundamentals/container#slice-to-array-pointer">يمكن تحويل شريحة إلى مؤشر مصفوفة</a>. ومع ذلك، قد يسبب هذا التحويل panic إذا كان طول نوع المصفوفة الأساسي للمؤشر كبيرًا جدًا. وتُستخدم الطريقة <code>reflect.Value.CanConvert(T reflect.Type)</code> المُقدَّمة في Go 1.17 للتحقق مما إذا كان التحويل سينجح أم لا.</p>
<p>مثال يستخدم الطريقة <code>CanConvert</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := reflect.ValueOf([]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>})
	ts := s.Type()
	t1 := reflect.TypeOf(&amp;[<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{})
	t2 := reflect.TypeOf(&amp;[<span class="hljs-number">6</span>]<span class="hljs-type">int</span>{})
	fmt.Println(ts.ConvertibleTo(t1)) <span class="hljs-comment">// true</span>
	fmt.Println(ts.ConvertibleTo(t2)) <span class="hljs-comment">// true</span>
	fmt.Println(s.CanConvert(t1))     <span class="hljs-comment">// true</span>
	fmt.Println(s.CanConvert(t2))     <span class="hljs-comment">// false</span>
}
</code></pre>
<p>هناك المزيد من الدوال والطرق المتعلقة بـ <code>reflect.Value</code> التي لم تُستخدم في الأمثلة أعلاه، يُرجى قراءة توثيق حزمة <code>reflect</code> لمعرفة استخداماتها. بالإضافة إلى ذلك، يُرجى ملاحظة أن هناك <a href="/article/fundamentals/details#reflect-deep-equal">بعض التفاصيل</a> <a href="/article/fundamentals/details#reflect-value-bytes">المتعلقة بالانعكاس</a> مذكورة في <a href="/article/fundamentals/details">تفاصيل Go 101</a>.</p>
`,t={slug:s,group:n,title:a,headings:e,html:l};export{t as default,n as group,e as headings,l as html,s as slug,a as title};
