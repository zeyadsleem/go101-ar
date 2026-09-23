const s="interface",n="fundamentals",a="الواجهات في Go",p=[{depth:2,id:"أنواع-الواجهات-ومجموعات-الأنواع",text:"أنواع الواجهات ومجموعات الأنواع"},{depth:2,id:"مجموعات-طرق-الأنواع",text:"مجموعات طرق الأنواع"},{depth:2,id:"أنواع-الواجهات-الأساسية",text:"أنواع الواجهات الأساسية"},{depth:2,id:"التطبيق",text:"التطبيق"},{depth:2,id:"تغليف-القيم",text:"تغليف القيم"},{depth:2,id:"تعدد-الأشكال",text:"تعدد الأشكال"},{depth:2,id:"الانعكاس",text:"الانعكاس"},{depth:3,id:"تأكيد-النوع",text:"تأكيد النوع"},{depth:3,id:"كتلة-التحكم-في-سير-التنفيذ-type-switch",text:"كتلة التحكم في سير التنفيذ type-switch"},{depth:2,id:"المزيد-عن-الواجهات-في-go",text:"المزيد عن الواجهات في Go"},{depth:3,id:"المقارنات-التي-تشمل-قيم-الواجهات",text:"المقارنات التي تشمل قيم الواجهات"},{depth:3,id:"البنية-الداخلية-لقيم-الواجهات",text:"البنية الداخلية لقيم الواجهات"},{depth:3,id:"لا-يمكن-تحويل-قيم-t-مباشرة-إلى-i-حتى-لو-كان-النوع-t-يطبق-نوع-الواجهة-i",text:"لا يمكن تحويل قيم []T مباشرةً إلى []I، حتى لو كان النوع T يطبّق نوع الواجهة I."},{depth:3,id:"كل-طريقة-يحددها-نوع-واجهة-تقابل-دالة-ضمنية",text:"كل طريقة يحدّدها نوع واجهة تقابل دالة ضمنية"}],l=`<p>أنواع الواجهات صنف خاص من الأنواع في Go. وتؤدي الواجهات عدة أدوار مهمة في Go. فمن حيث الأساس، تُمكّن أنواع الواجهات لغة Go من دعم تغليف القيم (value boxing). ونتيجة لذلك، يُدعم الانعكاس وتعدد الأشكال عبر تغليف القيم.</p>
<p>منذ الإصدار 1.18، أصبحت Go تدعم الأجناس العامة المخصّصة (custom generics). وفي الأجناس العامة المخصّصة، يمكن أيضاً استخدام نوع واجهة (دائماً) كقيد نوع. في الواقع، جميع قيود الأنواع هي في الحقيقة أنواع واجهات. قبل Go 1.18، كان يمكن استخدام جميع أنواع الواجهات كأنواع قيم. لكن منذ Go 1.18، قد تُستخدم بعض أنواع الواجهات كقيود أنواع فقط. وتُسمّى أنواع الواجهات التي يمكن استخدامها كأنواع قيم أنواع الواجهات الأساسية.</p>
<p>كُتب هذا المقال أساساً قبل أن تدعم Go الأجناس العامة المخصّصة، لذا يتناول أساساً الواجهات الأساسية. ولمعرفة أنواع الواجهات المخصّصة للقيود فقط، يرجى قراءة كتاب <a href="/category/generics">Go Generics 101</a> للحصول على التفاصيل.</p>
<h2 id="أنواع-الواجهات-ومجموعات-الأنواع">أنواع الواجهات ومجموعات الأنواع</h2>
<p>يعرّف نوع الواجهة بعض المتطلبات (النوعية). وتشكّل جميع الأنواع غير الواجهية التي تحقق هذه المتطلبات مجموعة أنواع تُسمّى مجموعة الأنواع (type set) لنوع الواجهة.</p>
<p>تُعبَّر المتطلبات المعرَّفة لنوع واجهة عن طريق تضمين بعض عناصر الواجهة في نوع الواجهة. حالياً (Go 1.25)، يوجد صنفان من عناصر الواجهة: عناصر الطرق وعناصر الأنواع.</p>
<ul>
<li>يظهر عنصر الطريقة كـ<a href="/article/fundamentals/method#method-set">مواصفة طريقة</a>. ولا يجوز لمواصفة طريقة مضمنة في نوع واجهة أن تستخدم المعرّف الفارغ <code>_</code> كاسم لها.</li>
<li>قد يكون عنصر النوع اسم نوع، أو تمثيلاً حرفياً لنوع، أو نوعاً تقريبياً، أو اتحاد أنواع. ولا يتناول هذا المقال الأخيرَين كثيراً، بل يتناول فقط أسماء الأنواع والتمثيلات الحرفية التي تدل على أنواع الواجهات.</li>
</ul>
<p>مثلاً، نوع الواجهة <a href="https://golang.org/pkg/builtin/#error"><code>error</code></a> المُعلن مسبقاً، الذي يظهر تعريفه أدناه، يضمّن مواصفة الطريقة <code>Error() string</code>. وفي التعريف، يُسمّى <code>interface{...}</code> تمثيلاً حرفياً لنوع واجهة، وكلمة <code>interface</code> كلمة مفتاحية في Go.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> <span class="hljs-type">error</span> <span class="hljs-keyword">interface</span> {
        Error() <span class="hljs-type">string</span>
}
</code></pre>
<p>يمكننا أيضاً القول إن نوع الواجهة <code>error</code> يحدّد (مباشرةً) طريقة <code>Error() string</code>. وتتكوّن مجموعة أنواعه من جميع الأنواع غير الواجهية التي تملك <a href="/article/fundamentals/method">طريقة</a> بمواصفة <code>Error() string</code>. ومن الناحية النظرية، مجموعة الأنواع لا نهائية. وبالطبع، فهي منتهية بالنسبة إلى مشروع Go محدّد.</p>
<p>في ما يلي بعض تعريفات أنواع الواجهات الأخرى وتعريفات الأسماء المستعارة.</p>
<pre><code class="language-go">
<span class="hljs-comment">// هذا النوع يحدّد مباشرةً طريقتين</span>
<span class="hljs-comment">// ويضمّن نوعَي واجهة آخرين، أحدهما</span>
<span class="hljs-comment">// اسم نوع والآخر تمثيل حرفي لنوع.</span>
<span class="hljs-keyword">type</span> ReadWriteCloser = <span class="hljs-keyword">interface</span> {
	Read(buf []<span class="hljs-type">byte</span>) (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
	Write(buf []<span class="hljs-type">byte</span>) (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
	<span class="hljs-type">error</span>                      <span class="hljs-comment">// اسم نوع</span>
	<span class="hljs-keyword">interface</span>{ Close() <span class="hljs-type">error</span> } <span class="hljs-comment">// تمثيل حرفي لنوع</span>
}

<span class="hljs-comment">// هذا النوع يضمّن نوعاً تقريبياً. وتتضمّن</span>
<span class="hljs-comment">// مجموعة أنواعه جميع الأنواع التي نوعها الكامن []byte.</span>
<span class="hljs-keyword">type</span> AnyByteSlice = <span class="hljs-keyword">interface</span> {
	~[]<span class="hljs-type">byte</span>
}

<span class="hljs-comment">// هذا النوع يضمّن اتحاد أنواع. وتتضمّن</span>
<span class="hljs-comment">// مجموعة أنواعه 6 أنواع: uint وuint8 وuint16 وuint32 وuint64 وuintptr.</span>
<span class="hljs-keyword">type</span> Unsigned <span class="hljs-keyword">interface</span> {
	<span class="hljs-type">uint</span> | <span class="hljs-type">uint8</span> | <span class="hljs-type">uint16</span> | <span class="hljs-type">uint32</span> | <span class="hljs-type">uint64</span> | <span class="hljs-type">uintptr</span>
}
</code></pre>
<p>تضمين نوع واجهة (يُشار إليه إما باسم نوع أو بتمثيل حرفي) في نوع آخر يكافئ (توسيعاً تكراريّاً) عناصر الأول في الثاني. مثلاً، نوع الواجهة الذي يدل عليه الاسم المستعار <code>ReadWriteCloser</code> يكافئ نوع الواجهة الذي يدل عليه التمثيل الحرفي التالي، والذي يحدّد مباشرةً أربع طرق.</p>
<pre><code class="language-go">
<span class="hljs-keyword">interface</span> {
	Read(buf []<span class="hljs-type">byte</span>) (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
	Write(buf []<span class="hljs-type">byte</span>) (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
	Error() <span class="hljs-type">string</span>
	Close() <span class="hljs-type">error</span>
}
</code></pre>
<p>تتكوّن مجموعة الأنواع لنوع الواجهة أعلاه من جميع الأنواع غير الواجهية التي تملك على الأقل الطرق الأربع التي يحدّدها نوع الواجهة. ومجموعة الأنواع هذه لا نهائية أيضاً. وهي بالتأكيد مجموعة فرعية من مجموعة الأنواع لنوع الواجهة <code>error</code>.</p>
<p>يرجى ملاحظة أنه قبل Go 1.18، لم يكن يُسمح بتضمين في أنواع الواجهات إلا أسماء أنواع الواجهات.</p>
<p>أنواع الواجهات الظاهرة في الشيفرة التالية تُسمّى كلها أنواع واجهات فارغة، وهي لا تضمّن شيئاً ولا تحدّد أي طرق.</p>
<pre><code class="language-go">
<span class="hljs-comment">// نوع الواجهة الفارغ غير المسمّى.</span>
<span class="hljs-keyword">interface</span>{}

<span class="hljs-comment">// Nothing نوع واجهة فارغ معرَّف.</span>
<span class="hljs-keyword">type</span> Nothing <span class="hljs-keyword">interface</span>{}
</code></pre>
<p>في الواقع، قدّمت Go 1.18 اسماً مستعاراً مُعلناً مسبقاً هو <code>any</code>، والذي يدل على نوع الواجهة الفارغ <code>interface{}</code>.</p>
<p>تتكوّن مجموعة الأنواع لنوع واجهة فارغ من جميع الأنواع غير الواجهية.</p>
<h2 id="مجموعات-طرق-الأنواع">مجموعات طرق الأنواع</h2>
<p>لكل نوع <a href="/article/fundamentals/method#method-set">مجموعة طرق</a> مرتبطة به.</p>
<ul>
<li>بالنسبة إلى نوع غير واجهة، تتكوّن مجموعة طرقه من مواصفات جميع <a href="/article/fundamentals/method">الطرق المعرَّفة</a> له (سواء كانت صريحة أم ضمنية).</li>
<li>بالنسبة إلى نوع واجهة، تتكوّن مجموعة طرقه من جميع مواصفات الطرق التي يحدّدها، سواء مباشرةً أو بشكل غير مباشر عبر تضمين أنواع أخرى.</li>
</ul>
<p>في الأمثلة المعروضة في القسم السابق،</p>
<ul>
<li>تحتوي مجموعة طرق نوع الواجهة الذي يدل عليه <code>ReadWriteCloser</code> على أربع طرق.</li>
<li>تحتوي مجموعة طرق نوع الواجهة المُعلن مسبقاً <code>error</code> على طريقة واحدة فقط.</li>
<li>مجموعة طرق نوع الواجهة الفارغ فارغة.</li>
</ul>
<p>وللتسهيل، تُسمّى غالباً مجموعة طرق نوع ما أيضاً مجموعة طرق أي قيمة من ذلك النوع.</p>
<h2 id="أنواع-الواجهات-الأساسية">أنواع الواجهات الأساسية</h2>
<p>أنواع الواجهات الأساسية هي أنواع الواجهات التي يمكن استخدامها كأنواع قيم. ويُسمّى نوع الواجهة غير الأساسي أيضاً نوع واجهة مخصّص للقيود فقط.</p>
<p>حالياً (Go 1.25)، يمكن تعريف كل نوع واجهة أساسي كلياً بمجموعة طرق (قد تكون فارغة). بعبارة أخرى، لا يحتاج نوع الواجهة الأساسي إلى عناصر أنواع ليُعرَّف.</p>
<p>في الأمثلة المعروضة في القسم قبل السابق، نوع الواجهة الذي يدل عليه الاسم المستعار <code>ReadWriteCloser</code> نوع أساسي، أما نوع الواجهة <code>Unsigned</code> والنوع الذي يدل عليه الاسم المستعار <code>AnyByteSlice</code> فليسا كذلك. والأخيران نوعا واجهة مخصّصان للقيود فقط.</p>
<p>أنواع الواجهات الفارغة ونوع الواجهة <code>error</code> المُعلن مسبقاً هي أيضاً جميعها أنواع واجهات أساسية.</p>
<p>يتطابق نوعا واجهة أساسيان غير مسمّيين إذا تطابقت مجموعتا طرقهما. يرجى ملاحظة أن الطرق غير المصدَّرة (التي أسماؤها معرّفات غير مصدَّرة) من حزم مختلفة تُعتبر دائماً طريقتين مختلفتين، حتى لو تطابقت أسماؤها.</p>
<h2 id="التطبيق">التطبيق</h2>
<p>إذا كان نوع غير واجهة محتوىً في مجموعة الأنواع لنوع واجهة، نقول إن النوع غير الواجهي يطبّق نوع الواجهة. وإذا كانت مجموعة الأنواع لنوع واجهة مجموعة فرعية من نوع واجهة آخر، نقول إن الأول يطبّق الثاني.</p>
<p>يطبّق نوع الواجهة نفسه دائماً، لأن مجموعة الأنواع دائماً مجموعة فرعية (أو شاملة) لنفسها. وبالمثل، يطبّق نوعا واجهة لهما مجموعة الطرق نفسها أحدهما الآخر. في الواقع، يتطابق نوعا واجهة غير مسمّيين إذا تطابقت مجموعتا أنواعهما.</p>
<p>إذا طبّق نوع <code>T</code> نوع واجهة <code>X</code>، فيجب أن تكون مجموعة طرق <code>T</code> مجموعة شاملة لمجموعة طرق <code>X</code>، سواء أكان <code>T</code> نوع واجهة أم نوعاً غير واجهة. مثلاً، في الأمثلة الواردة في قسم سابق، يطبّق نوع الواجهة الذي يدل عليه <code>ReadWriteCloser</code> نوع الواجهة <code>error</code>.</p>
<p>جميع عمليات التطبيق ضمنية في Go. فلا يشترط المصرِّف أن تُحدَّد علاقات التطبيق في الشيفرة صراحةً. وليست هناك كلمة مفتاحية <code>implements</code> في Go. وستتحقق مصرِّفات Go من علاقات التطبيق تلقائياً حسب الحاجة.</p>
<p>مثلاً، في المثال التالي، تحتوي مجموعات طرق نوع مؤشر البنية <code>*Book</code>، ونوع العدد الصحيح <code>MyInt</code>، ونوع المؤشر <code>*MyInt</code> جميعاً على مواصفة الطريقة <code>About() string</code>، لذا تطبّق كلها نوع الواجهة <code>Aboutable</code> المذكور أعلاه.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Aboutable <span class="hljs-keyword">interface</span> {
	About() <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	name <span class="hljs-type">string</span>
	<span class="hljs-comment">// حقول أخرى إضافية ...</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(book *Book)</span></span> About() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;Book: &quot;</span> + book.name
}

<span class="hljs-keyword">type</span> MyInt <span class="hljs-type">int</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(MyInt)</span></span> About() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;I&#x27;m a custom integer value&quot;</span>
}
</code></pre>
<p>يتيح تصميم التطبيق الضمني جعل الأنواع المعرَّفة في حزم مكتبات أخرى، مثل الحزم القياسية، تطبّق سلبياً بعض أنواع الواجهات المعرَّفة في حزم المستخدم. مثلاً، إذا عرّفنا نوع واجهة كما يلي، فإن النوعين <code>DB</code> و<code>Tx</code> المعرَّفين في <a href="https://golang.org/pkg/database/sql/">الحزمة القياسية <code>database/sql</code></a> سيطبّقان نوع الواجهة تلقائياً، لأن كليهما يملك الطرق الثلاث المقابلة المحدّدة في الواجهة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;database/sql&quot;</span>

...

<span class="hljs-keyword">type</span> DatabaseStorer <span class="hljs-keyword">interface</span> {
	Exec(query <span class="hljs-type">string</span>, args ...<span class="hljs-keyword">interface</span>{}) (sql.Result, <span class="hljs-type">error</span>)
	Prepare(query <span class="hljs-type">string</span>) (*sql.Stmt, <span class="hljs-type">error</span>)
	Query(query <span class="hljs-type">string</span>, args ...<span class="hljs-keyword">interface</span>{}) (*sql.Rows, <span class="hljs-type">error</span>)
}
</code></pre>
<p>لاحظ أنه بما أن مجموعة الأنواع لنوع الواجهة الفارغ تتكوّن من جميع الأنواع غير الواجهية، فإن جميع الأنواع تطبّق أي نوع واجهة فارغ. وهذه حقيقة مهمة في Go.</p>
<h2 id="تغليف-القيم">تغليف القيم</h2>
<p>مرة أخرى، حالياً (Go 1.25)، يجب أن تكون أنواع قيم الواجهات أنواع واجهات أساسية. وفي ما تبقّى من هذا المقال، عندما يُذكر نوع قيمة، فقد يكون نوعاً غير واجهة أو نوع واجهة أساسي. وهو ليس أبداً نوع واجهة مخصّصاً للقيود فقط.</p>
<p>يمكننا النظر إلى كل قيمة واجهة كصندوق لتغليف قيمة غير واجهية. ولتغليف قيمة غير واجهية في قيمة واجهة، يجب أن يطبّق نوع القيمة غير الواجهية نوع قيمة الواجهة.</p>
<p>إذا طبّق نوع <code>T</code> نوع واجهة (أساسي) <code>I</code>، فيمكن تحويل أي قيمة من النوع <code>T</code> ضمنياً إلى النوع <code>I</code>. بعبارة أخرى، أي قيمة من النوع <code>T</code> <a href="/article/fundamentals/constants-and-variables#assignment">قابلة للإسناد</a> إلى قيم (قابلة للتغيير) من النوع <code>I</code>. وعندما تُحوَّل قيمة <code>T</code> (أو تُسند) إلى قيمة <code>I</code>،</p>
<ul>
<li>إذا كان النوع <code>T</code> نوعاً غير واجهة، فتُغلَّف نسخة من قيمة <code>T</code> (أو تُحاط) في قيمة <code>I</code> الناتجة (أو الوجهة). والتعقيد الزمني للنسخ هو <code>O(n)</code>، حيث <code>n</code> حجم قيمة <code>T</code> المنسوخة. (يُجري المصرِّف القياسي لـ Go عدة تحسينات لتقليل تكاليف تغليف القيم التي تحقق شروطاً معينة. يرجى قراءة فصل &quot;Interfaces&quot; في كتاب <a href="/category/optimizations">Go Optimizations 101</a> للاطلاع على هذه التحسينات.)</li>
<li>إذا كان النوع <code>T</code> نوع واجهة أيضاً، فتُغلَّف نسخة من القيمة المُغلَّفة في قيمة <code>T</code> (أو تُحاط) في قيمة <code>I</code> الناتجة (أو الوجهة). ويُجري المصرِّف القياسي لـ Go تحسيناً هنا، لذا يكون التعقيد الزمني للنسخ <code>O(1)</code> بدلاً من <code>O(n)</code>.</li>
</ul>
<p>وتُخزَّن أيضاً معلومات نوع القيمة المُغلَّفة في قيمة الواجهة الناتجة (أو الوجهة). (سيُشرح هذا أكثر أدناه.)</p>
<p>عندما تُغلَّف قيمة في قيمة واجهة، تُسمّى القيمة القيمة الديناميكية لقيمة الواجهة. ويُسمّى نوع القيمة الديناميكية النوع الديناميكي لقيمة الواجهة.</p>
<p>الجزء المباشر من القيمة الديناميكية لقيمة واجهة غير قابل للتغيير، مع أننا نستطيع استبدال القيمة الديناميكية لقيمة واجهة بقيمة ديناميكية أخرى.</p>
<p>في Go، تُمثَّل القيم الصفرية لأي نوع واجهة بالمعرّف <code>nil</code> المُعلن مسبقاً. ولا شيء مُغلَّف في قيمة واجهة nil. وإسناد <code>nil</code> غير المُنمَّط إلى قيمة واجهة يمسح القيمة الديناميكية المُغلَّفة في قيمة الواجهة.</p>
<p>(ملاحظة، تُمثَّل القيم الصفرية لكثير من الأنواع غير الواجهية في Go أيضاً بـ <code>nil</code>. ويمكن أيضاً تغليف قيم nil غير واجهية في قيم الواجهات. وقيمة الواجهة التي تُغلّف قيمة nil غير واجهية لا تزال تغلّف شيئاً، لذا فهي ليست قيمة واجهة nil.)</p>
<p>بما أن أي نوع يطبّق جميع أنواع الواجهات الفارغة، فإن أي قيمة غير واجهية يمكن تغليفها في قيمة واجهة فارغة (أو إسنادها إليها). ولهذا السبب، يمكن النظر إلى أنواع الواجهات الفارغة كنوع <code>any</code> في كثير من اللغات الأخرى.</p>
<p>عندما تُسند قيمة غير مُنمَّطة (باستثناء قيم <code>nil</code> غير المُنمَّطة) إلى قيمة واجهة فارغة، تُحوَّل القيمة غير المُنمَّطة أولاً إلى نوعها الافتراضي. (بعبارة أخرى، يمكننا اعتبار أن القيمة غير المُنمَّطة تُستنتج كقيمة من نوعها الافتراضي).</p>
<p>لنستعرض مثالاً يوضّح بعض الإسنادات التي تكون قيم الواجهات فيها وجهات.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Aboutable <span class="hljs-keyword">interface</span> {
	About() <span class="hljs-type">string</span>
}

<span class="hljs-comment">// النوع *Book يطبّق Aboutable.</span>
<span class="hljs-keyword">type</span> Book <span class="hljs-keyword">struct</span> {
	name <span class="hljs-type">string</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(book *Book)</span></span> About() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;Book: &quot;</span> + book.name
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// تُغلَّف قيمة *Book في</span>
	<span class="hljs-comment">// قيمة واجهة من النوع Aboutable.</span>
	<span class="hljs-keyword">var</span> a Aboutable = &amp;Book{<span class="hljs-string">&quot;Go 101&quot;</span>}
	fmt.Println(a) <span class="hljs-comment">// &amp;{Go 101}</span>

	<span class="hljs-comment">// i قيمة واجهة فارغة.</span>
	<span class="hljs-keyword">var</span> i <span class="hljs-keyword">interface</span>{} = &amp;Book{<span class="hljs-string">&quot;Rust 101&quot;</span>}
	fmt.Println(i) <span class="hljs-comment">// &amp;{Rust 101}</span>

	<span class="hljs-comment">// Aboutable تطبّق interface{}.</span>
	i = a
	fmt.Println(i) <span class="hljs-comment">// &amp;{Go 101}</span>
}
</code></pre>
<p>يرجى ملاحظة أن نموذج الدالة <code>fmt.Println</code> المستخدم مرات كثيرة في المقالات السابقة هو</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Println</span><span class="hljs-params">(a ...<span class="hljs-keyword">interface</span>{})</span></span> (n <span class="hljs-type">int</span>, err <span class="hljs-type">error</span>)
</code></pre>
<p>ولهذا السبب يمكن لاستدعاءات الدالة <code>fmt.Println</code> أن تأخذ معطيات من أي أنواع.</p>
<p>في ما يلي مثال آخر يوضّح كيف تُستخدم قيمة واجهة فارغة لتغليف قيم من أي نوع غير واجهة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> i <span class="hljs-keyword">interface</span>{}
	i = []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	fmt.Println(i) <span class="hljs-comment">// [1 2 3]</span>
	i = <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">2012</span>}
	fmt.Println(i) <span class="hljs-comment">// map[Go:2012]</span>
	i = <span class="hljs-literal">true</span>
	fmt.Println(i) <span class="hljs-comment">// true</span>
	i = <span class="hljs-number">1</span>
	fmt.Println(i) <span class="hljs-comment">// 1</span>
	i = <span class="hljs-string">&quot;abc&quot;</span>
	fmt.Println(i) <span class="hljs-comment">// abc</span>

	<span class="hljs-comment">// امسح القيمة المُغلَّفة في قيمة الواجهة i.</span>
	i = <span class="hljs-literal">nil</span>
	fmt.Println(i) <span class="hljs-comment">// &lt;nil&gt;</span>
}
</code></pre>
<p>ستبني مصرِّفات Go جدولاً عاماً يحتوي على معلومات كل نوع في وقت التصريف. وتتضمّن المعلومات <a href="/article/fundamentals/type-system-overview#type-kinds">صنف</a> النوع، والطرق والحقول التي يملكها النوع، ونوع عنصر نوع الحاوية، وأحجام الأنواع، وما إلى ذلك. وسيُحمَّل الجدول العام في الذاكرة عند بدء البرنامج.</p>
<p>في وقت التشغيل، عند تغليف قيمة غير واجهية في قيمة واجهة، سيحلّل وقت تشغيل Go (على الأقل بالنسبة إلى وقت التشغيل القياسي لـ Go) معلومات التطبيق الخاصة بزوج النوعين للقيمتين ويبنيها، ثم يخزّن معلومات التطبيق في قيمة الواجهة. ولن تُبنى معلومات التطبيق لكل زوج من نوع غير واجهة ونوع واجهة إلا مرة واحدة وتُخزَّن في خريطة عامة مراعاةً لكفاءة التنفيذ. ولا يتناقص عدد مُدخلات الخريطة العامة أبداً. في الواقع، لا تستخدم قيمة الواجهة غير الصفرية إلا <a href="/article/fundamentals/value-part#interface-structure">حقل مؤشر داخلي يشير إلى مُدخل معلومات تطبيق مخزَّن</a>.</p>
<p>تتضمّن معلومات التطبيق لكل زوج (نوع واجهة، نوع ديناميكي) معلومتين:</p>
<ol>
<li>معلومات النوع الديناميكي (وهو نوع غير واجهة)</li>
<li>وجدول طرق (شريحة) يخزّن جميع الطرق المقابلة التي يحدّدها نوع الواجهة والمعرَّفة للنوع غير الواجهي (النوع الديناميكي).</li>
</ol>
<p>هاتان المعلومتان أساسيتان لتطبيق ميزتين مهمتين في Go:</p>
<ol>
<li>معلومات النوع الديناميكي هي مفتاح تطبيق <a href="#reflection">الانعكاس</a> في Go.</li>
<li>ومعلومات جدول الطرق هي مفتاح تطبيق تعدد الأشكال (سيُشرح تعدد الأشكال في القسم التالي).</li>
</ol>
<h2 id="تعدد-الأشكال">تعدد الأشكال</h2>
<p>تعدد الأشكال وظيفة رئيسية توفّرها الواجهات، وهو ميزة مهمة في Go.</p>
<p>عندما تُغلَّف قيمة غير واجهية <code>t</code> من النوع <code>T</code> في قيمة واجهة <code>i</code> من النوع <code>I</code>، فإن استدعاء طريقة يحدّدها نوع الواجهة <code>I</code> على قيمة الواجهة <code>i</code> سيستدعي في الواقع الطريقة المقابلة المعرَّفة للنوع غير الواجهي <code>T</code> على القيمة غير الواجهية <code>t</code>. بعبارة أخرى، استدعاء طريقة قيمة واجهة سيستدعي في الواقع الطريقة المقابلة للقيمة الديناميكية لقيمة الواجهة. مثلاً، استدعاء الطريقة <code>i.m</code> سيستدعي في الواقع الطريقة <code>t.m</code>. ومع تغليف قيم ديناميكية مختلفة من أنواع ديناميكية مختلفة في قيمة الواجهة، تتصرف قيمة الواجهة بشكل مختلف. وهذا ما يُسمّى تعدد الأشكال.</p>
<p>عند استدعاء الطريقة <code>i.m</code>، سيُبحث في جدول الطرق ضمن معلومات التطبيق المخزّنة في <code>i</code> للعثور على الطريقة المقابلة <code>t.m</code> واستدعائها. وجدول الطرق شريحة، والبحث ليس إلا فهرسة عنصر في شريحة، لذا فهو سريع.</p>
<p>(ملاحظة، استدعاء الطرق على قيمة واجهة nil سيؤدي إلى panic في وقت التشغيل، لأنه لا توجد طرق معرَّفة متاحة للاستدعاء.)</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Filter <span class="hljs-keyword">interface</span> {
	About() <span class="hljs-type">string</span>
	Process([]<span class="hljs-type">int</span>) []<span class="hljs-type">int</span>
}

<span class="hljs-comment">// تُستخدم UniqueFilter لإزالة الأعداد المكرّرة.</span>
<span class="hljs-keyword">type</span> UniqueFilter <span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(UniqueFilter)</span></span> About() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-string">&quot;remove duplicate numbers&quot;</span>
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(UniqueFilter)</span></span> Process(inputs []<span class="hljs-type">int</span>) []<span class="hljs-type">int</span> {
	outs := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(inputs))
	pusheds := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>)
	<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> inputs {
		<span class="hljs-keyword">if</span> !pusheds[n] {
			pusheds[n] = <span class="hljs-literal">true</span>
			outs = <span class="hljs-built_in">append</span>(outs, n)
		}
	}
	<span class="hljs-keyword">return</span> outs
}

<span class="hljs-comment">// تُستخدم MultipleFilter للإبقاء فقط على</span>
<span class="hljs-comment">// الأعداد التي تكون من مضاعفات</span>
<span class="hljs-comment">// قيمة MultipleFilter كعدد صحيح.</span>
<span class="hljs-keyword">type</span> MultipleFilter <span class="hljs-type">int</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mf MultipleFilter)</span></span> About() <span class="hljs-type">string</span> {
	<span class="hljs-keyword">return</span> fmt.Sprintf(<span class="hljs-string">&quot;keep multiples of %v&quot;</span>, mf)
}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(mf MultipleFilter)</span></span> Process(inputs []<span class="hljs-type">int</span>) []<span class="hljs-type">int</span> {
	<span class="hljs-keyword">var</span> outs = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(inputs))
	<span class="hljs-keyword">for</span> _, n := <span class="hljs-keyword">range</span> inputs {
		<span class="hljs-keyword">if</span> n % <span class="hljs-type">int</span>(mf) == <span class="hljs-number">0</span> {
			outs = <span class="hljs-built_in">append</span>(outs, n)
		}
	}
	<span class="hljs-keyword">return</span> outs
}

<span class="hljs-comment">// بمساعدة تعدد الأشكال، لا نحتاج إلا إلى</span>
<span class="hljs-comment">// دالة &quot;filterAndPrint&quot; واحدة.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">filterAndPrint</span><span class="hljs-params">(fltr Filter, unfiltered []<span class="hljs-type">int</span>)</span></span> []<span class="hljs-type">int</span> {
	<span class="hljs-comment">// استدعاء طرق &quot;fltr&quot; سيستدعي في الواقع</span>
	<span class="hljs-comment">// طرق القيمة المُغلَّفة في &quot;fltr&quot;.</span>
	filtered := fltr.Process(unfiltered)
	fmt.Println(fltr.About() + <span class="hljs-string">&quot;:\\n\\t&quot;</span>, filtered)
	<span class="hljs-keyword">return</span> filtered
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	numbers := []<span class="hljs-type">int</span>{<span class="hljs-number">12</span>, <span class="hljs-number">7</span>, <span class="hljs-number">21</span>, <span class="hljs-number">12</span>, <span class="hljs-number">12</span>, <span class="hljs-number">26</span>, <span class="hljs-number">25</span>, <span class="hljs-number">21</span>, <span class="hljs-number">30</span>}
	fmt.Println(<span class="hljs-string">&quot;before filtering:\\n\\t&quot;</span>, numbers)

	<span class="hljs-comment">// تُغلَّف ثلاث قيم غير واجهية في</span>
	<span class="hljs-comment">// ثلاث قيم عناصر شريحة من واجهة Filter.</span>
	filters := []Filter{
		UniqueFilter{},
		MultipleFilter(<span class="hljs-number">2</span>),
		MultipleFilter(<span class="hljs-number">3</span>),
	}

	<span class="hljs-comment">// سيُسند كل عنصر شريحة إلى المتغير المحلي</span>
	<span class="hljs-comment">// &quot;fltr&quot; (من نوع الواجهة Filter) واحداً تلو الآخر.</span>
	<span class="hljs-comment">// وستُنسخ أيضاً القيمة المُغلَّفة في كل</span>
	<span class="hljs-comment">// عنصر إلى &quot;fltr&quot;.</span>
	<span class="hljs-keyword">for</span> _, fltr := <span class="hljs-keyword">range</span> filters {
		numbers = filterAndPrint(fltr, numbers)
	}
}
</code></pre>
<p>الناتج:</p>
<pre><code>
before filtering:
	 [12 7 21 12 12 26 25 21 30]
remove duplicate numbers:
	 [12 7 21 26 25 30]
keep multiples of 2:
	 [12 26 30]
keep multiples of 3:
	 [12 30]
</code></pre>
<p>في المثال أعلاه، يجعل تعدد الأشكال من غير الضروري كتابة دالة <code>filterAndPrint</code> واحدة لكل نوع مُرشِّح.</p>
<p>إلى جانب الفائدة أعلاه، يتيح تعدد الأشكال أيضاً لمطوّري حزمة شيفرة مكتبية تعريف نوع واجهة مصدَّر وتعريف دالة (أو طريقة) لها وسيط من نوع الواجهة، بحيث يستطيع مستخدم الحزمة تعريف نوع يطبّق نوع الواجهة في شيفرته وتمرير معطيات من نوعه إلى استدعاءات الدالة (أو الطريقة). ولا يحتاج مطوّرو حزمة الشيفرة إلى الاهتمام بكيفية تعريف نوع المستخدم، ما دام نوع المستخدم يحقق السلوكيات التي يحدّدها نوع الواجهة المعرَّف في حزمة الشيفرة المكتبية.</p>
<p>في الواقع، تعدد الأشكال ليس ميزة جوهرية لأي لغة. فهناك طرق بديلة لإنجاز المهمة نفسها، مثل دوال الاستدعاء المرتد. لكن طريقة تعدد الأشكال أنظف وأكثر أناقة.</p>
<h2 id="الانعكاس">الانعكاس</h2>
<p>يمكن استخدام معلومات النوع الديناميكي المخزّنة في قيمة واجهة لفحص القيمة الديناميكية لقيمة الواجهة والتلاعب بالقيم التي تشير إليها القيمة الديناميكية. ويُسمّى هذا الانعكاس في البرمجة.</p>
<p>لن يشرح هذا المقال الوظائف التي توفّرها <a href="https://golang.org/pkg/reflect/">الحزمة القياسية <code>reflect</code></a>. يرجى قراءة <a href="/article/fundamentals/reflection">الانعكاسات في Go</a> لمعرفة كيفية استخدام تلك الحزمة. وفي ما يلي سنعرض فقط وظائف الانعكاس المدمجة في Go. في Go، تتحقق الانعكاسات المدمجة بتأكيدات النوع (type assertions) وكتل شيفرة التحكم في سير التنفيذ <code>type-switch</code>.</p>
<h3 id="تأكيد-النوع">تأكيد النوع</h3>
<p>هناك أربعة أصناف من حالات تحويل القيم التي تشمل قيم الواجهات في Go:</p>
<ol>
<li>تحويل قيمة غير واجهية إلى قيمة واجهة، حيث يجب أن يطبّق نوع القيمة غير الواجهية نوع قيمة الواجهة.</li>
<li>تحويل قيمة واجهة إلى قيمة واجهة، حيث يجب أن يطبّق نوع قيمة الواجهة المصدر نوع قيمة الواجهة الوجهة.</li>
<li>تحويل قيمة واجهة إلى قيمة غير واجهية، حيث يجب أن يطبّق نوع القيمة غير الواجهية نوع قيمة الواجهة.</li>
<li>تحويل قيمة واجهة إلى قيمة واجهة، حيث لا يطبّق نوع قيمة الواجهة المصدر نوع الواجهة الوجهة، لكن قد يطبّق النوع الديناميكي لقيمة الواجهة المصدر نوع الواجهة الوجهة.</li>
</ol>
<p>لقد شرحنا بالفعل الصنفين الأولين من الحالات. وكلاهما يشترط أن يطبّق نوع القيمة المصدر نوع الواجهة الوجهة. ويُتحقق من قابلية التحويل في الصنفين الأولين في وقت التصريف.</p>
<p>وسنشرح هنا الصنفين الأخيرين من الحالات. ويُتحقق من قابلية التحويل في الصنفين الأخيرين في وقت التشغيل، باستخدام صياغة تُسمّى تأكيد النوع. في الواقع، تنطبق هذه الصياغة أيضاً على الصنف الثاني من التحويل في القائمة أعلاه.</p>
<p>شكل تعبير تأكيد النوع هو <code>i.(T)</code>، حيث <code>i</code> قيمة واجهة و<code>T</code> اسم نوع أو تمثيل حرفي لنوع. ويجب أن يكون النوع <code>T</code></p>
<ul>
<li>إما نوعاً غير واجهة اعتباطياً،</li>
<li>أو نوع واجهة اعتباطياً.</li>
</ul>
<p>في تأكيد النوع <code>i.(T)</code>، تُسمّى <code>i</code> القيمة المُؤكَّدة (asserted value) ويُسمّى <code>T</code> النوع المُؤكَّد (asserted type). وقد ينجح تأكيد النوع أو يفشل.</p>
<ul>
<li>في حالة كون <code>T</code> نوعاً غير واجهة، إذا وُجد النوع الديناميكي لـ <code>i</code> وكان مطابقاً لـ <code>T</code>، ينجح التأكيد، وإلا يفشل التأكيد. وعندما ينجح التأكيد، تكون نتيجة تقييمه نسخة من القيمة الديناميكية لـ <code>i</code>. ويمكننا النظر إلى تأكيدات هذا الصنف كمحاولات لفك تغليف القيم.</li>
<li>في حالة كون <code>T</code> نوع واجهة، إذا وُجد النوع الديناميكي لـ <code>i</code> وكان يطبّق <code>T</code>، ينجح التأكيد، وإلا يفشل التأكيد. وعندما ينجح التأكيد، تُغلَّف نسخة من القيمة الديناميكية لـ <code>i</code> في قيمة <code>T</code> وتُستخدم قيمة <code>T</code> كنتيجة تقييم للتأكيد.</li>
</ul>
<p>عندما يفشل تأكيد نوع، تكون نتيجة تقييمه قيمة صفرية من النوع المُؤكَّد.</p>
<p>وفق القواعد الموصوفة أعلاه، إذا كانت القيمة المُؤكَّدة في تأكيد نوع قيمة واجهة nil، فسيفشل التأكيد دائماً.</p>
<p>في معظم الحالات، يُستخدم تأكيد النوع كتعبير ذي قيمة واحدة. لكن عندما يُستخدم تأكيد النوع كتعبير القيمة المصدر الوحيد في إسناد، يمكن أن ينتج قيمة منطقية ثانية اختيارية غير مُنمَّطة ويُنظر إليه كتعبير متعدد القيم. وتشير القيمة المنطقية الثانية الاختيارية غير المُنمَّطة إلى ما إذا كان تأكيد النوع قد نجح.</p>
<p>لاحظ أنه إذا فشل تأكيد نوع وكان تأكيد النوع مستخدماً كتعبير ذي قيمة واحدة (نتيجة bool الثانية الاختيارية غائبة)، فسيحدث panic.</p>
<p>مثال يوضّح كيفية استخدام تأكيدات النوع (الأنواع المُؤكَّدة أنواع غير واجهة):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// سيستنتج المصرِّف نوع 123 كـ int.</span>
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = <span class="hljs-number">123</span>

	<span class="hljs-comment">// الحالة 1:</span>
	n, ok := x.(<span class="hljs-type">int</span>)
	fmt.Println(n, ok) <span class="hljs-comment">// 123 true</span>
	n = x.(<span class="hljs-type">int</span>)
	fmt.Println(n) <span class="hljs-comment">// 123</span>

	<span class="hljs-comment">// الحالة 2:</span>
	a, ok := x.(<span class="hljs-type">float64</span>)
	fmt.Println(a, ok) <span class="hljs-comment">// 0 false</span>

	<span class="hljs-comment">// الحالة 3:</span>
	a = x.(<span class="hljs-type">float64</span>) <span class="hljs-comment">// سيؤدي إلى panic</span>
}
</code></pre>
<p>مثال آخر يوضّح كيفية استخدام تأكيدات النوع (الأنواع المُؤكَّدة أنواع واجهات):</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> Writer <span class="hljs-keyword">interface</span> {
	Write(buf []<span class="hljs-type">byte</span>) (<span class="hljs-type">int</span>, <span class="hljs-type">error</span>)
}

<span class="hljs-keyword">type</span> DummyWriter <span class="hljs-keyword">struct</span>{}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(DummyWriter)</span></span> Write(buf []<span class="hljs-type">byte</span>) (<span class="hljs-type">int</span>, <span class="hljs-type">error</span>) {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(buf), <span class="hljs-literal">nil</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x <span class="hljs-keyword">interface</span>{} = DummyWriter{}
	<span class="hljs-keyword">var</span> y <span class="hljs-keyword">interface</span>{} = <span class="hljs-string">&quot;abc&quot;</span>
	<span class="hljs-comment">// الآن النوع الديناميكي لـ y هو &quot;string&quot;.</span>
	<span class="hljs-keyword">var</span> w Writer
	<span class="hljs-keyword">var</span> ok <span class="hljs-type">bool</span>

	<span class="hljs-comment">// النوع DummyWriter يطبّق</span>
	<span class="hljs-comment">// كلاً من Writer وinterface{}.</span>
	w, ok = x.(Writer)
	fmt.Println(w, ok) <span class="hljs-comment">// {} true</span>
	x, ok = w.(<span class="hljs-keyword">interface</span>{})
	fmt.Println(x, ok) <span class="hljs-comment">// {} true</span>

	<span class="hljs-comment">// النوع الديناميكي لـ y هو &quot;string&quot;،</span>
	<span class="hljs-comment">// وهو لا يطبّق Writer.</span>
	w, ok = y.(Writer)
	fmt.Println(w, ok) <span class="hljs-comment">// &lt;nil&gt; false</span>
	w = y.(Writer)     <span class="hljs-comment">// سيؤدي إلى panic</span>
}
</code></pre>
<p>في الواقع، بالنسبة إلى قيمة واجهة <code>i</code> نوعها الديناميكي <code>T</code>، فإن استدعاء الطريقة <code>i.m(...)</code> يكافئ استدعاء الطريقة <code>i.(T).m(...)</code>.</p>
<h3 id="كتلة-التحكم-في-سير-التنفيذ-type-switch">كتلة التحكم في سير التنفيذ <code>type-switch</code></h3>
<p>قد تكون صياغة كتلة الشيفرة <code>type-switch</code> أغرب صياغة في Go. ويمكن النظر إليها كنسخة محسّنة من تأكيد النوع. وتشبه كتلة الشيفرة <code>type-switch</code> كتلة الشيفرة <code>switch-case</code> للتحكم في سير التنفيذ من بعض النواحي. وهي تبدو هكذا:</p>
<pre><code class="language-go">
<span class="hljs-keyword">switch</span> aSimpleStatement; v := x.(<span class="hljs-keyword">type</span>) {
<span class="hljs-keyword">case</span> TypeA:
	...
<span class="hljs-keyword">case</span> TypeB, TypeC:
	...
<span class="hljs-keyword">case</span> <span class="hljs-literal">nil</span>:
	...
<span class="hljs-keyword">default</span>:
	...
}
</code></pre>
<p>جزء <code>aSimpleStatement;</code> اختياري في كتلة الشيفرة <code>type-switch</code>. ويجب أن يكون <code>aSimpleStatement</code> <a href="/article/fundamentals/expressions-and-statements#simple-statements">جملة بسيطة</a>. ويجب أن تكون <code>x</code> قيمة واجهة وتُسمّى القيمة المُؤكَّدة. وتُسمّى <code>v</code> نتيجة التأكيد، ويجب أن ترد في صيغة تعريف متغير قصير.</p>
<p>يمكن أن تتبع كل كلمة مفتاحية <code>case</code> في كتلة <code>type-switch</code> معرّف <code>nil</code> المُعلن مسبقاً أو قائمة مفصولة بفواصل تتكوّن من اسم نوع واحد على الأقل وتمثيل حرفي لنوع. ولا يجوز تكرار أي من هذه العناصر (<code>nil</code> وأسماء الأنواع والتمثيلات الحرفية) في كتلة الشيفرة <code>type-switch</code> نفسها.</p>
<p>إذا لم يكن النوع الذي يدل عليه اسم نوع أو تمثيل حرفي يلي كلمة مفتاحية <code>case</code> في كتلة الشيفرة <code>type-switch</code> نوع واجهة، فيجب أن يطبّق نوع الواجهة للقيمة المُؤكَّدة.</p>
<p>إليك مثالاً تُستخدم فيه كتلة شيفرة <code>type-switch</code> للتحكم في سير التنفيذ.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	values := []<span class="hljs-keyword">interface</span>{}{
		<span class="hljs-number">456</span>, <span class="hljs-string">&quot;abc&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-number">0.33</span>, <span class="hljs-type">int32</span>(<span class="hljs-number">789</span>),
		[]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}, <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>{}, <span class="hljs-literal">nil</span>,
	}
	<span class="hljs-keyword">for</span> _, x := <span class="hljs-keyword">range</span> values {
		<span class="hljs-comment">// هنا، تُعرَّف v مرة واحدة، لكنها تدل</span>
		<span class="hljs-comment">// على متغيرات مختلفة في فروع مختلفة.</span>
		<span class="hljs-keyword">switch</span> v := x.(<span class="hljs-keyword">type</span>) {
		<span class="hljs-keyword">case</span> []<span class="hljs-type">int</span>: <span class="hljs-comment">// تمثيل حرفي لنوع</span>
			<span class="hljs-comment">// نوع v هو &quot;[]int&quot; في هذا الفرع.</span>
			fmt.Println(<span class="hljs-string">&quot;int slice:&quot;</span>, v)
		<span class="hljs-keyword">case</span> <span class="hljs-type">string</span>: <span class="hljs-comment">// اسم نوع واحد</span>
			<span class="hljs-comment">// نوع v هو &quot;string&quot; في هذا الفرع.</span>
			fmt.Println(<span class="hljs-string">&quot;string:&quot;</span>, v)
		<span class="hljs-keyword">case</span> <span class="hljs-type">int</span>, <span class="hljs-type">float64</span>, <span class="hljs-type">int32</span>: <span class="hljs-comment">// عدة أسماء أنواع</span>
			<span class="hljs-comment">// نوع v هو &quot;interface{}&quot;،</span>
			<span class="hljs-comment">// مثل x في هذا الفرع.</span>
			fmt.Println(<span class="hljs-string">&quot;number:&quot;</span>, v)
		<span class="hljs-keyword">case</span> <span class="hljs-literal">nil</span>:
			<span class="hljs-comment">// نوع v هو &quot;interface{}&quot;،</span>
			<span class="hljs-comment">// مثل x في هذا الفرع.</span>
			fmt.Println(v)
		<span class="hljs-keyword">default</span>:
			<span class="hljs-comment">// نوع v هو &quot;interface{}&quot;،</span>
			<span class="hljs-comment">// مثل x في هذا الفرع.</span>
			fmt.Println(<span class="hljs-string">&quot;others:&quot;</span>, v)
		}
		<span class="hljs-comment">// لاحظ أن كل متغير تدل عليه v في</span>
		<span class="hljs-comment">// الفروع الثلاثة الأخيرة هو نسخة من x.</span>
	}
}
</code></pre>
<p>الناتج:</p>
<pre><code>
number: 456
string: abc
others: true
number: 0.33
number: 789
int slice: [1 2 3]
others: map[]
&lt;nil&gt;
</code></pre>
<p>المثال أعلاه يكافئ المثال التالي منطقياً:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	values := []<span class="hljs-keyword">interface</span>{}{
		<span class="hljs-number">456</span>, <span class="hljs-string">&quot;abc&quot;</span>, <span class="hljs-literal">true</span>, <span class="hljs-number">0.33</span>, <span class="hljs-type">int32</span>(<span class="hljs-number">789</span>),
		[]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}, <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>{}, <span class="hljs-literal">nil</span>,
	}
	<span class="hljs-keyword">for</span> _, x := <span class="hljs-keyword">range</span> values {
		<span class="hljs-keyword">if</span> v, ok := x.([]<span class="hljs-type">int</span>); ok {
			fmt.Println(<span class="hljs-string">&quot;int slice:&quot;</span>, v)
		} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> v, ok := x.(<span class="hljs-type">string</span>); ok {
			fmt.Println(<span class="hljs-string">&quot;string:&quot;</span>, v)
		} <span class="hljs-keyword">else</span> <span class="hljs-keyword">if</span> x == <span class="hljs-literal">nil</span> {
			v := x
			fmt.Println(v)
		} <span class="hljs-keyword">else</span> {
			_, isInt := x.(<span class="hljs-type">int</span>)
			_, isFloat64 := x.(<span class="hljs-type">float64</span>)
			_, isInt32 := x.(<span class="hljs-type">int32</span>)
			<span class="hljs-keyword">if</span> isInt || isFloat64 || isInt32 {
				v := x
				fmt.Println(<span class="hljs-string">&quot;number:&quot;</span>, v)
			} <span class="hljs-keyword">else</span> {
				v := x
				fmt.Println(<span class="hljs-string">&quot;others:&quot;</span>, v)
			}
		}
	}
}
</code></pre>
<p>تشبه كتل الشيفرة <code>type-switch</code> كتل الشيفرة <code>switch-case</code> في بعض الجوانب.</p>
<ul>
<li>مثل كتل <code>switch-case</code>، لا يمكن أن يوجد في كتلة الشيفرة <code>type-switch</code> أكثر من فرع <code>default</code> واحد.</li>
<li>مثل كتل <code>switch-case</code>، إذا وُجد فرع <code>default</code> في كتلة الشيفرة <code>type-switch</code>، فيمكن أن يكون الفرع الأخير أو الأول أو فرعاً وسطياً.</li>
<li>مثل كتل <code>switch-case</code>، قد لا تحتوي كتلة الشيفرة <code>type-switch</code> على أي فروع، وستُنظر عندئذٍ كعملية لا فعل لها.</li>
</ul>
<p>لكن، خلافاً لكتل الشيفرة <code>switch-case</code>، لا يمكن استخدام جمل <code>fallthrough</code> داخل كتل الفروع في كتلة الشيفرة <code>type-switch</code>.</p>
<h2 id="المزيد-عن-الواجهات-في-go">المزيد عن الواجهات في Go</h2>
<h3 id="المقارنات-التي-تشمل-قيم-الواجهات">المقارنات التي تشمل قيم الواجهات</h3>
<p>هناك حالتان من المقارنات التي تشمل قيم الواجهات:</p>
<ol>
<li>المقارنات بين قيمة غير واجهية وقيمة واجهة.</li>
<li>المقارنات بين قيمتي واجهة.</li>
</ol>
<p>في الحالة الأولى، يجب أن يطبّق نوع القيمة غير الواجهية نوع قيمة الواجهة (لنفترض أنه <code>I</code>)، لذا يمكن تحويل القيمة غير الواجهية إلى قيمة واجهة من <code>I</code> (أو تغليفها فيها). وهذا يعني أن مقارنة بين قيمة غير واجهية وقيمة واجهة يمكن ترجمتها إلى مقارنة بين قيمتي واجهة. لذا سيُشرح أدناه فقط المقارنات بين قيمتي واجهة.</p>
<p>مقارنة قيمتي واجهة هي في الواقع مقارنة نوعيهما الديناميكيين وقيمتيهما الديناميكيتين.</p>
<p>خطوات مقارنة قيمتي واجهة (بالمعامل <code>==</code>):</p>
<ol>
<li>إذا كانت إحدى قيمتي الواجهة قيمة واجهة nil، فنتيجة المقارنة هي ما إذا كانت قيمة الواجهة الأخرى قيمة واجهة nil أيضاً.</li>
<li>إذا كان النوعان الديناميكيان لقيمتي الواجهة نوعين مختلفين، فنتيجة المقارنة هي <code>false</code>.</li>
<li>في حالة كون النوعين الديناميكيين لقيمتي الواجهة النوع نفسه، - إذا كان النوع الديناميكي نفسه <a href="/article/fundamentals/value-conversions-assignments-and-comparisons#comparison-rules">نوعاً غير قابل للمقارنة</a>، فسيحدث panic.</li>
</ol>
<ul>
<li>وإلا، فنتيجة المقارنة هي نتيجة مقارنة القيمتين الديناميكيتين لقيمتي الواجهة.</li>
</ul>
<p>باختصار، تتساوى قيمتا واجهة فقط إذا تحقق أحد الشرطين التاليين.</p>
<ol>
<li>أن تكونا معاً قيمتي واجهة nil.</li>
<li>أن يكون نوعاهما الديناميكيان متطابقين وقابلين للمقارنة، وأن تتساوى قيمتاهما الديناميكيتان.</li>
</ol>
<p>وفقاً لهذه القواعد، قد لا تتساوى قيمتا واجهة تكون قيمتاهما الديناميكيتان <code>nil</code> معاً. مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a, b, c <span class="hljs-keyword">interface</span>{} = <span class="hljs-string">&quot;abc&quot;</span>, <span class="hljs-number">123</span>, <span class="hljs-string">&quot;a&quot;</span>+<span class="hljs-string">&quot;b&quot;</span>+<span class="hljs-string">&quot;c&quot;</span>
	<span class="hljs-comment">// حالة من الخطوة 2.</span>
	fmt.Println(a == b) <span class="hljs-comment">// false</span>
	<span class="hljs-comment">// حالة من الخطوة 3.</span>
	fmt.Println(a == c) <span class="hljs-comment">// true</span>

	<span class="hljs-keyword">var</span> x *<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> y *<span class="hljs-type">bool</span> = <span class="hljs-literal">nil</span>
	<span class="hljs-keyword">var</span> ix, iy <span class="hljs-keyword">interface</span>{} = x, y
	<span class="hljs-keyword">var</span> i <span class="hljs-keyword">interface</span>{} = <span class="hljs-literal">nil</span>
	<span class="hljs-comment">// حالة من الخطوة 2.</span>
	fmt.Println(ix == iy) <span class="hljs-comment">// false</span>
	<span class="hljs-comment">// حالة من الخطوة 1.</span>
	fmt.Println(ix == i) <span class="hljs-comment">// false</span>
	<span class="hljs-comment">// حالة من الخطوة 1.</span>
	fmt.Println(iy == i) <span class="hljs-comment">// false</span>

	<span class="hljs-comment">// []int نوع غير قابل للمقارنة</span>
	<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span> = <span class="hljs-literal">nil</span>
	i = s
	<span class="hljs-comment">// حالة من الخطوة 1.</span>
	fmt.Println(i == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// false</span>
	<span class="hljs-comment">// حالة من الخطوة 3.</span>
	fmt.Println(i == i) <span class="hljs-comment">// سيؤدي إلى panic</span>
}
</code></pre>
<h3 id="البنية-الداخلية-لقيم-الواجهات">البنية الداخلية لقيم الواجهات</h3>
<p>بالنسبة إلى المصرِّف/وقت التشغيل الرسمي لـ Go، تُمثَّل قيم الواجهات الفارغة وقيم الواجهات غير الفارغة ببنييتين داخليتين مختلفتين. يرجى قراءة <a href="/article/fundamentals/value-part#interface-structure">أجزاء القيمة</a> للتفاصيل.</p>
<h3 id="لا-يمكن-تحويل-قيم-t-مباشرة-إلى-i-حتى-لو-كان-النوع-t-يطبق-نوع-الواجهة-i">لا يمكن تحويل قيم <code>[]T</code> مباشرةً إلى <code>[]I</code>، حتى لو كان النوع <code>T</code> يطبّق نوع الواجهة <code>I</code>.</h3>
<p>مثلاً، قد نحتاج أحياناً إلى تحويل قيمة <code>[]string</code> إلى النوع <code>[]interface{}</code>. وخلافاً لبعض اللغات الأخرى، لا توجد طريقة مباشرة لإجراء التحويل. ويجب إجراء التحويل يدوياً في حلقة:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	words := []<span class="hljs-type">string</span>{
		<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;is&quot;</span>, <span class="hljs-string">&quot;a&quot;</span>, <span class="hljs-string">&quot;high&quot;</span>,
		<span class="hljs-string">&quot;efficient&quot;</span>, <span class="hljs-string">&quot;language.&quot;</span>,
	}

	<span class="hljs-comment">// نموذج دالة fmt.Println هو</span>
	<span class="hljs-comment">// func Println(a ...interface{}) (n int, err error).</span>
	<span class="hljs-comment">// لذا لا يمكن تمرير words... إليها كمعطى.</span>

	<span class="hljs-comment">// fmt.Println(words...) // لا تُصرَّف</span>

	<span class="hljs-comment">// حوّل قيمة []string إلى []interface{}.</span>
	iw := <span class="hljs-built_in">make</span>([]<span class="hljs-keyword">interface</span>{}, <span class="hljs-number">0</span>, <span class="hljs-built_in">len</span>(words))
	<span class="hljs-keyword">for</span> _, w := <span class="hljs-keyword">range</span> words {
		iw = <span class="hljs-built_in">append</span>(iw, w)
	}
	fmt.Println(iw...) <span class="hljs-comment">// تُصرَّف بلا مشكلة</span>
}
</code></pre>
<h3 id="كل-طريقة-يحددها-نوع-واجهة-تقابل-دالة-ضمنية">كل طريقة يحدّدها نوع واجهة تقابل دالة ضمنية</h3>
<p>لكل طريقة اسمها <code>m</code> في مجموعة الطرق التي يحدّدها نوع واجهة <code>I</code>، ستعرّف المصرِّفات ضمنياً دالة اسمها <code>I.m</code>، لها وسيط إدخال واحد أكثر من الطريقة <code>m</code>، من النوع <code>I</code>. والوسيط الإضافي هو وسيط الإدخال الأول للدالة <code>I.m</code>. بافتراض أن <code>i</code> قيمة واجهة من <code>I</code>، فإن استدعاء الطريقة <code>i.m(...)</code> يكافئ استدعاء الدالة <code>I.m(i, ...)</code>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">type</span> I <span class="hljs-keyword">interface</span> {
	m(<span class="hljs-type">int</span>)<span class="hljs-type">bool</span>
}

<span class="hljs-keyword">type</span> T <span class="hljs-type">string</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(t T)</span></span> m(n <span class="hljs-type">int</span>) <span class="hljs-type">bool</span> {
	<span class="hljs-keyword">return</span> <span class="hljs-built_in">len</span>(t) &gt; n
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> i I = T(<span class="hljs-string">&quot;gopher&quot;</span>)
	fmt.Println(i.m(<span class="hljs-number">5</span>))                        <span class="hljs-comment">// true</span>
	fmt.Println(I.m(i, <span class="hljs-number">5</span>))                     <span class="hljs-comment">// true</span>
	fmt.Println(<span class="hljs-keyword">interface</span>{m(<span class="hljs-type">int</span>)<span class="hljs-type">bool</span>}.m(i, <span class="hljs-number">5</span>)) <span class="hljs-comment">// true</span>

	<span class="hljs-comment">// الأسطر التالية تُصرَّف بلا مشكلة،</span>
	<span class="hljs-comment">// لكنها ستؤدي إلى panic في وقت التشغيل.</span>
	I(<span class="hljs-literal">nil</span>).m(<span class="hljs-number">5</span>)
	I.m(<span class="hljs-literal">nil</span>, <span class="hljs-number">5</span>)
	<span class="hljs-keyword">interface</span> {m(<span class="hljs-type">int</span>) <span class="hljs-type">bool</span>}.m(<span class="hljs-literal">nil</span>, <span class="hljs-number">5</span>)
}
</code></pre>
`,t={slug:s,group:n,title:a,headings:p,html:l};export{t as default,n as group,p as headings,l as html,s as slug,a as title};
