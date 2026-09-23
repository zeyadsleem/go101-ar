const s="type-embedding",n="fundamentals",a="تضمين الأنواع",e=[{depth:2,id:"كيف-يبدو-تضمين-الأنواع",text:"كيف يبدو تضمين الأنواع؟"},{depth:2,id:"ما-الأنواع-التي-يمكن-تضمينها",text:"ما الأنواع التي يمكن تضمينها؟"},{depth:2,id:"ما-أهمية-تضمين-الأنواع",text:"ما أهمية تضمين الأنواع؟"},{depth:2,id:"هل-يكتسب-النوع-المضمن-حقول-الأنواع-المضمنة-وطرقها",text:"هل يكتسب النوع المضمِّن حقول الأنواع المضمَّنة وطرقها؟"},{depth:2,id:"اختصارات-المحددات",text:"اختصارات المُحدِّدات"},{depth:2,id:"تظليل-المحددات-وتصادمها",text:"تظليل المُحدِّدات وتصادمها"},{depth:2,id:"الطرق-الضمنية-للأنواع-المضمنة",text:"الطرق الضمنية للأنواع المضمِّنة"},{depth:2,id:"تطبيع-قيم-الطرق-المرقاة-وتقييمها",text:"تطبيع قيم الطرق المُرقّاة وتقييمها"},{depth:2,id:"أنواع-الواجهات-تضمن-جميع-أصناف-الأنواع",text:"أنواع الواجهات تضمّن جميع أصناف الأنواع"},{depth:2,id:"مثال-شائق-على-تضمين-الأنواع",text:"مثال شائق على تضمين الأنواع"}],p=`<p>من مقالة <a href="/article/fundamentals/struct">البنى في Go</a>، نعلم أن نوع بنية يمكن أن يمتلك حقولاً كثيرة. يتكوّن كل حقل من اسم حقل ونوع حقل واحد. في الواقع، يمكن أحياناً أن يتكوّن حقل بنية من نوع حقل فقط. تُسمّى طريقة تعريف حقول البنية تضمين الأنواع (type embedding).</p>
<p>ستشرح هذه المقالة الهدف من تضمين الأنواع وجميع أنواع التفاصيل في تضمين الأنواع.</p>
<h2 id="كيف-يبدو-تضمين-الأنواع">كيف يبدو تضمين الأنواع؟</h2>
<p>إليك مثالاً يوضّح تضمين الأنواع:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;net/http&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> P = *<span class="hljs-type">bool</span>
	<span class="hljs-keyword">type</span> M = <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">struct</span> {
		<span class="hljs-type">string</span> <span class="hljs-comment">// نوع مُسمّى غير مؤشر</span>
		<span class="hljs-type">error</span>  <span class="hljs-comment">// نوع واجهة مُسمّى</span>
		*<span class="hljs-type">int</span>   <span class="hljs-comment">// نوع مؤشر غير مُسمّى</span>
		P      <span class="hljs-comment">// اسم مستعار لنوع مؤشر غير مُسمّى</span>
		M      <span class="hljs-comment">// اسم مستعار لنوع غير مُسمّى</span>

		http.Header <span class="hljs-comment">// نوع خريطة مُسمّى</span>
	}
	x.<span class="hljs-type">string</span> = <span class="hljs-string">&quot;Go&quot;</span>
	x.<span class="hljs-type">error</span> = <span class="hljs-literal">nil</span>
	x.<span class="hljs-type">int</span> = <span class="hljs-built_in">new</span>(<span class="hljs-type">int</span>)
	x.P = <span class="hljs-built_in">new</span>(<span class="hljs-type">bool</span>)
	x.M = <span class="hljs-built_in">make</span>(M)
	x.Header = http.Header{}
}
</code></pre>
<p>في المثال أعلاه، ضُمِّنت ستة أنواع في نوع البنية. ويشكّل كل تضمين نوع حقل بنية مضمَّناً (embedded field).</p>
<p>تُسمّى الحقول المضمَّنة أيضاً الحقول المجهولة (anonymous fields). ومع ذلك، فإن لكل حقل مضمَّن اسماً محدَّداً ضمنياً. ويعمل اسم النوع <a href="https://golang.org/ref/spec#Qualified_identifiers">غير المؤهَّل (unqualified)</a> لحقل مضمَّن كاسم للحقل. على سبيل المثال، أسماء الحقول المضمَّنة الستة في الأمثلة أعلاه هي <code>string</code> و<code>error</code> و<code>int</code> و<code>P</code> و<code>M</code> و<code>Header</code> على التوالي.</p>
<h2 id="ما-الأنواع-التي-يمكن-تضمينها">ما الأنواع التي يمكن تضمينها؟</h2>
<p>تقول مواصفة Go الحالية (الإصدار 1.25) <a href="https://golang.org/ref/spec#Struct_types">ما يلي</a></p>
<blockquote>
<p>يجب تحديد الحقل المضمَّن كاسم نوع <code>T</code> أو كمؤشر إلى اسم نوع غير واجهة <code>*T</code>، ولا يجوز أن يكون <code>T</code> نفسه نوع مؤشر.</p>
</blockquote>
<p>كان الوصف أعلاه دقيقاً قبل Go 1.9. ولكن مع إدخال الأسماء المستعارة للأنواع (type aliases) في Go 1.9، <a href="https://github.com/golang/go/issues/22005">أصبح هذا الوصف قديماً وغير دقيق بعض الشيء</a>. على سبيل المثال، لا يشمل الوصف حالة الحقل <code>P</code> في مثال القسم السابق.</p>
<p>هنا، تحاول المقالة تقديم أوصاف أكثر دقة.</p>
<ul>
<li>يمكن تضمين اسم النوع <code>T</code> كحقل مضمَّن ما لم يكن <code>T</code> يدل على نوع مؤشر مُسمّى أو على نوع مؤشر نوعه الأساس (base type) إما مؤشر وإما نوع واجهة.</li>
<li>يمكن تضمين نوع المؤشر <code>*T</code>، حيث <code>T</code> اسم نوع يدل على النوع الأساس لنوع المؤشر، كحقل مضمَّن ما لم يكن اسم النوع <code>T</code> يدل على نوع مؤشر أو نوع واجهة.</li>
</ul>
<p>يسرد ما يلي بعض الأمثلة على أنواع يمكن تضمينها وأنواع لا يمكن:</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Encoder <span class="hljs-keyword">interface</span> {Encode([]<span class="hljs-type">byte</span>) []<span class="hljs-type">byte</span>}
<span class="hljs-keyword">type</span> Person <span class="hljs-keyword">struct</span> {name <span class="hljs-type">string</span>; age <span class="hljs-type">int</span>}
<span class="hljs-keyword">type</span> Alias = <span class="hljs-keyword">struct</span> {name <span class="hljs-type">string</span>; age <span class="hljs-type">int</span>}
<span class="hljs-keyword">type</span> AliasPtr = *<span class="hljs-keyword">struct</span> {name <span class="hljs-type">string</span>; age <span class="hljs-type">int</span>}
<span class="hljs-keyword">type</span> IntPtr *<span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> AliasPP = *IntPtr

<span class="hljs-comment">// يمكن تضمين هذه الأنواع والأسماء المستعارة.</span>
Encoder
Person
*Person
Alias
*Alias
AliasPtr
<span class="hljs-type">int</span>
*<span class="hljs-type">int</span>

<span class="hljs-comment">// لا يمكن تضمين هذه الأنواع والأسماء المستعارة.</span>
AliasPP          <span class="hljs-comment">// النوع الأساس نوع مؤشر</span>
*Encoder         <span class="hljs-comment">// النوع الأساس نوع واجهة</span>
*AliasPtr        <span class="hljs-comment">// النوع الأساس نوع مؤشر</span>
IntPtr           <span class="hljs-comment">// نوع مؤشر مُسمّى</span>
*IntPtr          <span class="hljs-comment">// النوع الأساس نوع مؤشر</span>
*<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>        <span class="hljs-comment">// النوع الأساس نوع غير مُسمّى</span>
<span class="hljs-keyword">struct</span> {age <span class="hljs-type">int</span>} <span class="hljs-comment">// نوع غير مُسمّى غير مؤشر</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>   <span class="hljs-comment">// نوع غير مُسمّى غير مؤشر</span>
[]<span class="hljs-type">int64</span>          <span class="hljs-comment">// نوع غير مُسمّى غير مؤشر</span>
<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>           <span class="hljs-comment">// نوع غير مُسمّى غير مؤشر</span>
</code></pre>
<p>لا يُسمح لحقلين بأن يحملا الاسم نفسه في بنية، ولا يوجد استثناء لذلك في حقول البنية المجهولة. ووفقاً لقواعد تسمية الحقول المضمَّنة، لا يمكن تضمين نوع مؤشر غير مُسمّى مع نوعه الأساس في نوع البنية نفسه. على سبيل المثال، لا يمكن تضمين <code>int</code> و<code>*int</code> في نوع البنية نفسه.</p>
<p>لا يمكن لنوع بنية أن يضمّن نفسه أو أسماءه المستعارة، بشكل تعاودي.</p>
<p>بشكل عام، لا يكون تضمين الأنواع ذا معنى إلا للأنواع التي تمتلك حقولاً أو طرقاً (ستوضّح الأقسام التالية السبب)، مع أنه يمكن أيضاً تضمين بعض الأنواع التي لا تمتلك أي حقل أو طريقة.</p>
<h2 id="ما-أهمية-تضمين-الأنواع">ما أهمية تضمين الأنواع؟</h2>
<p>الهدف الرئيسي من تضمين الأنواع هو توسيع وظائف الأنواع المضمَّنة إلى النوع المضمِّن، حتى لا نحتاج إلى إعادة تنفيذ وظائف الأنواع المضمَّنة من أجل النوع المضمِّن.</p>
<p>تستخدم لغات برمجة كائنية التوجه أخرى كثيرة الوراثة (inheritance) لتحقيق الهدف نفسه الذي يحققه تضمين الأنواع. ولكل من الآليتين <a href="https://en.wikipedia.org/wiki/Composition_over_inheritance">فوائدها ومساوئها</a>. ولن تناقش هذه المقالة هنا أيهما أفضل. ينبغي أن نعرف فقط أن Go اختارت آلية تضمين الأنواع، وأن هناك فرقاً كبيراً بين الآليتين:</p>
<ul>
<li>إذا ورث نوع <code>T</code> نوعاً آخر، فإن النوع <code>T</code> يكتسب قدرات النوع الآخر. وفي الوقت نفسه، يمكن أيضاً اعتبار كل قيمة من النوع <code>T</code> قيمة من النوع الآخر.</li>
<li>إذا ضمّن نوع <code>T</code> نوعاً آخر، فإن النوع الآخر يصبح جزءاً من النوع <code>T</code>، ويكتسب النوع <code>T</code> قدرات النوع الآخر، لكن لا يمكن اعتبار أي من قيم النوع <code>T</code> قيمة من النوع الآخر.</li>
</ul>
<p>إليك مثالاً يوضّح كيف يوسّع النوع المضمِّن وظائف النوع المضمَّن.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Person <span class="hljs-keyword">struct</span> {
	Name <span class="hljs-type">string</span>
	Age  <span class="hljs-type">int</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p Person)</span></span> PrintName() {
	fmt.Println(<span class="hljs-string">&quot;Name:&quot;</span>, p.Name)
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(p *Person)</span></span> SetAge(age <span class="hljs-type">int</span>) {
	p.Age = age
}

<span class="hljs-keyword">type</span> Singer <span class="hljs-keyword">struct</span> {
	Person <span class="hljs-comment">// يوسّع Person بتضمينه</span>
	works  []<span class="hljs-type">string</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> gaga = Singer{Person: Person{<span class="hljs-string">&quot;Gaga&quot;</span>, <span class="hljs-number">30</span>}}
	gaga.PrintName() <span class="hljs-comment">// Name: Gaga</span>
	gaga.Name = <span class="hljs-string">&quot;Lady Gaga&quot;</span>
	(&amp;gaga).SetAge(<span class="hljs-number">31</span>)
	(&amp;gaga).PrintName()   <span class="hljs-comment">// Name: Lady Gaga</span>
	fmt.Println(gaga.Age) <span class="hljs-comment">// 31</span>
}
</code></pre>
<p>من المثال أعلاه، يبدو أنه بعد تضمين النوع <code>Person</code>، يكتسب النوع <code>Singer</code> جميع طرق وحقول النوع <code>Person</code>، ويكتسب النوع <code>*Singer</code> جميع طرق النوع <code>*Person</code>. فهل هذه الاستنتاجات صحيحة؟ ستجيب الأقسام التالية عن هذا السؤال.</p>
<p>لاحظ أن قيمة <code>Singer</code> ليست قيمة <code>Person</code>، فالشيفرة التالية لا تُصرَّف:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> gaga = Singer{}
<span class="hljs-keyword">var</span> _ Person = gaga
</code></pre>
<h2 id="هل-يكتسب-النوع-المضمن-حقول-الأنواع-المضمنة-وطرقها">هل يكتسب النوع المضمِّن حقول الأنواع المضمَّنة وطرقها؟</h2>
<p>لنسرد جميع حقول وطرق النوع <code>Singer</code> وطرق النوع <code>*Singer</code> المستخدمة في المثال السابق باستخدام <a href="/article/fundamentals/reflection">وظائف الانعكاس</a> التي توفرها حزمة <code>reflect</code> القياسية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

... <span class="hljs-comment">// الأنواع المعرَّفة في المثال السابق</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	t := reflect.TypeOf(Singer{}) <span class="hljs-comment">// نوع Singer</span>
	fmt.Println(t, <span class="hljs-string">&quot;has&quot;</span>, t.NumField(), <span class="hljs-string">&quot;fields:&quot;</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; t.NumField(); i++ {
		fmt.Print(<span class="hljs-string">&quot; field#&quot;</span>, i, <span class="hljs-string">&quot;: &quot;</span>, t.Field(i).Name, <span class="hljs-string">&quot;\\n&quot;</span>)
	}
	fmt.Println(t, <span class="hljs-string">&quot;has&quot;</span>, t.NumMethod(), <span class="hljs-string">&quot;methods:&quot;</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; t.NumMethod(); i++ {
		fmt.Print(<span class="hljs-string">&quot; method#&quot;</span>, i, <span class="hljs-string">&quot;: &quot;</span>, t.Method(i).Name, <span class="hljs-string">&quot;\\n&quot;</span>)
	}

	pt := reflect.TypeOf(&amp;Singer{}) <span class="hljs-comment">// نوع *Singer</span>
	fmt.Println(pt, <span class="hljs-string">&quot;has&quot;</span>, pt.NumMethod(), <span class="hljs-string">&quot;methods:&quot;</span>)
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; pt.NumMethod(); i++ {
		fmt.Print(<span class="hljs-string">&quot; method#&quot;</span>, i, <span class="hljs-string">&quot;: &quot;</span>, pt.Method(i).Name, <span class="hljs-string">&quot;\\n&quot;</span>)
	}
}
</code></pre>
<p>النتيجة:</p>
<pre><code>
main.Singer has 2 fields:
 field#0: Person
 field#1: works
main.Singer has 1 methods:
 method#0: PrintName
*main.Singer has 2 methods:
 method#0: PrintName
 method#1: SetAge
</code></pre>
<p>من النتيجة، نعلم أن النوع <code>Singer</code> يمتلك فعلاً طريقة <code>PrintName</code>، وأن النوع <code>*Singer</code> يمتلك فعلاً طريقتين، <code>PrintName</code> و<code>SetAge</code>. لكن النوع <code>Singer</code> لا يمتلك حقل <code>Name</code>. فلماذا يكون تعبير المُحدِّد <code>gaga.Name</code> صالحاً لقيمة <code>gaga</code> من النوع <code>Singer</code>؟ اقرأ القسم التالي لتعرف السبب.</p>
<h2 id="اختصارات-المحددات">اختصارات المُحدِّدات</h2>
<p>من مقالتَي <a href="/article/fundamentals/struct">البنى في Go</a> و<a href="/article/fundamentals/method">الطرق في Go</a>، تعلمنا أنه بالنسبة لقيمة <code>x</code>، يُسمّى <code>x.y</code> مُحدِّداً (selector)، حيث <code>y</code> إما اسم حقل وإما اسم طريقة. وإذا كان <code>y</code> اسم حقل، فيجب أن تكون <code>x</code> قيمة بنية أو قيمة مؤشر إلى بنية. والمُحدِّد تعبير يمثل قيمة. وإذا كان المُحدِّد <code>x.y</code> يدل على حقل، فقد يمتلك بدوره حقوله الخاصة (إذا كانت <code>x.y</code> قيمة بنية) وطرقه. مثل <code>x.y.z</code>، حيث يمكن أن يكون <code>z</code> أيضاً إما اسم حقل وإما اسم طريقة.</p>
<p>في Go، (دون اعتبار تصادم المُحدِّدات وتظليلها (colliding and shadowing) المشروحين في قسم لاحق)، إذا كان اسم أوسط في مُحدِّد يقابل حقلاً مضمَّناً، فيمكن حذف ذلك الاسم من المُحدِّد. لهذا تُسمّى الحقول المضمَّنة أيضاً حقولاً مجهولة.</p>
<p>على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> A <span class="hljs-keyword">struct</span> {
	FieldX <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a A)</span></span> MethodA() {}

<span class="hljs-keyword">type</span> B <span class="hljs-keyword">struct</span> {
	*A
}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">struct</span> {
	B
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c = &amp;C{B: B{A: &amp;A{FieldX: <span class="hljs-number">5</span>}}}

	<span class="hljs-comment">// الأسطر الأربعة التالية متكافئة.</span>
	_ = c.B.A.FieldX
	_ = c.B.FieldX
	_ = c.A.FieldX <span class="hljs-comment">// A حقل مُرقّى لـ C</span>
	_ = c.FieldX   <span class="hljs-comment">// FieldX حقل مُرقّى</span>

	<span class="hljs-comment">// الأسطر الأربعة التالية متكافئة.</span>
	c.B.A.MethodA()
	c.B.MethodA()
	c.A.MethodA()
	c.MethodA() <span class="hljs-comment">// MethodA طريقة مُرقّاة لـ C</span>
}
</code></pre>
<p>لهذا يكون التعبير <code>gaga.Name</code> صالحاً في مثال القسم السابق؛ فهو مجرد اختصار لـ <code>gaga.Person.Name</code>.</p>
<p>وبالمثل، يمكن اعتبار المُحدِّد <code>gaga.PrintName</code> اختصاراً لـ <code>gaga.Person.PrintName</code>. لكن لا بأس أيضاً إن اعتبرناه ليس اختصاراً؛ فالنوع <code>Singer</code> يمتلك فعلاً طريقة <code>PrintName</code>، وإن كانت الطريقة معرَّفة ضمنياً (اقرأ القسم الذي يلي القسم التالي للتفاصيل). ولسبب مشابه، يمكن أيضاً اعتبار المُحدِّدين <code>(&amp;gaga).PrintName</code> و<code>(&amp;gaga).SetAge</code> اختصارين لـ <code>(&amp;gaga.Person).PrintName</code> و<code>(&amp;gaga.Person).SetAge</code>، أو عدم اعتبارهما كذلك.</p>
<p>يُسمّى <code>Name</code> حقلاً مُرقّى (promoted field) للنوع <code>Singer</code>. وتُسمّى <code>PrintName</code> طريقة مُرقّاة (promoted method) للنوع <code>Singer</code>.</p>
<p>لاحظ أننا نستطيع أيضاً استخدام المُحدِّد <code>gaga.SetAge</code>، لكن فقط إذا كانت <code>gaga</code> قيمة قابلة للعنونة (addressable) من النوع <code>Singer</code>. إنه مجرد سكر نحوي (syntactical sugar) لـ <code>(&amp;gaga).SetAge</code>. اقرأ <a href="/article/fundamentals/method#call">استدعاءات الطرق</a> للتفاصيل.</p>
<p>في الأمثلة أعلاه، يُسمّى <code>c.B.A.FieldX</code> الصيغة الكاملة للمُحدِّدات <code>c.FieldX</code> و<code>c.B.FieldX</code> و<code>c.A.FieldX</code>. وبالمثل، يُسمّى <code>c.B.A.MethodA</code> الصيغة الكاملة للمُحدِّدات <code>c.MethodA</code> و<code>c.B.MethodA</code> و<code>c.A.MethodA</code>.</p>
<p>إذا كان كل اسم أوسط في الصيغة الكاملة لمُحدِّد يقابل حقلاً مضمَّناً، فيُسمّى عدد الأسماء الوسطى في المُحدِّد عمق المُحدِّد. على سبيل المثال، عمق المُحدِّد <code>c.MethodA</code> المستخدم في مثال أعلاه هو 2، لأن الصيغة الكاملة للمُحدِّد هي <code>c.B.A.MethodA</code>.</p>
<h2 id="تظليل-المحددات-وتصادمها">تظليل المُحدِّدات وتصادمها</h2>
<p>بالنسبة لقيمة <code>x</code> (ينبغي أن نفترض دائماً أنها قابلة للعنونة، حتى لو لم تكن كذلك)، من الممكن أن يكون لكثير من صيغها الكاملة للمُحدِّدات العنصر الأخير نفسه <code>y</code>، وأن يمثّل كل اسم أوسط في هذه المُحدِّدات حقلاً مضمَّناً. في مثل هذه الحالات،</p>
<ul>
<li>لا يمكن اختصار سوى الصيغة الكاملة للمُحدِّد ذات العمق الأقل (بافتراض أنها الوحيدة) إلى <code>x.y</code>. وبعبارة أخرى، يدل <code>x.y</code> على الصيغة الكاملة للمُحدِّد ذات العمق الأقل. وتُظلَّل بقية الصيغ الكاملة للمُحدِّدات بواسطة ذات العمق الأقل.</li>
<li>إذا وُجد أكثر من صيغة كاملة لمُحدِّد بالعمق الأقل، فلا يمكن اختصار أي منها إلى <code>x.y</code>. ونقول إن تلك الصيغ الكاملة للمُحدِّدات ذات العمق الأقل تتصادم مع بعضها بعضاً.</li>
</ul>
<p>إذا ظُلِّل مُحدِّد طريقة بمُحدِّد طريقة آخر، وكانت مواصفتا الطريقتين المتقابلتين متطابقتين، نقول إن الطريقة الأولى مُتجاوَزة (overridden) بواسطة الأخرى.</p>
<p>على سبيل المثال، افترض أن <code>A</code> و<code>B</code> و<code>C</code> ثلاثة <a href="/article/fundamentals/type-system-overview#type-definition">أنواع معرَّفة</a>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> A <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">string</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(A)</span></span> y(<span class="hljs-type">int</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-keyword">type</span> B <span class="hljs-keyword">struct</span> {
	y <span class="hljs-type">bool</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(B)</span></span> x(<span class="hljs-type">string</span>) {}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">struct</span> {
	B
}
</code></pre>
<p>الشيفرة التالية لا تُصرَّف. والسبب أن عمقَي المُحدِّدين <code>v1.A.x</code> و<code>v1.B.x</code> متساويان، لذا يتصادم المُحدِّدان ولا يمكن اختصار أي منهما إلى <code>v1.x</code>. والوضع نفسه ينطبق على المُحدِّدين <code>v1.A.y</code> و<code>v1.B.y</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> v1 <span class="hljs-keyword">struct</span> {
	A
	B
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f1</span><span class="hljs-params">()</span></span> {
	_ = v1.x <span class="hljs-comment">// خطأ: مُحدِّد غامض v1.x</span>
	_ = v1.y <span class="hljs-comment">// خطأ: مُحدِّد غامض v1.y</span>
}
</code></pre>
<p>الشيفرة التالية تُصرَّف بلا مشكلة. فالمُحدِّد <code>v2.C.B.x</code> مُظلَّل بواسطة <code>v2.A.x</code>، لذا فإن المُحدِّد <code>v2.x</code> هو في الواقع صيغة مختصرة لـ <code>v2.A.x</code>. وللسبب نفسه، المُحدِّد <code>v2.y</code> صيغة مختصرة لـ <code>v2.A.y</code>، وليس لـ <code>v2.C.B.y</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> v2 <span class="hljs-keyword">struct</span> {
	A
	C
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f2</span><span class="hljs-params">()</span></span> {
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, v2.x) <span class="hljs-comment">// string</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, v2.y) <span class="hljs-comment">// func(int) bool</span>
}
</code></pre>
<p>المُحدِّدات المتصادمة أو المُظلَّلة لا تمنع ترقية مُحدِّداتها الأعمق. على سبيل المثال، لا يزال المُحدِّدان <code>.M</code> و<code>.z</code> يُرقَّيان في المثال التالي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> x <span class="hljs-type">string</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x)</span></span> M() {}

<span class="hljs-keyword">type</span> y <span class="hljs-keyword">struct</span> {
	z <span class="hljs-type">byte</span>
}

<span class="hljs-keyword">type</span> A <span class="hljs-keyword">struct</span> {
	x
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(A)</span></span> y(<span class="hljs-type">int</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-literal">false</span>
}

<span class="hljs-keyword">type</span> B <span class="hljs-keyword">struct</span> {
	y
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(B)</span></span> x(<span class="hljs-type">string</span>) {}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> v <span class="hljs-keyword">struct</span> {
		A
		B
	}
	<span class="hljs-comment">//_ = v.x // خطأ: مُحدِّد غامض v.x</span>
	<span class="hljs-comment">//_ = v.y // خطأ: مُحدِّد غامض v.y</span>
	_ = v.M <span class="hljs-comment">// حسن. &lt;=&gt; v.A.x.M</span>
	_ = v.z <span class="hljs-comment">// حسن. &lt;=&gt; v.B.y.z</span>
}
</code></pre>
<p>من التفاصيل غير المألوفة التي ينبغي ملاحظتها أن طريقتين غير مُصدَّرتين (أو حقلين) من حزمتين مختلفتين تُعتبران دائماً معرِّفين مختلفين، حتى لو كان اسماهما متطابقين. لذا لن تتصادم أو تُظلِّل بعضها بعضاً أبداً عندما تُضمَّن أنواعها المالكة في نوع البنية نفسه. على سبيل المثال، برنامج يتكوّن من حزمتين كما يلي سيُصرَّف ويعمل بلا مشكلة. لكن إذا استُبدلت جميع حالات <code>m()</code> بـ <code>M()</code>، فسيفشل تصريف البرنامج لأن <code>A.M</code> و<code>B.M</code> يتصادمان مع بعضهما، وبالتالي لا يكون <code>c.M</code> مُحدِّداً صالحاً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> foo <span class="hljs-comment">// import &quot;x.y/foo&quot;</span>

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> A <span class="hljs-keyword">struct</span> {
	n <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a A)</span></span> m() {
	fmt.Println(<span class="hljs-string">&quot;A&quot;</span>, a.n)
}

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span> {
	m()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Bar</span><span class="hljs-params">(i I)</span></span> {
	i.m()
}
</code></pre>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;x.y/foo&quot;</span>

<span class="hljs-keyword">type</span> B <span class="hljs-keyword">struct</span> {
	n <span class="hljs-type">bool</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b B)</span></span> m() {
	fmt.Println(<span class="hljs-string">&quot;B&quot;</span>, b.n)
}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">struct</span>{
	foo.A
	B
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c C
	c.m()      <span class="hljs-comment">// B false</span>
	foo.Bar(c) <span class="hljs-comment">// A 0</span>
}
</code></pre>
<h2 id="الطرق-الضمنية-للأنواع-المضمنة">الطرق الضمنية للأنواع المضمِّنة</h2>
<p>كما ذُكر أعلاه، يمتلك كل من النوع <code>Singer</code> والنوع <code>*Singer</code> طريقة <code>PrintName</code>، ويمتلك النوع <code>*Singer</code> أيضاً طريقة <code>SetAge</code>. لكننا لم نعرّف هذه الطرق صراحةً للنوعين أبداً. فمن أين تأتي هذه الطرق؟</p>
<p>في الواقع، افترض أن نوع بنية <code>S</code> يضمّن نوعاً (أو اسم نوع مستعار) <code>T</code> وأن التضمين قانوني،</p>
<ul>
<li>لكل طريقة من طرق النوع المضمَّن <code>T</code>، إذا لم تتصادم المُحدِّدات المؤدية إلى تلك الطريقة مع مُحدِّدات أخرى ولم تُظلَّل بها، فستعلن المصرِّفات ضمناً طريقة مقابلة بالمواصفات نفسها لنوع البنية المضمِّن <code>S</code>. وبالتالي، ستعلن المصرِّفات أيضاً <a href="/article/fundamentals/method#implicit-pointer-methods">طريقة مقابلة ضمناً</a> لنوع المؤشر <code>*S</code>.</li>
<li>ولكل طريقة من طرق نوع المؤشر <code>*T</code>، إذا لم تتصادم المُحدِّدات المؤدية إلى تلك الطريقة مع مُحدِّدات أخرى ولم تُظلَّل بها، فستعلن المصرِّفات ضمناً طريقة مقابلة بالمواصفات نفسها لنوع المؤشر <code>*S</code>.</li>
</ul>
<p>وببساطة،</p>
<ul>
<li>يكتسب كل من النوع <code>struct{Embedded}</code> والنوع <code>*struct{Embedded}</code> (إذا كانا صالحين) جميع طرق النوع الذي يدل عليه <code>Embedded</code>.</li>
<li>وتكتسب الأنواع <code>*struct{Embedded}</code> و<code>struct{*Embedded}</code> و<code>*struct{*Embedded}</code> (إذا كانت صالحة) جميعاً جميع طرق النوع <code>*Embedded</code>.</li>
</ul>
<p>تُعلن المصرِّفات الطرق (المُرقّاة) التالية ضمناً للنوع <code>Singer</code> والنوع <code>*Singer</code>.</p>
<pre><code class="language-go">
<span class="hljs-comment">// ملاحظة: هذه التعريفات ليست صيغة Go قانونية.</span>
<span class="hljs-comment">// وهي معروضة هنا لغرض الشرح فقط.</span>
<span class="hljs-comment">// إنها توضّح كيف تُقيَّم قيم الطرق الضمنية</span>
<span class="hljs-comment">// (اقرأ القسم التالي للمزيد).</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s Singer)</span></span> PrintName = s.Person.PrintName
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *Singer)</span></span> PrintName = (*s).Person.PrintName
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(s *Singer)</span></span> SetAge = (&amp;(*s).Person).SetAge
</code></pre>
<p>الأجزاء اليمنى هي الصيغ الكاملة المقابلة للمُحدِّدات.</p>
<p>من مقالة <a href="/article/fundamentals/method">الطرق في Go</a>، نعلم أننا لا نستطيع تعريف طرق صراحةً لأنواع البنى غير المُسمّاة وأنواع المؤشرات غير المُسمّاة التي أنواعها الأساس بنى غير مُسمّاة. لكن من خلال تضمين الأنواع، يمكن لهذه الأنواع غير المُسمّاة أن تمتلك طرقاً أيضاً.</p>
<p>إذا ضمّن نوع بنية نوعاً يطبّق نوع واجهة (وقد يكون النوع المضمَّن هو نوع الواجهة نفسه)، فإن نوع البنية يطبّق نوع الواجهة أيضاً عموماً، إلا إذا كانت هناك طريقة تحددها الواجهة مُظلَّلة أو متصادمة مع طرق أو حقول أخرى. على سبيل المثال، في البرنامج المثال أعلاه، يطبّق كل من نوع البنية المضمِّن ونوع المؤشر الذي نوعه الأساس هو نوع البنية المضمِّن نوع الواجهة <code>I</code>.</p>
<p>لاحظ أن النوع لا يكتسب إلا طرق الأنواع التي يضمّنها مباشرةً أو غير مباشرة. وبعبارة أخرى، تتكوّن مجموعة الطرق (method set) لنوع ما من الطرق المعرَّفة مباشرةً (سواء صراحةً أو ضمناً) للنوع، ومن مجموعة الطرق للنوع الكامن (underlying type) لهذا النوع. على سبيل المثال، في الشيفرة التالية،</p>
<ul>
<li>لا يمتلك النوع <code>Age</code> أي طرق، لأنه لا يضمّن أي أنواع.</li>
<li>يمتلك النوع <code>X</code> طريقتين، <code>IsOdd</code> و<code>Double</code>. وقد اكتُسبت <code>IsOdd</code> بتضمين النوع <code>MyInt</code>.</li>
<li>لا يمتلك النوع <code>Y</code> أي طرق، لأن النوع <code>Age</code> المضمَّن فيه لا يمتلك طرقاً.</li>
<li>يمتلك النوع <code>Z</code> طريقة واحدة فقط، <code>IsOdd</code>، وهي مكتسبة من تضمين النوع <code>MyInt</code>. ولا يكتسب الطريقة <code>Double</code> من النوع <code>X</code>، لأنه لا يضمّن النوع <code>X</code>.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mi MyInt)</span></span> IsOdd() <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> mi%<span class="hljs-number">2</span> == <span class="hljs-number">1</span>
}

<span class="hljs-keyword">type</span> Age MyInt

<span class="hljs-keyword">type</span> X <span class="hljs-keyword">struct</span> {
	MyInt
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x X)</span></span> Double() MyInt {
	<span class="hljs-keyword">return</span> x.MyInt + x.MyInt
}

<span class="hljs-keyword">type</span> Y <span class="hljs-keyword">struct</span> {
	Age
}

<span class="hljs-keyword">type</span> Z X
</code></pre>
<h2 id="تطبيع-قيم-الطرق-المرقاة-وتقييمها">تطبيع قيم الطرق المُرقّاة وتقييمها</h2>
<p>افترض أن <code>v.m</code> تعبير صالح لقيمة طريقة مُرقّاة؛ فستُطبِّعه المصرِّفات كنتيجة لتحويل عمليات أخذ العنوان وإلغاء الإشارة إلى المؤشر الضمنية إلى عمليات صريحة في الصيغة الكاملة المقابلة للمُحدِّد <code>v.m</code>.</p>
<p>وكما في أي <a href="/article/fundamentals/method#method-value-evaluation">تقييم آخر لقيمة طريقة</a>، فإنه بالنسبة إلى تعبير قيمة طريقة مُطبَّع <code>v.m</code>، وفي وقت التشغيل، عندما تُقيَّم قيمة الطريقة <code>v.m</code>، يُقيَّم معطى المستقبِل <code>v</code> وتُحفظ نسخة من نتيجة التقييم وتُستخدم في الاستدعاءات اللاحقة لقيمة الطريقة.</p>
<p>على سبيل المثال، في الشيفرة التالية</p>
<ul>
<li>الصيغة الكاملة لمُحدِّد تعبير الطريقة المُرقّاة <code>s.M1</code> هي <code>s.T.X.M1</code>. وبعد تحويل عمليات أخذ العنوان وإلغاء الإشارة إلى المؤشر الضمنية فيه، تصبح <code>(*s.T).X.M1</code>. وفي وقت التشغيل، يُقيَّم معطى المستقبِل <code>(*s.T).X</code> وتُحفظ نسخة من نتيجة التقييم وتُستخدم في الاستدعاءات اللاحقة لقيمة الطريقة المُرقّاة. ونتيجة التقييم هي <code>1</code>، ولهذا يطبع الاستدعاء <code>f()</code> دائماً <code>1</code>.</li>
<li>الصيغة الكاملة لمُحدِّد تعبير الطريقة المُرقّاة <code>s.M2</code> هي <code>s.T.X.M2</code>. وبعد تحويل عمليات أخذ العنوان وإلغاء الإشارة إلى المؤشر الضمنية فيه، تصبح <code>(&amp;(*s.T).X).M2</code>. وفي وقت التشغيل، يُقيَّم معطى المستقبِل <code>&amp;(*s.T).X</code> وتُحفظ نسخة من نتيجة التقييم وتُستخدم في الاستدعاءات اللاحقة لقيمة الطريقة المُرقّاة. ونتيجة التقييم هي عنوان الحقل <code>s.X</code> (المعروف أيضاً بـ <code>(*s.T).X</code>). وأي تغيير في القيمة <code>s.X</code> سينعكس من خلال إلغاء الإشارة إلى العنوان، لكن التغييرات في القيمة <code>s.T</code> ليس لها تأثير على نتيجة التقييم، ولهذا يطبع الاستدعاءان <code>g()</code> كلاهما <code>2</code>.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> X <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x X)</span></span> M1() {
	fmt.Println(x)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(x *X)</span></span> M2() {
	fmt.Println(*x)
}

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> { X }

<span class="hljs-keyword">type</span> S <span class="hljs-keyword">struct</span> { *T }

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t = &amp;T{X: <span class="hljs-number">1</span>}
	<span class="hljs-keyword">var</span> s = S{T: t}
	<span class="hljs-keyword">var</span> f = s.M1 <span class="hljs-comment">// &lt;=&gt; (*s.T).X.M1</span>
	<span class="hljs-keyword">var</span> g = s.M2 <span class="hljs-comment">// &lt;=&gt; (&amp;(*s.T).X).M2</span>
	s.X = <span class="hljs-number">2</span>
	f() <span class="hljs-comment">// 1</span>
	g() <span class="hljs-comment">// 2</span>
	s.T = &amp;T{X: <span class="hljs-number">3</span>}
	f() <span class="hljs-comment">// 1</span>
	g() <span class="hljs-comment">// 2</span>
}
</code></pre>
<h2 id="أنواع-الواجهات-تضمن-جميع-أصناف-الأنواع">أنواع الواجهات تضمّن جميع أصناف الأنواع</h2>
<p>يمكن لأنواع الواجهات تضمين جميع أصناف الأنواع. اقرأ <a href="/article/fundamentals/interface">الواجهات في Go</a> للتفاصيل.</p>
<h2 id="مثال-شائق-على-تضمين-الأنواع">مثال شائق على تضمين الأنواع</h2>
<p>في الختام، لنطّلع على مثال شائق. البرنامج المثال سيدخل في حلقة لا نهائية وسيحدث تجاوز سعة المكدس (stack overflow). إذا كنت قد فهمت المحتوى أعلاه و<a href="/article/fundamentals/interface#polymorphism">تعدد الأشكال (polymorphism)</a> وتضمين الأنواع، فمن السهل أن تفهم لماذا سيدخل في حلقة لا نهائية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span> {
	m()
}

<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span> {
	I
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> t T
	<span class="hljs-keyword">var</span> i = &amp;t
	t.I = i
	i.m() <span class="hljs-comment">// سيستدعي t.m()، ثم يستدعي i.m() مرة أخرى، ...</span>
}
</code></pre>
`,c={slug:s,group:n,title:a,headings:e,html:p};export{c as default,n as group,e as headings,p as html,s as slug,a as title};
