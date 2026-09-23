const s="value-conversions-assignments-and-comparisons",n="fundamentals",a="قواعد تحويل القيم وإسنادها ومقارنتها في Go",p=[{depth:2,id:"قواعد-تحويل-القيم",text:"قواعد تحويل القيم"},{depth:3,id:"1-قاعدة-التحويل-الظاهري",text:"1. قاعدة التحويل الظاهري"},{depth:3,id:"2-قواعد-التحويل-المتعلقة-بالنوع-الأساسي",text:"2. قواعد التحويل المتعلقة بالنوع الأساسي"},{depth:3,id:"3-قاعدة-التحويل-الخاصة-بالقنوات",text:"3. قاعدة التحويل الخاصة بالقنوات"},{depth:3,id:"4-قواعد-التحويل-المتعلقة-بتطبيق-الواجهات",text:"4. قواعد التحويل المتعلقة بتطبيق الواجهات"},{depth:3,id:"5-قاعدة-تحويل-القيم-غير-المنمطة-untyped-values",text:"5. قاعدة تحويل القيم غير المنمَّطة (untyped values)"},{depth:3,id:"6-قاعدة-تحويل-الثوابت",text:"6. قاعدة تحويل الثوابت"},{depth:3,id:"7-قواعد-تحويل-الأعداد-غير-الثابتة",text:"7. قواعد تحويل الأعداد غير الثابتة"},{depth:3,id:"8-قواعد-التحويل-المتعلقة-بالنصوص",text:"8. قواعد التحويل المتعلقة بالنصوص"},{depth:3,id:"9-التحويلات-المتعلقة-بالشرائح",text:"9. التحويلات المتعلقة بالشرائح"},{depth:3,id:"10-قواعد-التحويل-المتعلقة-بمؤشرات-unsafe",text:"10. قواعد التحويل المتعلقة بمؤشرات unsafe"},{depth:2,id:"قواعد-إسناد-القيم",text:"قواعد إسناد القيم"},{depth:2,id:"قواعد-مقارنة-القيم",text:"قواعد مقارنة القيم"},{depth:3,id:"كيف-تقارن-قيمتان",text:"كيف تُقارَن قيمتان؟"}],l=`<p>ستسرد هذه المقالة جميع قواعد مقارنة القيم وتحويلها ومقارنتها في Go. يُرجى ملاحظة أن أنواع وسائط النوع (type parameter types) (المستخدمة بكثرة في الأجناس العامة المخصّصة) متجاهَلة عمداً في أوصاف قواعد التحويل وقابلية الإسناد (assignability) والمقارنة. بعبارة أخرى، لا يتناول هذا الكتاب الحالات التي تتضمّن <a href="/category/generics">أجناساً عامة مخصّصة</a>.</p>
<h2 id="قواعد-تحويل-القيم">قواعد تحويل القيم</h2>
<p>في Go، إذا أمكن تحويل قيمة <code>v</code> صراحةً إلى النوع <code>T</code>، فيمكن تمثيل التحويل بالصيغة <code>(T)(v)</code>. وفي معظم الحالات، ولا سيما عندما يكون <code>T</code> اسم نوع (معرّفاً)، يمكن تبسيط الصيغة إلى <code>T(v)</code>.</p>
<p>من الحقائق التي ينبغي معرفتها أنه عندما يُقال إن قيمة <code>x</code> يمكن تحويلها ضمنياً إلى النوع <code>T</code>، فهذا يعني أنه يمكن أيضاً تحويل <code>x</code> صراحةً إلى النوع <code>T</code>.</p>
<h3 id="1-قاعدة-التحويل-الظاهري">1. قاعدة التحويل الظاهري</h3>
<p>إذا كان نوعان يدلّان على النوع نفسه، فيمكن تحويل قيم أحدهما ضمنياً إلى أي من النوعين.</p>
<p>على سبيل المثال،</p>
<ul>
<li>يمكن تحويل قيم النوع <code>byte</code> والنوع <code>uint8</code> إلى بعضها بعضاً.</li>
<li>يمكن تحويل قيم النوع <code>rune</code> والنوع <code>int32</code> إلى بعضها بعضاً.</li>
<li>يمكن تحويل قيم النوع <code>[]byte</code> والنوع <code>[]uint8</code> إلى بعضها بعضاً.</li>
</ul>
<p>لا شيء أكثر لشرحه بشأن هذه القاعدة، سواء اعتبرت أن هذه الحالة تتضمّن تحويلات أم لا.</p>
<h3 id="2-قواعد-التحويل-المتعلقة-بالنوع-الأساسي">2. قواعد التحويل المتعلقة بالنوع الأساسي</h3>
<p>بافتراض قيمة غير واجهية <code>x</code> ونوع غير واجهي <code>T</code>، ولنفترض أن نوع <code>x</code> هو <code>Tx</code>،</p>
<ul>
<li>إذا اشترك <code>Tx</code> و<code>T</code> في <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الأساسي</a> نفسه (بإهمال وسوم البنى struct tags)، فيمكن تحويل <code>x</code> صراحةً إلى <code>T</code>.</li>
<li>إذا كان أي من <code>Tx</code> أو <code>T</code> <a href="/article/fundamentals/type-system-overview#named-type">نوعاً غير مسمّى</a> وكان نوعاهما الأساسيان متطابقين (مع مراعاة وسوم البنى)، فيمكن تحويل <code>x</code> ضمنياً إلى <code>T</code>.</li>
<li>إذا كان لـ <code>Tx</code> و<code>T</code> نوعان أساسيان مختلفان، لكن كان كل من <code>Tx</code> و<code>T</code> نوع مؤشر غير مسمّى، وكان نوعاهما القاعديان يشتركان في النوع الأساسي نفسه (بإهمال وسوم البنى)، فيمكن تحويل <code>x</code> صراحةً إلى <code>T</code>.</li>
</ul>
<p>(ملاحظة: موضعا إهمال وسوم البنى قد أصبحا ساريين منذ Go 1.8.)</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// []int وIntSlice وMySlice تشترك</span>
	<span class="hljs-comment">// في النوع الأساسي نفسه: []int</span>
	<span class="hljs-keyword">type</span> IntSlice []<span class="hljs-type">int</span>
	<span class="hljs-keyword">type</span> MySlice  []<span class="hljs-type">int</span>
	<span class="hljs-keyword">type</span> Foo = <span class="hljs-keyword">struct</span>{n <span class="hljs-type">int</span> <span class="hljs-string">\`foo\`</span>}
	<span class="hljs-keyword">type</span> Bar = <span class="hljs-keyword">struct</span>{n <span class="hljs-type">int</span> <span class="hljs-string">\`bar\`</span>}

	<span class="hljs-keyword">var</span> s  = []<span class="hljs-type">int</span>{}
	<span class="hljs-keyword">var</span> is = IntSlice{}
	<span class="hljs-keyword">var</span> ms = MySlice{}
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">map</span>[Bar]Foo
	<span class="hljs-keyword">var</span> y <span class="hljs-keyword">map</span>[Foo]Bar

	<span class="hljs-comment">// لا يعمل أي من التحويلين الضمنيين.</span>
	<span class="hljs-comment">/*
	is = ms // خطأ
	ms = is // خطأ
	*/</span>

	<span class="hljs-comment">// يجب استخدام تحويلات صريحة هنا.</span>
	is = IntSlice(ms)
	ms = MySlice(is)
	x = <span class="hljs-keyword">map</span>[Bar]Foo(y)
	y = <span class="hljs-keyword">map</span>[Foo]Bar(x)

	<span class="hljs-comment">// التحويلات الضمنية مقبولة هنا.</span>
	s = is
	is = s
	s = ms
	ms = s
}
</code></pre>
<p>مثال على التحويل المتعلق بالمؤشرات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>
	<span class="hljs-keyword">type</span> IntPtr *<span class="hljs-type">int</span>
	<span class="hljs-keyword">type</span> MyIntPtr *MyInt

	<span class="hljs-keyword">var</span> pi = <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)  <span class="hljs-comment">// نوع pi هو *int</span>
	<span class="hljs-comment">// لـ ip وpi النوع الأساسي نفسه،</span>
	<span class="hljs-comment">// ونوع pi غير مسمّى، لذا</span>
	<span class="hljs-comment">// يعمل التحويل الضمني.</span>
	<span class="hljs-keyword">var</span> ip IntPtr = pi

	<span class="hljs-comment">// var _ *MyInt = pi // لا يمكن التحويل ضمنياً</span>
	<span class="hljs-keyword">var</span> _ = (*MyInt)(pi) <span class="hljs-comment">// موافق، يجب التحويل صراحةً</span>

	<span class="hljs-comment">// لا يمكن تحويل قيم *int إلى MyIntPtr</span>
	<span class="hljs-comment">// مباشرةً، بل يمكن ذلك بشكل غير مباشر.</span>
	<span class="hljs-comment">/*
	var _ MyIntPtr = pi  // لا يمكن التحويل ضمنياً
	var _ = MyIntPtr(pi) // لا يمكن التحويل صراحةً
	*/</span>
	<span class="hljs-keyword">var</span> _ MyIntPtr = (*MyInt)(pi)  <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ = MyIntPtr((*MyInt)(pi)) <span class="hljs-comment">// موافق</span>

	<span class="hljs-comment">// لا يمكن تحويل قيم IntPtr إلى</span>
	<span class="hljs-comment">// MyIntPtr مباشرةً، بل يمكن ذلك بشكل غير مباشر.</span>
	<span class="hljs-comment">/*
	var _ MyIntPtr = ip  // لا يمكن التحويل ضمنياً
	var _ = MyIntPtr(ip) // لا يمكن التحويل صراحةً
	*/</span>
	<span class="hljs-keyword">var</span> _ MyIntPtr = (*MyInt)((*<span class="hljs-type">int</span>)(ip))  <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ = MyIntPtr((*MyInt)((*<span class="hljs-type">int</span>)(ip))) <span class="hljs-comment">// موافق</span>
}
</code></pre>
<h3 id="3-قاعدة-التحويل-الخاصة-بالقنوات">3. قاعدة التحويل الخاصة بالقنوات</h3>
<p>بافتراض قيمة قناة <code>x</code>، ولنفترض أن نوعها <code>Tx</code> نوع قناة ثنائية الاتجاه، وأن <code>T</code> نوع قناة أيضاً (ثنائية الاتجاه أو لا). إذا كان لـ <code>Tx</code> و<code>T</code> نوع العنصر نفسه، وكان أي من <code>Tx</code> أو <code>T</code> نوعاً غير مسمّى، فيمكن تحويل <code>x</code> ضمنياً إلى <code>T</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> C <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>
	<span class="hljs-keyword">type</span> C1 <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">string</span>
	<span class="hljs-keyword">type</span> C2 &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>

	<span class="hljs-keyword">var</span> ca C
	<span class="hljs-keyword">var</span> cb <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>

	cb = ca <span class="hljs-comment">// موافق، النوع الأساسي نفسه</span>
	ca = cb <span class="hljs-comment">// موافق، النوع الأساسي نفسه</span>

	<span class="hljs-comment">// تُصرَّف الأسطر الأربعة بنجاح وفقاً لهذه القاعدة الثالثة.</span>
	<span class="hljs-keyword">var</span> _, _ <span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">string</span> = ca, cb <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _, _ &lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span> = ca, cb <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ C1 = cb                   <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ C2 = cb                   <span class="hljs-comment">// موافق</span>

	<span class="hljs-comment">// لا يمكن تحويل قيم C</span>
	<span class="hljs-comment">// إلى C1 وC2 مباشرةً.</span>
	<span class="hljs-comment">/*
	var _ = C1(ca) // خطأ في التصريف
	var _ = C2(ca) // خطأ في التصريف
	*/</span>

	<span class="hljs-comment">// يمكن تحويل قيم C</span>
	<span class="hljs-comment">// إلى C1 وC2 بشكل غير مباشر.</span>
	<span class="hljs-keyword">var</span> _ = C1((<span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">string</span>)(ca)) <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ = C2((&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)(ca)) <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ C1 = (<span class="hljs-keyword">chan</span>&lt;- <span class="hljs-type">string</span>)(ca)  <span class="hljs-comment">// موافق</span>
	<span class="hljs-keyword">var</span> _ C2 = (&lt;-<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)(ca)  <span class="hljs-comment">// موافق</span>
}
</code></pre>
<h3 id="4-قواعد-التحويل-المتعلقة-بتطبيق-الواجهات">4. قواعد التحويل المتعلقة بتطبيق الواجهات</h3>
<p>بافتراض قيمة <code>x</code> ونوع واجهة <code>I</code>، إذا كان نوع <code>x</code> (أو نوعه الافتراضي) هو <code>Tx</code> وكان <code>Tx</code> يطبّق <code>I</code>، فيمكن تحويل <code>x</code> ضمنياً إلى النوع <code>I</code>. ونتيجة التحويل قيمة واجهية (من النوع <code>I</code>) تغلّف</p>
<ul>
<li>نسخة من <code>x</code>، إذا كان <code>Tx</code> نوعاً غير واجهي؛</li>
<li>نسخة من القيمة الديناميكية لـ <code>x</code>، إذا كان <code>Tx</code> نوع واجهة.</li>
</ul>
<p>يُرجى قراءة <a href="/article/fundamentals/interface">الواجهات في Go</a> للتفاصيل والأمثلة.</p>
<h3 id="5-قاعدة-تحويل-القيم-غير-المنمطة-untyped-values">5. قاعدة تحويل القيم غير المنمَّطة (untyped values)</h3>
<p>يمكن تحويل قيمة غير منمَّطة ضمنياً إلى النوع <code>T</code>، إذا أمكن تمثيل القيمة غير المنمَّطة كقيم من النوع <code>T</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> _ []<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">chan</span> <span class="hljs-type">string</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>() = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ *<span class="hljs-type">bool</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">nil</span>

	<span class="hljs-keyword">var</span> _ <span class="hljs-type">int</span> = <span class="hljs-number">123.0</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-type">float64</span> = <span class="hljs-number">123</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-type">int32</span> = <span class="hljs-number">1.23e2</span>
	<span class="hljs-keyword">var</span> _ <span class="hljs-type">int8</span> = <span class="hljs-number">1</span> + <span class="hljs-number">0i</span>
}
</code></pre>
<h3 id="6-قاعدة-تحويل-الثوابت">6. قاعدة تحويل الثوابت</h3>
<p>(تتداخل هذه القاعدة جزئياً مع القاعدة السابقة.)</p>
<p>بوجه عام، لا يزال تحويل ثابت ما يُنتج ثابتاً كنتيجة (إلا إذا لم يكن النوع الهدف نوعاً أساسياً).</p>
<p>بافتراض قيمة ثابتة <code>x</code> ونوع أساسي <code>T</code>، إذا كانت <code>x</code> قابلة للتمثيل كقيمة من النوع <code>T</code>، فيمكن تحويل <code>x</code> صراحةً إلى <code>T</code>. وبوجه خاص، إذا كانت <code>x</code> قيمة غير منمَّطة، فيمكن تحويل <code>x</code> ضمنياً إلى <code>T</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// جميع التحويلات الضمنية قانونية.</span>
	<span class="hljs-keyword">const</span> I = <span class="hljs-number">123</span>
	<span class="hljs-keyword">const</span> I1, I2 <span class="hljs-type">int8</span> = <span class="hljs-number">0x7F</span>, <span class="hljs-number">-0x80</span>
	<span class="hljs-keyword">const</span> I3, I4 <span class="hljs-type">int8</span> = I, <span class="hljs-number">0.0</span>
	<span class="hljs-keyword">const</span> F = <span class="hljs-number">0.123456789</span>
	<span class="hljs-keyword">const</span> F32 <span class="hljs-type">float32</span> = F
	<span class="hljs-keyword">const</span> F32b <span class="hljs-type">float32</span> = I
	<span class="hljs-keyword">const</span> F64 <span class="hljs-type">float64</span> = F
	<span class="hljs-keyword">const</span> C1, C2 <span class="hljs-type">complex64</span> = F, I

	<span class="hljs-comment">// const F64b float64 = I3 // لا تُصرَّف</span>
	<span class="hljs-keyword">const</span> F64b = <span class="hljs-type">float64</span>(I3)   <span class="hljs-comment">// تُصرَّف بنجاح</span>

	<span class="hljs-comment">// const I5 int = C2 // لا تُصرَّف</span>
	<span class="hljs-keyword">const</span> I5 = <span class="hljs-type">int</span>(C2)   <span class="hljs-comment">// تُصرَّف بنجاح</span>
}
</code></pre>
<h3 id="7-قواعد-تحويل-الأعداد-غير-الثابتة">7. قواعد تحويل الأعداد غير الثابتة</h3>
<p>يمكن تحويل قيم الأعداد العشرية والصحيحة غير الثابتة صراحةً إلى أي من الأنواع العشرية والصحيحة.</p>
<p>يمكن تحويل قيم الأعداد المركّبة غير الثابتة صراحةً إلى أي من الأنواع المركّبة.</p>
<p>لاحظ أنه</p>
<ul>
<li>لا يمكن تحويل قيم الأعداد المركّبة غير الثابتة إلى الأنواع العشرية والصحيحة.</li>
<li>لا يمكن تحويل قيم الأعداد العشرية والصحيحة غير الثابتة إلى الأنواع المركّبة.</li>
<li>يُسمح بفيض البيانات والتقريب في تحويلات الأعداد غير الثابتة. وعند تحويل عدد عشري غير ثابت إلى عدد صحيح، يُهمَل الكسر (اقتطاع نحو الصفر).</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b = <span class="hljs-number">1.6</span>, <span class="hljs-number">-1.6</span> <span class="hljs-comment">// كلاهما من النوع float64</span>
	fmt.Println(<span class="hljs-type">int</span>(a), <span class="hljs-type">int</span>(b)) <span class="hljs-comment">// 1 -1</span>

	<span class="hljs-keyword">var</span> i, j <span class="hljs-type">int16</span> = <span class="hljs-number">0x7FFF</span>, <span class="hljs-number">-0x8000</span>
	fmt.Println(<span class="hljs-type">int8</span>(i), <span class="hljs-type">uint16</span>(j)) <span class="hljs-comment">// -1 32768</span>

	<span class="hljs-keyword">var</span> c1 <span class="hljs-type">complex64</span> = <span class="hljs-number">1</span> + <span class="hljs-number">2i</span>
	<span class="hljs-keyword">var</span> _ = <span class="hljs-type">complex128</span>(c1)
}
</code></pre>
<h3 id="8-قواعد-التحويل-المتعلقة-بالنصوص">8. قواعد التحويل المتعلقة بالنصوص</h3>
<p>إذا كان نوع قيمة ما (أو نوعها الافتراضي) نوعاً صحيحاً، فيمكن تحويل القيمة صراحةً إلى أنواع النصوص.</p>
<p>يمكن تحويل قيمة نص صراحةً إلى نوع شريحة نوعه الأساسي <code>[]byte</code> (المعروف أيضاً بـ <code>[]uint8</code>)، والعكس صحيح.</p>
<p>يمكن تحويل قيمة نص صراحةً إلى نوع شريحة نوعه الأساسي <code>[]rune</code> (المعروف أيضاً بـ <code>[]int32</code>)، والعكس صحيح.</p>
<p>يُرجى قراءة <a href="/article/fundamentals/string#conversions">النصوص في Go</a> للتفاصيل والأمثلة.</p>
<h3 id="9-التحويلات-المتعلقة-بالشرائح">9. التحويلات المتعلقة بالشرائح</h3>
<p>منذ Go 1.17، يمكن تحويل شريحة إلى مؤشر مصفوفة. وفي هذا التحويل، إذا كان طول نوع المصفوفة القاعدي لنوع المؤشر أكبر من طول الشريحة، يحدث panic.</p>
<p>إليك <a href="/article/fundamentals/container#slice-to-array-pointer">مثالاً</a>.</p>
<p>منذ Go 1.20، يمكن تحويل شريحة إلى مصفوفة. وفي هذا التحويل، إذا كان طول نوع المصفوفة أكبر من طول الشريحة، يحدث panic.</p>
<p>إليك <a href="/article/fundamentals/container#slice-to-array">مثالاً</a>.</p>
<h3 id="10-قواعد-التحويل-المتعلقة-بمؤشرات-unsafe">10. قواعد التحويل المتعلقة بمؤشرات unsafe</h3>
<p>يمكن تحويل قيمة مؤشر من أي نوع صراحةً إلى نوع نوعه الأساسي <code>unsafe.Pointer</code>، والعكس صحيح.</p>
<p>يمكن تحويل قيمة uintptr صراحةً إلى نوع نوعه الأساسي <code>unsafe.Pointer</code>، والعكس صحيح.</p>
<p>يُرجى قراءة <a href="/article/fundamentals/unsafe">المؤشرات غير الآمنة من حيث النوع في Go</a> للتفاصيل والأمثلة.</p>
<h2 id="قواعد-إسناد-القيم">قواعد إسناد القيم</h2>
<p>يمكن النظر إلى الإسنادات على أنها تحويلات ضمنية. وقواعد التحويل الضمني مُدرجة ضمن جميع قواعد التحويل في القسم السابق.</p>
<p>إضافةً إلى هذه القواعد، يجب أن تكون قيم الهدف في الإسنادات قيماً قابلة لعنونة، أو تعبيرات فهرس خريطة، أو المعرّف الفارغ.</p>
<p>في الإسناد، تُنسخ قيمة المصدر إلى القيمة الهدف. وبالدقة، يُنسخ <a href="/article/fundamentals/value-part">الجزء المباشر</a> من قيمة المصدر إلى القيمة الهدف.</p>
<p>لاحظ أن تمرير الوسائط وإرجاع النتائج هما في الواقع إسنادان للقيم.</p>
<h2 id="قواعد-مقارنة-القيم">قواعد مقارنة القيم</h2>
<p>تنص <a href="https://golang.org/ref/spec#Comparison_operators">مواصفة Go</a>:</p>
<p>في أي مقارنة، يجب أن يكون المعامَل به الأول قابلاً للإسناد إلى نوع المعامَل به الثاني، أو العكس.</p>
<p>إذن، قاعدة المقارنة تشبه قاعدة الإسناد كثيراً. بعبارة أخرى، تكون قيمتان قابلتين للمقارنة إذا أمكن تحويل إحداهما ضمنياً إلى نوع الأخرى. أليس كذلك؟ تقريباً، لأن هناك قاعدة أخرى ذات أولوية أعلى من قاعدة المقارنة الأساسية المذكورة أعلاه.</p>
<p>إذا كان كلا المعامَلين بهما في مقارنة ما منمَّطين، فيجب أن يكون نوعاهما كليهما <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">نوعين قابلين للمقارنة</a>.</p>
<p>بحسب القاعدة أعلاه، إذا طبّق نوع غير قابل للمقارنة (وهو بالضرورة نوع غير واجهي) نوع واجهة ما، فمن غير القانوني مقارنة قيم النوعين، حتى لو أمكن تحويل قيم النوع الأول (غير الواجهي) ضمنياً إلى النوع الثاني (الواجهي).</p>
<p>لاحظ أنه على الرغم من أن قيم أنواع الشرائح/الخرائط/الدوال لا تدعم المقارنات، فيمكن مقارنتها بقيم nil غير المنمَّطة (المعروفة أيضاً بمعرّفات <code>nil</code> المجرّدة).</p>
<p>لا تغطي القواعد الأساسية الموصوفة أعلاه جميع الحالات. فماذا لو كان كلا المعامَلين بهما في مقارنة ما قيمتين غير منمَّطتين (ثابتتين)؟ القواعد الإضافية بسيطة:</p>
<ul>
<li>يمكن مقارنة القيم المنطقية غير المنمَّطة بقيم منطقية غير منمَّطة.</li>
<li>يمكن مقارنة القيم العددية غير المنمَّطة بقيم عددية غير منمَّطة.</li>
<li>يمكن مقارنة قيم النصوص غير المنمَّطة بقيم نصوص غير منمَّطة.</li>
</ul>
<p>تتبع نتائج مقارنة قيمتين عدديتين غير منمَّطتين الحدس.</p>
<p>لاحظ أنه لا يمكن مقارنة قيمة nil غير منمَّطة بقيمة nil غير منمَّطة أخرى.</p>
<p>أي مقارنة ينتج عنها قيمة منطقية غير منمَّطة.</p>
<p>يعرض المثال التالي بعض المقارنات المتعلقة بأنواع غير قابلة للمقارنة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// بعض المتغيرات من أنواع غير قابلة للمقارنة.</span>
<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> f <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>()
<span class="hljs-keyword">var</span> t <span class="hljs-keyword">struct</span> {x []<span class="hljs-type">int</span>}
<span class="hljs-keyword">var</span> a [<span class="hljs-number">5</span>]<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// الأسطر التالية تفشل في التصريف.</span>
	<span class="hljs-comment">/*
	_ = s == s
	_ = m == m
	_ = f == f
	_ = t == t
	_ = a == a
	_ = nil == nil
	_ = s == interface{}(nil)
	_ = m == interface{}(nil)
	_ = f == interface{}(nil)
	*/</span>

	<span class="hljs-comment">// الأسطر التالية تُصرَّف بنجاح.</span>
	_ = s == <span class="hljs-literal">nil</span>
	_ = m == <span class="hljs-literal">nil</span>
	_ = f == <span class="hljs-literal">nil</span>
	_ = <span class="hljs-number">123</span> == <span class="hljs-keyword">interface</span>{}(<span class="hljs-literal">nil</span>)
	_ = <span class="hljs-literal">true</span> == <span class="hljs-keyword">interface</span>{}(<span class="hljs-literal">nil</span>)
	_ = <span class="hljs-string">&quot;abc&quot;</span> == <span class="hljs-keyword">interface</span>{}(<span class="hljs-literal">nil</span>)
}
</code></pre>
<h3 id="كيف-تقارن-قيمتان">كيف تُقارَن قيمتان؟</h3>
<p>لنفترض أن قيمتين قابلتين للمقارنة ولهما النوع نفسه <code>T</code>. (إذا كان لهما نوعان مختلفان، فيجب أن تكون إحداهما قابلة للتحويل ضمنياً إلى نوع الأخرى. وهنا لا نأخذ في الاعتبار الحالات التي تكون فيها كلتا القيمتين غير منمَّطتين.)</p>
<ol>
<li>إذا كان <code>T</code> نوعاً منطقياً، تكون القيمتان متساويتين فقط إذا كانتا كلتاهما <code>true</code> أو كلتاهما <code>false</code>.</li>
<li>إذا كان <code>T</code> نوعاً صحيحاً، تكون القيمتان متساويتين فقط إذا كان لهما التمثيل نفسه في الذاكرة.</li>
<li>إذا كان <code>T</code> نوعاً عشرياً، تكون القيمتان متساويتين فقط إذا تحقق أي من الشروط التالية: - كلتاهما <code>+Inf</code>.</li>
</ol>
<ul>
<li>كلتاهما <code>-Inf</code>.</li>
<li>كل منهما إما <code>-0.0</code> أو <code>+0.0</code>.</li>
<li>كلتاهما ليست <code>NaN</code> ولهما تمثيل البايتات نفسه في الذاكرة.</li>
</ul>
<ol start="4">
<li>إذا كان <code>T</code> نوعاً مركّباً، تكون القيمتان متساويتين فقط إذا كان جزآهما الحقيقيان (كقيم عشرية) وجزآهما التخيليان (كقيم عشرية) متساويين كليهما.</li>
<li>إذا كان <code>T</code> نوع مؤشر (آمناً كان أو غير آمن)، تكون القيمتان متساويتين فقط إذا كانت عناوين الذاكرة المخزّنة فيهما متساوية.</li>
<li>إذا كان <code>T</code> نوع قناة، تكون قيمتا القناتين متساويتين إذا كانتا تشيران معاً إلى قيمة بنية القناة الداخلية الأساسية نفسها أو كانتا كلتاهما قناتين nil.</li>
<li>إذا كان <code>T</code> نوع بنية، فستُقارَن <a href="/article/fundamentals/struct#comparison">كل زوج من الحقول المتناظرة في قيمتي البنية</a>.</li>
<li>إذا كان <code>T</code> نوع مصفوفة، فستُقارَن <a href="/article/fundamentals/container#comparison">كل زوج من العناصر المتناظرة في قيمتي المصفوفة</a>.</li>
<li>إذا كان <code>T</code> نوع واجهة، فيُرجى قراءة <a href="/article/fundamentals/interface#comparison">كيف تُقارَن قيمتا واجهة</a>.</li>
<li>إذا كان <code>T</code> نوع نص، فيُرجى قراءة <a href="/article/fundamentals/string#comparison">كيف تُقارَن قيمتا نص</a>.</li>
</ol>
<p>يُرجى ملاحظة أن مقارنة واجهتين لهما النوع الديناميكي غير القابل للمقارنة نفسه تُنتج panic. وفيما يلي مثال ستحدث فيه بعض حالات panic أثناء المقارنات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
		a <span class="hljs-keyword">interface</span>{}
		b <span class="hljs-type">int</span>
	}
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = []<span class="hljs-type">int</span>{}
	<span class="hljs-keyword">var</span> y = T{a: x}
	<span class="hljs-keyword">var</span> z = [<span class="hljs-number">3</span>]T{{a: y}}

	<span class="hljs-comment">// كل سطر من الأسطر التالية قد يُنتج panic.</span>
	_ = x == x
	_ = y == y
	_ = z == z
}
</code></pre>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
