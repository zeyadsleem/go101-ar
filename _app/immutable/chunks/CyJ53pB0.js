const s="struct",n="fundamentals",a="البنى في Go",p=[{depth:2,id:"أنواع-البنى-وحرفيات-أنواع-البنى",text:"أنواع البنى وحرفيات أنواع البنى"},{depth:2,id:"قيم-البنى-الحرفية-والتعامل-مع-قيم-البنى",text:"قيم البنى الحرفية والتعامل مع قيم البنى"},{depth:2,id:"حول-إسنادات-قيم-البنى",text:"حول إسنادات قيم البنى"},{depth:2,id:"قابلية-حقول-البنية-للعنونة",text:"قابلية حقول البنية للعنونة"},{depth:2,id:"القيم-الحرفية-المركبة-غير-قابلة-للعنونة-لكن-يمكن-أخذ-عناوينها",text:"القيم الحرفية المركّبة غير قابلة للعنونة لكن يمكن أخذ عناوينها"},{depth:2,id:"في-محددات-الحقول-يمكن-أن-يكون-إلغاء-إشارة-المستقبلات-ضمنيا",text:"في مُحدِّدات الحقول، يمكن أن يكون إلغاء إشارة المستقبِلات ضمنيًا"},{depth:2,id:"حول-مقارنات-قيم-البنى",text:"حول مقارنات قيم البنى"},{depth:2,id:"حول-تحويلات-قيم-البنى",text:"حول تحويلات قيم البنى"},{depth:2,id:"يمكن-استخدام-أنواع-البنى-المجهولة-في-تعريفات-الحقول",text:"يمكن استخدام أنواع البنى المجهولة في تعريفات الحقول"},{depth:2,id:"المزيد-حول-أنواع-البنى",text:"المزيد حول أنواع البنى"}],o=`<p>كما في C، تدعم Go أيضًا أنواع البنى. ستقدّم هذه المقالة المعرفة الأساسية بأنواع البنى وقيمها في Go.</p>
<h2 id="أنواع-البنى-وحرفيات-أنواع-البنى">أنواع البنى وحرفيات أنواع البنى</h2>
<p>يبدأ كل حرفي نوع بنية غير مُسمّى بالكلمة المفتاحية <code>struct</code>، تليها سلسلة من تعريفات الحقول محصورة بين <code>{}</code>. عمومًا، يتكوّن كل تعريف حقل من اسم ونوع. ويمكن أن يكون عدد حقول نوع البنية صفرًا.</p>
<p>فيما يلي حرفي نوع بنية غير مُسمّى:</p>
<pre><code class="language-go">
<span class="hljs-keyword">struct</span> {
	title  <span class="hljs-type">string</span>
	author <span class="hljs-type">string</span>
	pages  <span class="hljs-type">int</span>
}
</code></pre>
<p>لنوع البنية أعلاه ثلاثة حقول. نوعا الحقلين <code>title</code> و<code>author</code> كلاهما <code>string</code>. ونوع الحقل <code>pages</code> هو <code>int</code>.</p>
<p>تسمّي بعض المقالات الحقول أيضًا متغيرات أعضاء.</p>
<p>يمكن تعريف الحقول المتتالية من النوع نفسه معًا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">struct</span> {
	title, author <span class="hljs-type">string</span>
	pages         <span class="hljs-type">int</span>
}
</code></pre>
<p>حجم نوع البنية هو مجموع أحجام جميع أنواع حقوله مضافًا إليه عدد من بايتات الحشو. تُستخدم بايتات الحشو لمحاذاة عناوين الذاكرة لبعض الحقول. ويمكننا تعلّم الحشو ومحاذاة عناوين الذاكرة في <a href="/article/fundamentals/memory-layout">مقالة لاحقة</a>.</p>
<p>حجم نوع بنية بلا حقول هو صفر.</p>
<p>يمكن ربط وسم بحقل بنية عند تعريف الحقل. وسوم الحقول اختيارية، والقيمة الافتراضية لكل وسم حقل هي نص فارغ. تسمح الصياغة بأي من صيغتي القيمة الحرفية النصية لوسوم الحقول. لكن عمليًا، ينبغي أن تُقدَّم وسوم حقول البنية كأزواج مفتاح-قيمة، وأن يُقدَّم كل وسم كقيمة حرفية نصية خام (...)، في حين تُقدَّم كل قيمة داخل وسم كقيمة حرفية نصية مُفسَّرة (<code>&quot;...&quot;</code>). مثلًا:</p>
<pre><code class="language-go">
<span class="hljs-keyword">struct</span> {
	Title  <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;title&quot; myfmt:&quot;s1&quot;\`</span>
	Author <span class="hljs-type">string</span> <span class="hljs-string">\`json:&quot;author,omitempty&quot; myfmt:&quot;s2&quot;\`</span>
	Pages  <span class="hljs-type">int</span>    <span class="hljs-string">\`json:&quot;pages,omitempty&quot; myfmt:&quot;n1&quot;\`</span>
	X, Y   <span class="hljs-type">bool</span>   <span class="hljs-string">\`myfmt:&quot;b1&quot;\`</span>
}
</code></pre>
<p>لاحظ أن وسَمي الحقلين <code>X</code> و<code>Y</code> في المثال أعلاه متطابقان (مع أن استخدام وسوم الحقول بهذه الطريقة ممارسة سيئة).</p>
<p>يمكننا استخدام طريقة <a href="/article/fundamentals/reflection#struct-field-tag">الانعكاس</a> لفحص معلومات وسم الحقل.</p>
<p>يتوقف الغرض من كل وسم حقل على التطبيق. في المثال أعلاه، يمكن أن تساعد وسوم الحقول الدوالَّ في الحزمة القياسية <code>encoding/json</code> على تحديد أسماء الحقول في نصوص JSON، أثناء عملية ترميز قيم البنى إلى نصوص JSON أو فك ترميز نصوص JSON إلى قيم بنى. ولن تُرمِّز دوال الحزمة القياسية <code>encoding/json</code> وتفكّ ترميز سوى حقول البنية المُصدَّرة، ولهذا تكون الأحرف الأولى من أسماء الحقول في المثال أعلاه كلها كبيرة.</p>
<p>ليس من الجيد استخدام وسوم الحقول كتعليقات.</p>
<p>وخلافًا للغة C، لا تدعم بنى Go أنواع الاتحاد (unions).</p>
<p>جميع أنواع البنى المعروضة أعلاه غير مُسمّاة. وعمليًا، أنواع البنى المُسمّاة أكثر شيوعًا.</p>
<p>لا يمكن استخدام سوى الحقول المُصدَّرة لأنواع البنى الظاهرة في حزمة ما في حزم أخرى، وذلك باستيراد الحزمة. ويمكننا اعتبار حقول البنية غير المُصدَّرة متغيرات أعضاء خاصة/محمية.</p>
<p>تؤثر وسوم الحقول وترتيب تعريفات الحقول في نوع البنية في هوية نوع البنية. لا يكون نوعا بنية غير مُسمّيين متطابقين إلا إذا كان لهما التسلسل نفسه من تعريفات الحقول. ولا يكون تعريفا حقلين متطابقين إلا إذا كانت أسماؤهما على التوالي وأنواعهما على التوالي ووسومهما على التوالي كلها متطابقة، وكان كلاهما <a href="/article/fundamentals/type-embedding">حقلًا مضمَّنًا</a> أو لم يكن أي منهما كذلك. يُرجى ملاحظة أن اسمَي حقلين غير مُصدَّرين ينتميان إلى حزمتين مختلفتين يُنظر إليهما دائمًا على أنهما اسمان مختلفان.</p>
<p>لا يمكن أن يكون لنوع البنية حقل من نوع البنية نفسه، لا مباشرةً ولا تعاوديًا.</p>
<h2 id="قيم-البنى-الحرفية-والتعامل-مع-قيم-البنى">قيم البنى الحرفية والتعامل مع قيم البنى</h2>
<p>في Go، تُسمّى الصيغة <code>T{...}</code>، حيث يجب أن يكون <code>T</code> حرفي نوع أو اسم نوع، قيمة حرفية مركّبة (composite literal)، وتُستخدم كقيم حرفية لبعض أصناف الأنواع، ومنها أنواع البنى وأنواع الحاويات التي ستُقدَّم لاحقًا.</p>
<p>لاحظ أن حرفي النوع <code>T{...}</code> قيمة ذات نوع، ونوعها هو <code>T</code>.</p>
<p>إذا كان لدينا نوع بنية <code>S</code> <a href="/article/fundamentals/type-system-overview#underlying-type">نوعه الكامن (underlying type)</a> هو <code>struct{x int; y bool}</code>، فيمكن تمثيل القيمة الصفرية لـ <code>S</code> بالصيغتين التاليتين من صيغ القيم الحرفية المركّبة للبنى:</p>
<ol>
<li><code>S{0, false}</code>. في هذه الصيغة، لا توجد أسماء حقول، لكن يجب تقديم جميع قيم الحقول وفق ترتيب تعريفات الحقول.</li>
<li><code>S{x: 0, y: false}</code> و<code>S{y: false, x: 0}</code> و<code>S{x: 0}</code> و<code>S{y: false}</code> و<code>S{}</code>. في هذه الصيغة، كل عنصر حقل اختياري، وترتيب عناصر الحقول غير مهم. وستُضبط قيم الحقول الغائبة على أنها القيم الصفرية لأنواعها على التوالي. لكن إذا وُجد عنصر حقل، فيجب تقديمه بصيغة <code>FieldName: FieldValue</code>. وترتيب عناصر الحقول في هذه الصيغة لا يهم. وصيغة <code>S{}</code> هي أكثر تمثيلات القيمة الصفرية استخدامًا للنوع <code>S</code>.</li>
</ol>
<p>إذا كان <code>S</code> نوع بنية مستوردًا من حزمة أخرى، فيُوصى باستخدام الصيغة الثانية للحفاظ على التوافق. تخيّل الحالة التي يضيف فيها القائم على صيانة الحزمة حقلًا جديدًا للنوع <code>S</code>، فسيجعل ذلك استخدام الصيغة الأولى غير صالح.</p>
<p>بالتأكيد، يمكننا أيضًا استخدام القيم الحرفية المركّبة للبنى لتمثيل قيمة بنية غير صفرية.</p>
<p>لقيمة <code>v</code> من النوع <code>S</code>، يمكننا استخدام <code>v.x</code> و<code>v.y</code>، ويُسمّيان مُحدِّدين (أو تعبيرَي مُحدِّد)، لتمثيل قيم حقول <code>v</code>. وتُسمّى <code>v</code> مستقبِل المُحدِّدات.</p>
<p>فيما بعد، نسمّي النقطة <code>.</code> في المُحدِّد معامل اختيار الخاصية.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
)

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	title, author <span class="hljs-type">string</span>
	pages         <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	book := Book{<span class="hljs-string">&quot;Go 101&quot;</span>, <span class="hljs-string">&quot;Tapir&quot;</span>, <span class="hljs-number">256</span>}
	fmt.Println(book) <span class="hljs-comment">// {Go 101 Tapir 256}</span>

	<span class="hljs-comment">// إنشاء قيمة كتاب بصيغة أخرى.</span>
	<span class="hljs-comment">// جميع الحقول الثلاثة مُحدَّدة.</span>
	book = Book{author: <span class="hljs-string">&quot;Tapir&quot;</span>, pages: <span class="hljs-number">256</span>, title: <span class="hljs-string">&quot;Go 101&quot;</span>}

	<span class="hljs-comment">// لم يُحدَّد أي من الحقول. الحقلان title</span>
	<span class="hljs-comment">// و author كلاهما &quot;&quot;، والحقل pages هو 0.</span>
	book = Book{}

	<span class="hljs-comment">// تحديد الحقل author فقط. الحقل title</span>
	<span class="hljs-comment">// هو &quot;&quot; والحقل pages هو 0.</span>
	book = Book{author: <span class="hljs-string">&quot;Tapir&quot;</span>}

	<span class="hljs-comment">// تهيئة قيمة بنية باستخدام المُحدِّدات.</span>
	<span class="hljs-keyword">var</span> book2 Book <span class="hljs-comment">// &lt;=&gt; book2 := Book{}</span>
	book2.author = <span class="hljs-string">&quot;Tapir Liu&quot;</span>
	book2.pages = <span class="hljs-number">300</span>
	fmt.Println(book2.pages) <span class="hljs-comment">// 300</span>
}
</code></pre>
<p>تكون الفاصلة الأخيرة <code>,</code> في القيمة الحرفية المركّبة اختيارية إذا كان العنصر الأخير في القيمة الحرفية وعلامة الإغلاق <code>}</code> على السطر نفسه. وإلا فإن الفاصلة الأخيرة <code>,</code> مطلوبة. لمزيد من التفاصيل، يُرجى قراءة <a href="/article/fundamentals/line-break-rules">قواعد فواصل الأسطر في Go</a>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = Book {
	author: <span class="hljs-string">&quot;Tapir&quot;</span>,
	pages: <span class="hljs-number">256</span>,
	title: <span class="hljs-string">&quot;Go 101&quot;</span>, <span class="hljs-comment">// هنا، يجب وجود الفاصلة &quot;,&quot;</span>
}

<span class="hljs-comment">// الفاصلة &quot;,&quot; الأخيرة في السطر التالي اختيارية.</span>
<span class="hljs-keyword">var</span> _ = Book{author: <span class="hljs-string">&quot;Tapir&quot;</span>, pages: <span class="hljs-number">256</span>, title: <span class="hljs-string">&quot;Go 101&quot;</span>,}
</code></pre>
<h2 id="حول-إسنادات-قيم-البنى">حول إسنادات قيم البنى</h2>
<p>عند إسناد قيمة بنية إلى قيمة بنية أخرى، يكون الأثر كأثر إسناد كل حقل على حدة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	book1 := Book{pages: <span class="hljs-number">300</span>}
	book2 := Book{<span class="hljs-string">&quot;Go 101&quot;</span>, <span class="hljs-string">&quot;Tapir&quot;</span>, <span class="hljs-number">256</span>}

	book2 = book1
	<span class="hljs-comment">// السطر أعلاه مكافئ</span>
	<span class="hljs-comment">// للأسطر التالية.</span>
	book2.title = book1.title
	book2.author = book1.author
	book2.pages = book1.pages
}
</code></pre>
<p>لا يمكن إسناد قيمتَي بنيتين إحداهما إلى الأخرى إلا إذا كان نوعاهما متطابقين، أو كان لنوعَي قيمتَي البنية نوع كامن متطابق (مع مراعاة وسوم الحقول) وكان أحد النوعين على الأقل <a href="/article/fundamentals/type-system-overview#named-type">نوعًا غير مُسمّى</a>.</p>
<h2 id="قابلية-حقول-البنية-للعنونة">قابلية حقول البنية للعنونة</h2>
<p>حقول البنية القابلة للعنونة قابلة للعنونة أيضًا. وحقول البنية غير القابلة للعنونة غير قابلة للعنونة أيضًا. ولا يمكن تعديل حقول البنى غير القابلة للعنونة. وجميع القيم الحرفية المركّبة، بما فيها القيم الحرفية المركّبة للبنى، غير قابلة للعنونة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
		Pages <span class="hljs-type">int</span>
	}
	<span class="hljs-keyword">var</span> book = Book{} <span class="hljs-comment">// book قابلة للعنونة</span>
	p := &amp;book.Pages
	*p = <span class="hljs-number">123</span>
	fmt.Println(book) <span class="hljs-comment">// {123}</span>

	<span class="hljs-comment">// السطران التاليان يفشلان في التصريف، لأن</span>
	<span class="hljs-comment">// Book{} غير قابلة للعنونة، وكذلك Book{}.Pages.</span>
	<span class="hljs-comment">/*
	Book{}.Pages = 123
	p = &amp;(Book{}.Pages) // &lt;=&gt; p = &amp;Book{}.Pages
	*/</span>
}
</code></pre>
<p>لاحظ أن أسبقية معامل اختيار الخاصية <code>.</code> في المُحدِّد أعلى من أسبقية معامل أخذ العنوان <code>&amp;</code>.</p>
<h2 id="القيم-الحرفية-المركبة-غير-قابلة-للعنونة-لكن-يمكن-أخذ-عناوينها">القيم الحرفية المركّبة غير قابلة للعنونة لكن يمكن أخذ عناوينها</h2>
<p>عمومًا، لا يمكن أخذ العناوين إلا للقيم القابلة للعنونة. لكن توجد في Go صيغة سكر نحوي (syntactic sugar) تسمح لنا بأخذ عناوين القيم الحرفية المركّبة. والسكر النحوي استثناء في الصياغة لجعل البرمجة أكثر سهولة.</p>
<p>مثلًا،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
		Pages <span class="hljs-type">int</span>
	}
	<span class="hljs-comment">// Book{100} غير قابلة للعنونة لكن</span>
	<span class="hljs-comment">// يمكن أخذ عنوانها.</span>
	p := &amp;Book{<span class="hljs-number">100</span>} <span class="hljs-comment">// &lt;=&gt; tmp := Book{100}; p := &amp;tmp</span>
	p.Pages = <span class="hljs-number">200</span>
}
</code></pre>
<h2 id="في-محددات-الحقول-يمكن-أن-يكون-إلغاء-إشارة-المستقبلات-ضمنيا">في مُحدِّدات الحقول، يمكن أن يكون إلغاء إشارة المستقبِلات ضمنيًا</h2>
<p>في المثال التالي، للتبسيط، يمكن كتابة <code>(*bookN).pages</code> بالصيغة <code>bookN.pages</code>. وبعبارة أخرى، تُلغى إشارة <code>bookN</code> في المُحدِّدات المبسَّطة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
		pages <span class="hljs-type">int</span>
	}
	book1 := &amp;Book{<span class="hljs-number">100</span>} <span class="hljs-comment">// book1 مؤشر بنية</span>
	book2 := <span class="hljs-built_in">new</span>(Book)  <span class="hljs-comment">// book2 مؤشر بنية آخر</span>
	<span class="hljs-comment">// استخدام مؤشرات البنى كبنى.</span>
	book2.pages = book1.pages
	<span class="hljs-comment">// هذا السطر الأخير مكافئ للسطر أعلاه.</span>
	<span class="hljs-comment">// بعبارة أخرى، إذا كان المستقبِل مؤشرًا،</span>
	<span class="hljs-comment">// فستُلغى الإشارة إليه ضمنيًا.</span>
	(*book2).pages = (*book1).pages
}
</code></pre>
<h2 id="حول-مقارنات-قيم-البنى">حول مقارنات قيم البنى</h2>
<p>لا يكون نوع البنية قابلًا للمقارنة إلا إذا لم يكن أي من أنواع حقوله (بما فيها الحقول التي أسماؤها المعرّف الفارغ <code>_</code>) <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">غيرَ قابل للمقارنة</a>.</p>
<p>لا تكون قيمتا بنيتين قابلتين للمقارنة إلا إذا أمكن إسناد إحداهما إلى الأخرى وكان نوعاهما قابلين للمقارنة. بعبارة أخرى، لا يمكن مقارنة قيمتَي بنيتين إحداهما بالأخرى إلا إذا كان نوعا قيمتَي البنية (القابلان للمقارنة) متطابقين، أو كان نوعاهما الكامنان متطابقين (مع مراعاة وسوم الحقول) وكان أحد النوعين على الأقل غير مُسمّى.</p>
<p>عند مقارنة قيمتَي بنيتين من النوع نفسه، تُقارن كل زوج من حقولهما المتناظرة (بالترتيب الظاهر في الشيفرة المصدرية). ولا تكون قيمتا البنية متساويتين إلا إذا كانت جميع حقولهما المتناظرة متساوية. وتتوقف المقارنة قبل الأوان عندما يُوجد زوج حقول غير متساوٍ أو <a href="/article/fundamentals/interface#comparison">يحدث panic</a>. وفي المقارنات، تُهمَل الحقول التي أسماؤها المعرّف الفارغ <code>_</code>.</p>
<h2 id="حول-تحويلات-قيم-البنى">حول تحويلات قيم البنى</h2>
<p>يمكن تحويل قيم نوعَي البنية <code>S1</code> و<code>S2</code> إلى نوعَي بعضهما بعضًا إذا كان لـ <code>S1</code> و<code>S2</code> النوع الكامن نفسه (بإهمال وسوم الحقول). وبوجه خاص، إذا كان <code>S1</code> أو <code>S2</code> <a href="/article/fundamentals/type-system-overview#named-type">نوعًا غير مُسمّى</a> وكان نوعاهما الكامنان متطابقين (مع مراعاة وسوم الحقول)، فيمكن أن تكون التحويلات بين قيمهما ضمنية.</p>
<p>إذا كان لدينا أنواع البنى <code>S0</code> و<code>S1</code> و<code>S2</code> و<code>S3</code> و<code>S4</code> في قصاصة الشيفرة التالية،</p>
<ul>
<li>لا يمكن تحويل قيم النوع <code>S0</code> إلى الأنواع الأربعة الأخرى، والعكس صحيح، لأن أسماء الحقول المتناظرة مختلفة.</li>
<li>يمكن تحويل قيمتين من نوعين مختلفين من بين <code>S1</code> و<code>S2</code> و<code>S3</code> و<code>S4</code> إلى نوعَي بعضهما بعضًا.</li>
</ul>
<p>وبوجه خاص،</p>
<ul>
<li>يمكن تحويل قيم النوع الذي يدل عليه <code>S2</code> ضمنيًا إلى النوع <code>S3</code>، والعكس صحيح.</li>
<li>يمكن تحويل قيم النوع الذي يدل عليه <code>S2</code> ضمنيًا إلى النوع <code>S4</code>، والعكس صحيح.</li>
</ul>
<p>لكن،</p>
<ul>
<li>يجب تحويل قيم النوع الذي يدل عليه <code>S2</code> صراحةً إلى النوع <code>S1</code>، والعكس صحيح.</li>
<li>يجب تحويل قيم النوع <code>S3</code> صراحةً إلى النوع <code>S4</code>، والعكس صحيح.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> S0 <span class="hljs-keyword">struct</span> {
	y <span class="hljs-type">int</span> <span class="hljs-string">&quot;foo&quot;</span>
	x <span class="hljs-type">bool</span>
}

<span class="hljs-comment">// S1 اسم مستعار لنوع غير مُسمّى.</span>
<span class="hljs-keyword">type</span> S1 = <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span> <span class="hljs-string">&quot;foo&quot;</span>
	y <span class="hljs-type">bool</span>
}

<span class="hljs-comment">// S2 أيضًا اسم مستعار لنوع غير مُسمّى.</span>
<span class="hljs-keyword">type</span> S2 = <span class="hljs-keyword">struct</span> {
	x <span class="hljs-type">int</span> <span class="hljs-string">&quot;bar&quot;</span>
	y <span class="hljs-type">bool</span>
}

<span class="hljs-comment">// إذا أُهملت وسوم الحقول، فإن النوعين</span>
<span class="hljs-comment">// الكامنين لـ S3(S4) و S1 متطابقان. وإذا</span>
<span class="hljs-comment">// أُخذت وسوم الحقول في الحسبان، فإن النوعين</span>
<span class="hljs-comment">// الكامنين لـ S3(S4) و S1 مختلفان.</span>
<span class="hljs-keyword">type</span> S3 S2 <span class="hljs-comment">// S3 نوع معرَّف (فلذلك مُسمّى)</span>
<span class="hljs-keyword">type</span> S4 S3 <span class="hljs-comment">// S4 نوع معرَّف (فلذلك مُسمّى)</span>

<span class="hljs-keyword">var</span> v0, v1, v2, v3, v4 = S0{}, S1{}, S2{}, S3{}, S4{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> {
	v1 = S1(v2); v2 = S2(v1)
	v1 = S1(v3); v3 = S3(v1)
	v1 = S1(v4); v4 = S4(v1)
	v2 = v3; v3 = v2 <span class="hljs-comment">// يمكن أن تكون التحويلات ضمنية</span>
	v2 = v4; v4 = v2 <span class="hljs-comment">// يمكن أن تكون التحويلات ضمنية</span>
	v3 = S3(v4); v4 = S4(v3)
}
</code></pre>
<p>في الواقع، لا يمكن إسناد قيمتَي بنيتين (أو مقارنتهما) إحداهما إلى الأخرى إلا إذا أمكن تحويل إحداهما ضمنيًا إلى نوع الأخرى.</p>
<h2 id="يمكن-استخدام-أنواع-البنى-المجهولة-في-تعريفات-الحقول">يمكن استخدام أنواع البنى المجهولة في تعريفات الحقول</h2>
<p>يُسمح باستخدام أنواع البنى المجهولة أنواعًا لحقول نوع بنية آخر. ويُسمح أيضًا باستخدام حرفيات أنواع البنى المجهولة في القيم الحرفية المركّبة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> aBook = <span class="hljs-keyword">struct</span> {
	<span class="hljs-comment">// نوع الحقل author هو</span>
	<span class="hljs-comment">// نوع بنية مجهول.</span>
	author <span class="hljs-keyword">struct</span> {
		firstName, lastName <span class="hljs-type">string</span>
		gender              <span class="hljs-type">bool</span>
	}
	title <span class="hljs-type">string</span>
	pages <span class="hljs-type">int</span>
}{
	author: <span class="hljs-keyword">struct</span> { <span class="hljs-comment">// نوع بنية مجهول</span>
		firstName, lastName <span class="hljs-type">string</span>
		gender              <span class="hljs-type">bool</span>
	}{
		firstName: <span class="hljs-string">&quot;Mark&quot;</span>,
		lastName: <span class="hljs-string">&quot;Twain&quot;</span>,
	},
	title: <span class="hljs-string">&quot;The Million Pound Note&quot;</span>,
	pages: <span class="hljs-number">96</span>,
}
</code></pre>
<p>عمومًا، ولتحسين قابلية القراءة، لا يُوصى باستخدام حرفيات أنواع البنى المجهولة في القيم الحرفية المركّبة.</p>
<h2 id="المزيد-حول-أنواع-البنى">المزيد حول أنواع البنى</h2>
<p>هناك بعض المواضيع المتقدمة المرتبطة بأنواع البنى. ستُشرح لاحقًا في <a href="/article/fundamentals/type-embedding">تضمين الأنواع</a> و<a href="/article/fundamentals/memory-layout#size-and-padding">تخطيطات الذاكرة</a>.</p>
`,t={slug:s,group:n,title:a,headings:p,html:o};export{t as default,n as group,p as headings,o as html,s as slug,a as title};
