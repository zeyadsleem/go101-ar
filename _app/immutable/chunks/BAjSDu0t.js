const s="method",n="fundamentals",a="الطرق في Go",p=[{depth:2,id:"تعريفات-الطرق",text:"تعريفات الطرق"},{depth:2,id:"كل-طريقة-تقابلها-دالة-ضمنية",text:"كل طريقة تقابلها دالة ضمنية"},{depth:2,id:"الطرق-الضمنية-ذات-المستقبلات-المؤشرية",text:"الطرق الضمنية ذات المستقبِلات المؤشرية"},{depth:2,id:"مواصفات-الطرق-ومجموعات-الطرق",text:"مواصفات الطرق ومجموعات الطرق"},{depth:2,id:"قيم-الطرق-واستدعاءات-الطرق",text:"قيم الطرق واستدعاءات الطرق"},{depth:2,id:"تمرر-معطيات-المستقبل-بالنسخ",text:"تُمرَّر معطيات المستقبِل بالنسخ"},{depth:2,id:"تطبيع-قيم-الطرق",text:"تطبيع قيم الطرق"},{depth:2,id:"تقييم-قيم-الطرق",text:"تقييم قيم الطرق"},{depth:2,id:"النوع-المعرف-لا-يكتسب-الطرق-المعرفة-صراحة-للنوع-المصدر-المستخدم-في-تعريفه",text:"النوع المعرَّف لا يكتسب الطرق المعرَّفة صراحةً للنوع المصدر المستخدم في تعريفه"},{depth:2,id:"هل-ينبغي-تعريف-الطريقة-بمستقبل-مؤشري-أم-بمستقبل-قيمي",text:"هل ينبغي تعريف الطريقة بمستقبِل مؤشري أم بمستقبِل قيمي؟"}],e=`<p>تدعم Go بعض خصائص البرمجة كائنية التوجه (object-orient programming). والطرق (methods) إحدى هذه الخصائص. وستقدّم هذه المقالة المفاهيم المتعلقة بالطرق في Go.</p>
<h2 id="تعريفات-الطرق">تعريفات الطرق</h2>
<p>في Go، يمكننا أن نعرّف (صراحةً) طريقة للنوع <code>T</code> والنوع <code>*T</code>، حيث يجب أن يستوفي <code>T</code> أربعة شروط:</p>
<ol>
<li>يجب أن يكون <code>T</code> <a href="/article/fundamentals/type-system-overview#type-definition">نوعًا معرَّفًا</a>؛</li>
<li>يجب أن يكون <code>T</code> معرَّفًا في الحزمة نفسها التي فيها تعريف الطريقة؛</li>
<li>يجب ألّا يكون <code>T</code> نوع مؤشر؛</li>
<li>يجب ألّا يكون <code>T</code> نوع واجهة. وستُشرح أنواع الواجهات في <a href="/article/fundamentals/interface">المقالة التالية</a>.</li>
</ol>
<p>يُسمى النوعان <code>T</code> و <code>*T</code> نوع المستقبِل (receiver type) للطرق المعرَّفة لكلٍّ منهما على الترتيب. ويُسمى النوع <code>T</code> النوع الأساسي للمستقبِل (receiver base type) لجميع الطرق المعرَّفة لكلٍّ من النوعين <code>T</code> و <code>*T</code>.</p>
<p>لاحظ أنه يمكننا أيضًا تعريف طرق لـ<a href="/article/fundamentals/type-system-overview#type-alias">الأسماء المستعارة للنوع</a> للنوعين <code>T</code> و <code>*T</code> المذكورين أعلاه. والأثر هو نفس أثر تعريف الطرق للنوعين <code>T</code> و <code>*T</code> أنفسهما.</p>
<p>إذا عُرّفت طريقة لنوع ما، يمكننا القول إن النوع يمتلك هذه الطريقة.</p>
<p>من الشروط المذكورة أعلاه نستنتج أنه لا يمكننا أبدًا تعريف طرق (صراحةً) لـ:</p>
<ul>
<li>الأنواع المعرَّفة مسبقًا (predeclared types)، مثل <code>int</code> و <code>string</code>، لأننا لا نستطيع تعريف طرق في الحزمة القياسية <code>builtin</code>.</li>
<li>أنواع الواجهات. لكن نوع الواجهة يمكنه امتلاك طرق. يُرجى قراءة <a href="/article/fundamentals/interface">المقالة التالية</a> للتفاصيل.</li>
<li><a href="/article/fundamentals/type-system-overview#named-type">الأنواع بلا اسم</a>، باستثناء أنواع المؤشرات ذات الصيغة <code>*T</code> الموضّحة أعلاه.</li>
</ul>
<p>يشبه تعريف الطريقة تعريف الدالة، لكنه يحتوي على جزء إضافي لتعريف الوسائط. ويمكن أن يحتوي الجزء الإضافي على وسيط واحد فقط من نوع مستقبِل الطريقة. ويُسمى هذا الوسيط الوحيد وسيط المستقبِل (receiver parameter) في تعريف الطريقة. ويجب إحاطة وسيط المستقبِل بـ <code>()</code> وتعريفه بين الكلمة المفتاحية <code>func</code> واسم الطريقة.</p>
<p>فيما يلي بعض أمثلة تعريف الطرق:</p>
<pre><code class="language-go">
<span class="hljs-comment">// Age و int نوعان مختلفان. لا يمكننا</span>
<span class="hljs-comment">// تعريف طرق لـ int و *int،</span>
<span class="hljs-comment">// لكن يمكننا ذلك لـ Age و *Age.</span>
<span class="hljs-keyword">type</span> Age <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(age Age)</span></span> LargerThan(a Age) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> age &gt; a
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(age *Age)</span></span> Increase() {
	*age++
}

<span class="hljs-comment">// مستقبِل نوع دالة معرَّف مخصص.</span>
<span class="hljs-keyword">type</span> FilterFunc <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(in <span class="hljs-type">int</span>)</span></span> <span class="hljs-type">bool</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(ff FilterFunc)</span></span> Filter(in <span class="hljs-type">int</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> ff(in)
}

<span class="hljs-comment">// مستقبِل نوع خريطة معرَّف مخصص.</span>
<span class="hljs-keyword">type</span> StringSet <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(ss StringSet)</span></span> Has(key <span class="hljs-type">string</span>) <span class="hljs-type">bool</span> {
	_, present := ss[key]
	<span class="hljs-keyword">return</span> present
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(ss StringSet)</span></span> Add(key <span class="hljs-type">string</span>) {
	ss[key] = <span class="hljs-keyword">struct</span>{}{}
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(ss StringSet)</span></span> Remove(key <span class="hljs-type">string</span>) {
	<span class="hljs-built_in">delete</span>(ss, key)
}

<span class="hljs-comment">// مستقبِل نوع بنية معرَّف مخصص.</span>
<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> Pages() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> b.pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> SetPages(pages <span class="hljs-type">int</span>) {
	b.pages = pages
}
</code></pre>
<p>من الأمثلة أعلاه نعرف أن الأنواع الأساسية للمستقبِل لا يمكن أن تكون أنواع بنى فحسب، بل يمكن أن تكون أيضًا أنواعًا من أصناف أخرى، مثل الأنواع الأساسية والأنواع الحاوية (container types)، ما دامت الأنواع الأساسية للمستقبِل تستوفي الشروط الأربعة المذكورة أعلاه.</p>
<p>في بعض لغات البرمجة الأخرى، تكون أسماء وسائط المستقبِل دائمًا <code>this</code> الضمني، وهو معرّف غير موصى به لأسماء وسائط المستقبِل في Go.</p>
<p>يُسمى مستقبِل النوع <code>*T</code> مستقبِل المؤشر (pointer receiver)، وتُسمى المستقبِلات غير المؤشرية مستقبِلات القيمة (value receivers). شخصيًا، لا أوصي بالنظر إلى مصطلح المؤشر على أنه نقيض لمصطلح القيمة، لأن قيم المؤشرات مجرد قيم خاصة. لكنني لا أعارض استخدام مصطلحي مستقبِل المؤشر ومستقبِل القيمة هنا. وسيُشرح السبب أدناه.</p>
<p>يمكن أن تكون أسماء الطرق المعرّف الفارغ <code>_</code>. ويمكن أن يمتلك نوع ما عدة طرق باسم المعرّف الفارغ. لكن هذه الطرق لا يمكن استدعاؤها أبدًا. ولا يمكن استدعاء إلا الطرق المصدَّرة من حزم أخرى. وسيُقدَّم استدعاء الطرق في قسم لاحق.</p>
<h2 id="كل-طريقة-تقابلها-دالة-ضمنية">كل طريقة تقابلها دالة ضمنية</h2>
<p>لكل تعريف طريقة، سيُعرّف المصرِّف دالة ضمنية مقابلة لها. فبالنسبة للطريقتين الأخيرتين المعرَّفتين للنوع <code>Book</code> والنوع <code>*Book</code> في المثال الأخير في القسم السابق، يصرّح المصرِّف ضمنيًا بالدالتين التاليتين:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Book</span>.<span class="hljs-title">Pages</span><span class="hljs-params">(b Book)</span></span> <span class="hljs-type">int</span> {
	<span class="hljs-comment">// الجسم مطابق لطريقة Pages.</span>
	<span class="hljs-keyword">return</span> b.pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Book)</span></span>.SetPages(b *Book, pages <span class="hljs-type">int</span>) {
	<span class="hljs-comment">// الجسم مطابق لطريقة SetPages.</span>
	b.pages = pages
}
</code></pre>
<p>في كلٍّ من تعريفي الدالتين الضمنيتين، يُزال وسيط المستقبِل من تعريف الطريقة المقابل له ويُدرج في قائمة الوسائط العادية كأول وسيط. وأجسام الدالتين المعرَّفتين ضمنيًا مطابقة لأجسام الطريقتين الصريحتين المقابلتين لهما.</p>
<p>اسم الدالة الضمنية، <code>Book.Pages</code> و <code>(*Book).SetPages</code>، كلاهما على الصيغة <code>TypeDenotation.MethodName</code>. وبما أن المعرّفات في Go لا يمكن أن تحتوي على المحرف الخاص النقطة، فإن اسمي الدالتين الضمنيتين ليسا معرّفين قانونيين، لذا لا يمكن تعريف الدالتين صراحةً. ولا يمكن للمصرِّفات تعريفهما ضمنيًا فحسب، لكن يمكن استدعاؤهما في شيفرة المستخدم:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> Pages() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> b.pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> SetPages(pages <span class="hljs-type">int</span>) {
	b.pages = pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> book Book
	<span class="hljs-comment">// استدعِ الدالتين المعرَّفتين ضمنيًا.</span>
	(*Book).SetPages(&amp;book, <span class="hljs-number">123</span>)
	fmt.Println(Book.Pages(book)) <span class="hljs-comment">// 123</span>
}
</code></pre>
<p>في الواقع، لا تقتصر المصرِّفات على تعريف الدالتين الضمنيتين، بل تعيد أيضًا كتابة الطريقتين المعرَّفتين صراحةً لتستدعي الطريقتان الدالتين الضمنيتين في جسمي الطريقتين (على الأقل، يمكننا اعتبار أن هذا ما يحدث)، تمامًا كما تُظهر الشيفرة التالية:</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> Pages() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> Book.Pages(b)
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> SetPages(pages <span class="hljs-type">int</span>) {
	(*Book).SetPages(b, pages)
}
</code></pre>
<h2 id="الطرق-الضمنية-ذات-المستقبلات-المؤشرية">الطرق الضمنية ذات المستقبِلات المؤشرية</h2>
<p>لكل طريقة معرَّفة لنوع مستقبِل قيمي <code>T</code>، سيصرّح المصرِّف ضمنيًا بطريقة مقابلة بالاسم نفسه للنوع <code>*T</code>. ففي المثال أعلاه، عُرّفت الطريقة <code>Pages</code> للنوع <code>Book</code>، لذا تُعرَّف ضمنيًا طريقة بالاسم نفسه <code>Pages</code> للنوع <code>*Book</code>:</p>
<pre><code class="language-go">
<span class="hljs-comment">// ملاحظة: هذه ليست صيغة Go قانونية.</span>
<span class="hljs-comment">// وهي معروضة هنا لغرض الشرح فقط.</span>
<span class="hljs-comment">// وهي تشير إلى أن التعبير (&amp;aBook).Pages</span>
<span class="hljs-comment">// يُقيَّم على أنه aBook.Pages (انظر الأقسام أدناه).</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> Pages = (*b).Pages
</code></pre>
<p>ولهذا لا أرفض استخدام مصطلح مستقبِل القيمة (كنقيض لمصطلح مستقبِل المؤشر). ففي نهاية المطاف، عندما نعرّف طريقة صراحةً لنوع غير مؤشري، فإننا في الحقيقة نعرّف طريقتين: الطريقة الصريحة للنوع غير المؤشري والطريقة الضمنية لنوع المؤشر المقابل.</p>
<p>كما ذُكر في القسم السابق، لكل طريقة معرَّفة، ستعرّف المصرِّفات أيضًا دالة ضمنية مقابلة لها. لذا بالنسبة للطريقة المعرَّفة ضمنيًا، تُعرّف المصرِّفات الدالة الضمنية التالية.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(*Book)</span></span>.Pages(b *Book) <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> Book.Pages(*b)
}
</code></pre>
<p>بعبارة أخرى، لكل طريقة معرَّفة صراحةً بمستقبِل قيمي، تُعرَّف في الوقت نفسه أيضًا دالتان ضمنيتان وطريقة ضمنية واحدة.</p>
<h2 id="مواصفات-الطرق-ومجموعات-الطرق">مواصفات الطرق ومجموعات الطرق</h2>
<p>يمكن النظر إلى مواصفة الطريقة (method specification) على أنها <a href="/article/fundamentals/function#prototype">نموذج دالة أولي</a> بدون الكلمة المفتاحية <code>func</code>. ويمكننا اعتبار أن كل تعريف طريقة يتكوّن من الكلمة المفتاحية <code>func</code> وتعريف وسيط المستقبِل ومواصفة الطريقة وجسم الطريقة (الدالة).</p>
<p>على سبيل المثال، مواصفتا الطريقتين <code>Pages</code> و <code>SetPages</code> المعروضتين أعلاه هما</p>
<pre><code class="language-go">
Pages() <span class="hljs-type">int</span>
SetPages(pages <span class="hljs-type">int</span>)
</code></pre>
<p>لكل نوع مجموعة طرق (method set). وتتكوّن مجموعة طرق نوع غير واجهة من جميع مواصفات الطرق المعرَّفة للنوع، صراحةً أو ضمنيًا، باستثناء تلك التي أسماؤها المعرّف الفارغ <code>_</code>. وستُشرح أنواع الواجهات في <a href="/article/fundamentals/interface">المقالة التالية</a>.</p>
<p>على سبيل المثال، مجموعة طرق النوع <code>Book</code> المعروض في الأقسام السابقة هي</p>
<pre><code class="language-go">
Pages() <span class="hljs-type">int</span>
</code></pre>
<p>ومجموعة طرق النوع <code>*Book</code> هي</p>
<pre><code class="language-go">
Pages() <span class="hljs-type">int</span>
SetPages(pages <span class="hljs-type">int</span>)
</code></pre>
<p>ترتيب مواصفات الطرق داخل مجموعة الطرق لا يهم بالنسبة لمجموعة الطرق.</p>
<p>بالنسبة لمجموعة طرق ما، إذا كانت كل مواصفة طريقة فيها موجودة أيضًا في مجموعة طرق أخرى، نقول إن مجموعة الطرق الأولى مجموعة جزئية (subset) من الثانية، وإن الثانية مجموعة شاملة (superset) للأولى. وإذا كانت مجموعتا طرق مجموعة جزئية (أو شاملة) إحداهما للأخرى، نقول إن مجموعتي الطرق متطابقتان.</p>
<p>بالنظر إلى نوع <code>T</code>، بافتراض أنه ليس نوع مؤشر ولا نوع واجهة، فللسبب المذكور في <a href="#implicit-pointer-methods">القسم السابق</a>، تكون مجموعة طرق النوع <code>T</code> دائمًا مجموعة جزئية من مجموعة طرق النوع <code>*T</code>. على سبيل المثال، مجموعة طرق النوع <code>Book</code> المعروض أعلاه مجموعة جزئية من مجموعة طرق النوع <code>*Book</code>.</p>
<p>يُرجى الملاحظة أن أسماء الطرق غير المصدَّرة، التي تبدأ بحروف صغيرة، من حزم مختلفة ستُعتبر دائمًا اسمي طريقة مختلفين، حتى لو كان الاسمان متطابقين حرفيًا.</p>
<p>تؤدي مجموعات الطرق دورًا مهمًا في خاصية تعدد الأشكال (polymorphism) في Go. ولمعرفة المزيد عن تعدد الأشكال، يُرجى قراءة <a href="/article/fundamentals/interface">المقالة التالية</a> (الواجهات في Go) للتفاصيل.</p>
<p>مجموعات طرق الأنواع التالية فارغة دائمًا:</p>
<ul>
<li>الأنواع الأساسية المدمجة.</li>
<li>أنواع المؤشرات المعرَّفة.</li>
<li>أنواع المؤشرات التي تكون أنواعها الأساسية أنواع واجهات أو أنواع مؤشرات.</li>
<li>أنواع المصفوفات والشرائح والخرائط والدوال والقنوات بلا اسم.</li>
</ul>
<h2 id="قيم-الطرق-واستدعاءات-الطرق">قيم الطرق واستدعاءات الطرق</h2>
<p>الطرق في الحقيقة دوال خاصة. وغالبًا ما تُسمى الطرق دوال الأعضاء (member functions). وعندما يمتلك نوع ما طريقة، ستمتلك كل قيمة من قيم النوع عضوًا غير قابل للتغيير من نوع دالة. واسم العضو مطابق لاسم الطريقة، ونوع العضو مطابق للدالة المعرَّفة بصيغة تعريف الطريقة لكن بدون جزء المستقبِل.</p>
<p>واستدعاء الطريقة ليس إلا استدعاءً لدالة عضو كهذه. وبالنسبة لقيمة <code>v</code>، يمكن تمثيل طريقتها <code>m</code> بصيغة المحدِّد (selector) <code>v.m</code>، وهي قيمة دالة.</p>
<p>مثال يتضمن بعض استدعاءات الطرق:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> Pages() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> b.pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> SetPages(pages <span class="hljs-type">int</span>) {
	b.pages = pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> book Book

	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, book.Pages)       <span class="hljs-comment">// func() int</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, (&amp;book).SetPages) <span class="hljs-comment">// func(int)</span>
	<span class="hljs-comment">// لـ &amp;book طريقة ضمنية.</span>
	fmt.Printf(<span class="hljs-string">&quot;%T \\n&quot;</span>, (&amp;book).Pages) <span class="hljs-comment">// func() int</span>

	<span class="hljs-comment">// استدعِ الطرق الثلاث.</span>
	(&amp;book).SetPages(<span class="hljs-number">123</span>)
	book.SetPages(<span class="hljs-number">123</span>) <span class="hljs-comment">// مكافئ للسطر السابق</span>
	fmt.Println(book.Pages())    <span class="hljs-comment">// 123</span>
	fmt.Println((&amp;book).Pages()) <span class="hljs-comment">// 123</span>
}
</code></pre>
<p>(على خلاف لغة C، لا يوجد المعامل <code>-&gt;</code> في Go لاستدعاء الطرق ذات المستقبِلات المؤشرية، لذا فإن <code>(&amp;book)-&gt;SetPages(123)</code> غير قانوني في Go.)</p>
<p>مهلًا! لماذا يُصرَّف السطر <code>book.SetPages(123)</code> في المثال أعلاه بنجاح؟ ففي نهاية المطاف، الطريقة <code>SetPages</code> غير معرَّفة للنوع <code>Book</code>. من ناحية، يمكن النظر إلى هذا على أنه سكر نحوي (syntactic sugar) لتسهيل البرمجة. وهذا السكر يعمل فقط مع مستقبِلات القيمة القابلة للعنونة. وسيأخذ المصرِّف ضمنيًا عنوان القيمة القابلة للعنونة <code>book</code> عند تمريرها كمعطى مستقبِل في استدعاء الطريقة <code>SetPages</code>. ومن ناحية أخرى، ينبغي أن نعتبر أيضًا أن <code>aBookExpression.SetPages</code> محدِّد قانوني دائمًا (من وجهة نظر الصيغة النحوية)، حتى لو قُيِّم التعبير <code>aBookExpression</code> كقيمة <code>Book</code> غير قابلة للعنونة، وفي هذه الحالة يكون المحدِّد <code>aBookExpression.SetPages</code> غير صالح (لكنه قانوني).</p>
<p>كما ذُكر أعلاه للتو، عندما تُعرَّف طريقة لنوع ما، ستمتلك كل قيمة من قيم النوع دالة عضو. والقيم الصفرية ليست استثناءً، سواء مُثِّلت القيم الصفرية للأنواع بـ <code>nil</code> أم لا.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> StringSet <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(ss StringSet)</span></span> Has(key <span class="hljs-type">string</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-comment">// لا يحدث panic هنا أبدًا، حتى لو كانت ss تساوي nil.</span>
	_, present := ss[key]
	<span class="hljs-keyword">return</span> present
}

<span class="hljs-keyword">type</span> Age <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(age *Age)</span></span> IsNil() <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> age == <span class="hljs-literal">nil</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(age *Age)</span></span> Increase() {
	*age++ <span class="hljs-comment">// إذا كان age مؤشرًا nil، فإن</span>
	       <span class="hljs-comment">// إلغاء الإشارة إليه سيسبب panic.</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_ = (StringSet(<span class="hljs-literal">nil</span>)).Has   <span class="hljs-comment">// لن يحدث panic</span>
	_ = ((*Age)(<span class="hljs-literal">nil</span>)).IsNil    <span class="hljs-comment">// لن يحدث panic</span>
	_ = ((*Age)(<span class="hljs-literal">nil</span>)).Increase <span class="hljs-comment">// لن يحدث panic</span>

	_ = (StringSet(<span class="hljs-literal">nil</span>)).Has(<span class="hljs-string">&quot;key&quot;</span>) <span class="hljs-comment">// لن يحدث panic</span>
	_ = ((*Age)(<span class="hljs-literal">nil</span>)).IsNil()       <span class="hljs-comment">// لن يحدث panic</span>

	<span class="hljs-comment">// السطر التالي سيسبب panic. لكن</span>
	<span class="hljs-comment">// الـ panic ليس ناتجًا عن استدعاء الطريقة.</span>
	<span class="hljs-comment">// بل ينتج عن إلغاء الإشارة إلى مؤشر nil</span>
	<span class="hljs-comment">// داخل جسم الطريقة.</span>
	((*Age)(<span class="hljs-literal">nil</span>)).Increase()
}
</code></pre>
<h2 id="تمرر-معطيات-المستقبل-بالنسخ">تُمرَّر معطيات المستقبِل بالنسخ</h2>
<p>مثل معطيات الدوال العادية، تُمرَّر معطيات المستقبِل أيضًا بالنسخ. لذا فإن التعديلات على <a href="/article/fundamentals/value-part">الجزء المباشر</a> لمعطى المستقبِل في استدعاء طريقة لن تنعكس خارج الطريقة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> SetPages(pages <span class="hljs-type">int</span>) {
	b.pages = pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> b Book
	b.SetPages(<span class="hljs-number">123</span>)
	fmt.Println(b.pages) <span class="hljs-comment">// 0</span>
}
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-keyword">type</span> Books []Book

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(books Books)</span></span> Modify() {
	<span class="hljs-comment">// التعديلات على الجزء الكامن من</span>
	<span class="hljs-comment">// المستقبِل ستنعكس خارج</span>
	<span class="hljs-comment">// الطريقة.</span>
	books[<span class="hljs-number">0</span>].pages = <span class="hljs-number">500</span>
	<span class="hljs-comment">// التعديلات على الجزء المباشر من</span>
	<span class="hljs-comment">// المستقبِل لن تنعكس خارج</span>
	<span class="hljs-comment">// الطريقة.</span>
	books = <span class="hljs-built_in">append</span>(books, Book{<span class="hljs-number">789</span>})
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> books = Books{{<span class="hljs-number">123</span>}, {<span class="hljs-number">456</span>}}
	books.Modify()
	fmt.Println(books) <span class="hljs-comment">// [{500} {456}]</span>
}
</code></pre>
<p>خارج الموضوع قليلًا، إذا عُكس ترتيب السطرين في طريقة <code>Modify</code> أعلاه، فلن ينعكس أي من التعديلين خارج جسم الطريقة.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(books Books)</span></span> Modify() {
	books = <span class="hljs-built_in">append</span>(books, Book{<span class="hljs-number">789</span>})
	books[<span class="hljs-number">0</span>].pages = <span class="hljs-number">500</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> books = Books{{<span class="hljs-number">123</span>}, {<span class="hljs-number">456</span>}}
	books.Modify()
	fmt.Println(books) <span class="hljs-comment">// [{123} {456}]</span>
}
</code></pre>
<p>والسبب هنا هو أن استدعاء <code>append</code> سيخصص كتلة ذاكرة جديدة لتخزين عناصر نسخة معطى المستقبِل من نوع الشريحة الممرَّر. ولن ينعكس هذا التخصيص على معطى المستقبِل من نوع الشريحة الممرَّر نفسه.</p>
<p>ولجعل كلا التعديلين ينعكس خارج جسم الطريقة، يجب أن يكون مستقبِل الطريقة مؤشريًا.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(books *Books)</span></span> Modify() {
	*books = <span class="hljs-built_in">append</span>(*books, Book{<span class="hljs-number">789</span>})
	(*books)[<span class="hljs-number">0</span>].pages = <span class="hljs-number">500</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> books = Books{{<span class="hljs-number">123</span>}, {<span class="hljs-number">456</span>}}
	books.Modify()
	fmt.Println(books) <span class="hljs-comment">// [{500} {456} {789}]</span>
}
</code></pre>
<h2 id="تطبيع-قيم-الطرق">تطبيع قيم الطرق</h2>
<p>في وقت التصريف، ستطبّع المصرِّفات كل تعبير قيمة طريقة، بتحويل عمليات أخذ العنوان وإلغاء الإشارة إلى المؤشر الضمنية إلى عمليات صريحة في تعبير قيمة الطريقة ذلك.</p>
<p>بافتراض أن <code>v</code> قيمة من النوع <code>T</code> وأن <code>v.m</code> تعبير قيمة طريقة قانوني،</p>
<ul>
<li>إذا كانت <code>m</code> طريقة معرَّفة صراحةً للنوع <code>*T</code>، فستطبّعها المصرِّفات على أنها <code>(&amp;v).m</code>؛</li>
<li>وإذا كانت <code>m</code> طريقة معرَّفة صراحةً للنوع <code>T</code>، فإن تعبير قيمة الطريقة <code>v.m</code> يكون مطبَّعًا بالفعل.</li>
</ul>
<p>بافتراض أن <code>p</code> قيمة من النوع <code>*T</code> وأن <code>p.m</code> تعبير قيمة طريقة قانوني،</p>
<ul>
<li>إذا كانت <code>m</code> طريقة معرَّفة صراحةً للنوع <code>T</code>، فستطبّعها المصرِّفات على أنها <code>(*p).m</code>؛</li>
<li>وإذا كانت <code>m</code> طريقة معرَّفة صراحةً للنوع <code>*T</code>، فإن تعبير قيمة الطريقة <code>p.m</code> يكون مطبَّعًا بالفعل.</li>
</ul>
<p>سيُشرح تطبيع قيم الطرق المُرقّاة (promoted) في مقال <a href="/article/fundamentals/type-embedding#method-value-evaluation">تضمين الأنواع</a> التالي.</p>
<h2 id="تقييم-قيم-الطرق">تقييم قيم الطرق</h2>
<p>بافتراض أن <code>v.m</code> تعبير قيمة طريقة مطبَّع، في وقت التشغيل، عند تقييم قيمة الطريقة <code>v.m</code>، يُقيَّم معطى المستقبِل <code>v</code> وتُحفظ نسخة من نتيجة التقييم وتُستخدم في الاستدعاءات اللاحقة لقيمة الطريقة.</p>
<p>على سبيل المثال، في الشيفرة التالية،</p>
<ul>
<li>تعبير قيمة الطريقة <code>b.Pages</code> مطبَّع بالفعل. في وقت التشغيل، تُحفظ نسخة من معطى المستقبِل <code>b</code>. والنسخة مطابقة لـ <code>Book{pages: 123}</code>، والتعديل اللاحق على القيمة <code>b</code> ليس له تأثير على هذه النسخة. ولهذا يطبع الاستدعاء <code>f1()</code> القيمة <code>123</code>.</li>
<li>تعبير قيمة الطريقة <code>p.Pages</code> مطبَّع على أنه <code>(*p).Pages</code> في وقت التصريف. في وقت التشغيل، يُقيَّم معطى المستقبِل <code>*p</code> إلى قيمة <code>b</code> الحالية، وهي <code>Book{pages: 123}</code>. وتُحفظ نسخة من نتيجة التقييم وتُستخدم في الاستدعاءات اللاحقة لقيمة الطريقة، ولهذا يطبع الاستدعاء <code>f2()</code> أيضًا القيمة <code>123</code>.</li>
<li>تعبير قيمة الطريقة <code>p.Pages2</code> مطبَّع بالفعل. في وقت التشغيل، تُحفظ نسخة من معطى المستقبِل <code>p</code>. والقيمة المحفوظة هي عنوان القيمة <code>b</code>، لذا ستنعكس أي تغييرات على <code>b</code> من خلال إلغاء الإشارة إلى القيمة المحفوظة، ولهذا يطبع الاستدعاء <code>g1()</code> القيمة <code>789</code>.</li>
<li>تعبير قيمة الطريقة <code>b.Pages2</code> مطبَّع على أنه <code>(&amp;b).Pages2</code> في وقت التصريف. في وقت التشغيل، تُحفظ نسخة من نتيجة تقييم <code>&amp;b</code>. والقيمة المحفوظة هي عنوان القيمة <code>b</code>، لذا ستنعكس أي تغييرات على <code>b</code> من خلال إلغاء الإشارة إلى القيمة المحفوظة، ولهذا يطبع الاستدعاء <code>g2()</code> القيمة <code>789</code>.</li>
</ul>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	pages <span class="hljs-type">int</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b Book)</span></span> Pages() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> b.pages
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(b *Book)</span></span> Pages2() <span class="hljs-type">int</span> {
	<span class="hljs-keyword">return</span> (*b).Pages()
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> b = Book{pages: <span class="hljs-number">123</span>}
	<span class="hljs-keyword">var</span> p = &amp;b
	<span class="hljs-keyword">var</span> f1 = b.Pages
	<span class="hljs-keyword">var</span> f2 = p.Pages
	<span class="hljs-keyword">var</span> g1 = p.Pages2
	<span class="hljs-keyword">var</span> g2 = b.Pages2
	b.pages = <span class="hljs-number">789</span>
	fmt.Println(f1()) <span class="hljs-comment">// 123</span>
	fmt.Println(f2()) <span class="hljs-comment">// 123</span>
	fmt.Println(g1()) <span class="hljs-comment">// 789</span>
	fmt.Println(g2()) <span class="hljs-comment">// 789</span>
}
</code></pre>
<h2 id="النوع-المعرف-لا-يكتسب-الطرق-المعرفة-صراحة-للنوع-المصدر-المستخدم-في-تعريفه">النوع المعرَّف لا يكتسب الطرق المعرَّفة صراحةً للنوع المصدر المستخدم في تعريفه</h2>
<p>على سبيل المثال، في الشيفرة التالية، وعلى خلاف النوع المعرَّف <code>MyInt</code>، لا يمتلك النوع المعرَّف <code>Age</code> طريقة <code>IsOdd</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mi MyInt)</span></span> IsOdd() <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> mi%<span class="hljs-number">2</span> == <span class="hljs-number">1</span>
}

<span class="hljs-keyword">type</span> Age MyInt

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x MyInt = <span class="hljs-number">3</span>
	_ = x.IsOdd() <span class="hljs-comment">// لا بأس</span>

	<span class="hljs-keyword">var</span> y Age = <span class="hljs-number">36</span>
	<span class="hljs-comment">// _ = y.IsOdd() // خطأ: y.IsOdd غير معرَّف</span>
	_ = y
}
</code></pre>
<h2 id="هل-ينبغي-تعريف-الطريقة-بمستقبل-مؤشري-أم-بمستقبل-قيمي">هل ينبغي تعريف الطريقة بمستقبِل مؤشري أم بمستقبِل قيمي؟</h2>
<p>أولًا، من القسم السابق نعرف أننا أحيانًا يجب أن نعرّف الطرق بمستقبِلات مؤشرية.</p>
<p>في الواقع، يمكننا دائمًا تعريف الطرق بمستقبِلات مؤشرية دون أي مشاكل منطقية. إنها مجرد مسألة أداء البرنامج، فأحيانًا يكون من الأفضل تعريف الطرق بمستقبِلات قيمية.</p>
<p>في الحالات التي يكون فيها كلٌّ من المستقبِلات القيمية والمستقبِلات المؤشرية مقبولًا، إليك بعض العوامل التي يجب أخذها في الاعتبار لاتخاذ القرار.</p>
<ul>
<li>قد تؤدي عمليات نسخ المؤشرات الكثيرة إلى عبء أكبر على جامع النفايات.</li>
<li>إذا كان حجم نوع المستقبِل القيمي كبيرًا، فقد تكون تكلفة نسخ معطى المستقبِل غير مهملة. فأنواع المؤشرات كلها <a href="/article/fundamentals/value-copy-cost">أنواع صغيرة الحجم</a>.</li>
<li>تعريف طرق بمستقبِلات قيمية ومستقبِلات مؤشرية معًا لنوع أساسي واحد أكثر عرضة للتسبب في تسابقات بيانات (data races) إذا استُدعيت الطرق المعرَّفة بشكل متزامن في عدة goroutines.</li>
<li>لا ينبغي نسخ قيم الأنواع في الحزمة القياسية <code>sync</code>، لذا فإن تعريف طرق بمستقبِلات قيمية لأنواع البنى التي <a href="/article/fundamentals/type-embedding">تضمّن</a> أنواعًا من الحزمة القياسية <code>sync</code> يمثل مشكلة.</li>
</ul>
<p>إذا كان اتخاذ قرار بشأن ما إذا كانت الطريقة ينبغي أن تستخدم مستقبِلًا مؤشريًا أم مستقبِلًا قيميًا أمرًا صعبًا، فاختر ببساطة أسلوب المستقبِل المؤشري.</p>
`,l={slug:s,group:n,title:a,headings:p,html:e};export{l as default,n as group,p as headings,e as html,s as slug,a as title};
