const s="555-type-constraints-and-parameters",n="generics",a="القيود ووسائط الأنواع",p=[{depth:2,id:"صيغة-الواجهات-المعززة",text:"صيغة الواجهات المعزّزة"},{depth:2,id:"مجموعات-الأنواع-وتنفيذ-الأنواع",text:"مجموعات الأنواع وتنفيذ الأنواع"},{depth:2,id:"المزيد-عن-القيد-comparable-المعرف-مسبقا",text:"المزيد عن القيد comparable المعرّف مسبقاً"},{depth:2,id:"القابل-للمقارنة-مقابل-القابل-للمقارنة-بصرامة",text:"القابل للمقارنة مقابل القابل للمقارنة بصرامة"},{depth:2,id:"تنفيذ-النوع-مقابل-إرضاء-النوع",text:"تنفيذ النوع مقابل إرضاء النوع"},{depth:2,id:"متطلبات-إضافية-لحدود-الاتحاد",text:"متطلبات إضافية لحدود الاتحاد"},{depth:2,id:"قوائم-وسائط-الأنواع",text:"قوائم وسائط الأنواع"},{depth:2,id:"صيغة-القيد-المبسطة",text:"صيغة القيد المبسّطة"},{depth:2,id:"كل-وسيط-نوع-هو-نوع-مسمى-متميز",text:"كل وسيط نوع هو نوع مسمّى متميز"},{depth:2,id:"نطاقات-وسائط-الأنواع",text:"نطاقات وسائط الأنواع"},{depth:2,id:"قيم-الأنواع-الحرفية-المركبة-الأنواع-غير-المسماة-التي-تحتوي-وسائط-أنواع-تدل-على-أنواع-عادية",text:"قيم الأنواع الحرفية المركّبة (الأنواع غير المسمّاة) التي تحتوي وسائط أنواع تدل على أنواع عادية"},{depth:2,id:"المزيد-عن-تعريفات-الأنواع-والدوال-العامة",text:"المزيد عن تعريفات الأنواع والدوال العامة"}],e=`<p>يعني القيد قيد نوع، ويُستخدم لتقييد بعض وسائط الأنواع. يمكننا النظر إلى القيود على أنها أنواع للأنواع.</p>
<p>العلاقة بين القيد ووسيط النوع كالعلاقة بين النوع والقيمة. إذا قلنا إن الأنواع قوالب للقيم (والقيم نسخ من الأنواع)، فإن القيود قوالب للأنواع (والأنواع نسخ من القيود).</p>
<p>وسيط النوع هو نوع يُعرَّف في قائمة وسائط الأنواع ويمكن استخدامه في مواصفة نوع عام أو تعريف دالة/طريقة عامة. كل وسيط نوع هو نوع مسمّى متميز.</p>
<p>ستُشرح قوائم وسائط الأنواع بالتفصيل في قسم لاحق.</p>
<p>كما ذُكر في الفصل السابق، قيود الأنواع هي في الحقيقة <a href="/article/fundamentals/interface">أنواع واجهات</a>. ولكي تصبح أنواع الواجهات قادرة على أداء دور القيد، عزّزت Go 1.18 تعبيرية أنواع الواجهات بدعم عدة صيغ جديدة.</p>
<h2 id="صيغة-الواجهات-المعززة">صيغة الواجهات المعزّزة</h2>
<p>أُدخلت بعض الصيغ الجديدة إلى Go لجعل استخدام أنواع الواجهات كقيود ممكناً.</p>
<ul>
<li>صيغة ‏~T، حيث T قيمة حرفية لنوع أو اسم نوع. يجب أن يدل T على نوع غير واجهة يكون نوعه الكامن هو نفسه
(لذا لا يجوز أن يكون T وسيط نوع، وهو ما سيُشرح أدناه).
تدل هذه الصيغة على مجموعة أنواع تضم كل الأنواع التي نوعها الكامن هو T .
تُسمى صيغة ‏~T صيغة التلدة أو تلدة النوع في هذا الكتاب
(وتُسمى في مواضع أخرى الحد الكامن ونوع التقريب).</li>
<li>صيغة T1 | T2 | ... | Tn، وتُسمى اتحاد الحدود (أو اتحاد الأنواع/الحدود في هذا الكتاب).
يجب أن يكون كل حد Tx صيغة تلدة، أو قيمة حرفية لنوع، أو اسم نوع،
ولا يجوز أن يدل على وسيط نوع.
هناك بعض المتطلبات لحدود الاتحاد.
ستُوصف هذه المتطلبات في قسم أدناه.</li>
</ul>
<p>لاحظ أن القيمة الحرفية للنوع تدل دائماً على نوع غير مسمّى، بينما قد يدل اسم النوع على نوع مسمّى أو نوع غير مسمّى.</p>
<p>بعض الأمثلة القانونية للصيغ الجديدة:</p>
<pre><code class="language-go"><span class="hljs-comment">// صيغ التلدة</span>
~<span class="hljs-type">int</span>
~[]<span class="hljs-type">byte</span>
~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>
~<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{}
~<span class="hljs-keyword">struct</span>{x <span class="hljs-type">int</span>}

<span class="hljs-comment">// اتحادات الحدود</span>
<span class="hljs-type">uint8</span> | <span class="hljs-type">uint16</span> | <span class="hljs-type">uint32</span> | <span class="hljs-type">uint64</span>
~[]<span class="hljs-type">byte</span> | ~<span class="hljs-type">string</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span> | []<span class="hljs-type">int</span> | [<span class="hljs-number">16</span>]<span class="hljs-type">int</span> | any
<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{} | ~<span class="hljs-keyword">struct</span>{x <span class="hljs-type">int</span>}
</code></pre>
<p>نعلم أنه قبل Go 1.18، كان يمكن لنوع الواجهة أن يضمّن</p>
<ul>
<li>عدداً اعتباطياً من مواصفات الطرق (عناصر الطرق، وهي أحد صنفي عناصر الواجهة)؛</li>
<li>عدداً اعتباطياً من أسماء الأنواع (عناصر الأنواع، وهي الصنف الآخر من عناصر الواجهة)،
لكن يجب أن تدل أسماء الأنواع على أنواع واجهات.</li>
</ul>
<p>خفّفت Go 1.18 قيود عناصر الأنواع، بحيث يمكن الآن لنوع الواجهة أن يضمّن عناصر الأنواع التالية:</p>
<ul>
<li>أي قيم حرفية للأنواع أو أسماء أنواع، سواء دلت على أنواع واجهات أم لا، لكن يجب ألا تدل على وسائط أنواع.</li>
<li>صيغ التلدة.</li>
<li>اتحادات الحدود.</li>
</ul>
<p>ترتيب عناصر الواجهة المضمَّنة في نوع واجهة ليس مهماً.</p>
<p>يعرض مقتطف الشيفرة التالي بعض تعريفات أنواع الواجهات، وفيها لا تكون قيم الواجهات الحرفية في تعريفَي <code>N</code> و<code>O</code> قانونية إلا بدءاً من Go 1.18.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> L <span class="hljs-keyword">interface</span> {
	Run() <span class="hljs-type">error</span>
	Stop()
}

<span class="hljs-keyword">type</span> M <span class="hljs-keyword">interface</span> {
	L
	Step() <span class="hljs-type">error</span>
}

<span class="hljs-keyword">type</span> N <span class="hljs-keyword">interface</span> {
	M
	<span class="hljs-keyword">interface</span>{ Resume() }
	~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
	~[]<span class="hljs-type">byte</span> | <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> O <span class="hljs-keyword">interface</span> {
	Pause()
	N
	<span class="hljs-type">string</span>
	<span class="hljs-type">int64</span> | ~<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span> | any
}
</code></pre>
<p>تضمين نوع واجهة في آخر مكافئ لتوسيع عناصر الأول (توسيعاً متكرراً) في الثاني. في المثال أعلاه، تعريفات <code>M</code> و<code>N</code> و<code>O</code> مكافئة للتعريفات التالية:</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> M <span class="hljs-keyword">interface</span> {
	Run() <span class="hljs-type">error</span>
	Stop()
	Step() <span class="hljs-type">error</span>
}

<span class="hljs-keyword">type</span> N <span class="hljs-keyword">interface</span> {
	Run() <span class="hljs-type">error</span>
	Stop()
	Step() <span class="hljs-type">error</span>
	Resume()
	~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
	~[]<span class="hljs-type">byte</span> | <span class="hljs-type">string</span>
}

<span class="hljs-keyword">type</span> O <span class="hljs-keyword">interface</span> {
	Run() <span class="hljs-type">error</span>
	Stop()
	Step() <span class="hljs-type">error</span>
	Pause()
	Resume()
	~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
	~[]<span class="hljs-type">byte</span> | <span class="hljs-type">string</span>
	<span class="hljs-type">string</span>
	<span class="hljs-type">int64</span> | ~<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span> | any
}
</code></pre>
<p>يمكننا النظر إلى قيمة حرفية نوع أو اسم نوع أو صيغة تلدة منفردة على أنها اتحاد حدود بحد واحد فقط. ببساطة، منذ Go 1.18، يمكن لنوع الواجهة أن يحدد بعض الطرق ويضمّن بعض اتحادات الحدود.</p>
<p>يُسمى نوع الواجهة الخالي من أي عناصر مضمَّنة واجهة فارغة. مثلاً، يدل الاسم المستعار للنوع <code>any</code> المعرّف مسبقاً على نوع واجهة فارغة.</p>
<h2 id="مجموعات-الأنواع-وتنفيذ-الأنواع">مجموعات الأنواع وتنفيذ الأنواع</h2>
<p>قبل Go 1.18، كان نوع الواجهة يُعرَّف بأنه مجموعة طرق. منذ Go 1.18، يُعرَّف نوع الواجهة بأنه مجموعة أنواع. تتألف مجموعة الأنواع من أنواع غير واجهات فقط.</p>
<p>في الواقع، كل حد نوع يعرّف مجموعة طرق. تتبع حسابات مجموعات الأنواع القواعد التالية:</p>
<ul>
<li>مجموعة الأنواع لقيمة حرفية لنوع غير واجهة أو اسم نوع غير واجهة تحتوي فقط على النوع الذي تدل عليه القيمة الحرفية أو اسم النوع.</li>
<li>كما ذُكر للتو أعلاه، مجموعة الأنواع لصيغة التلدة ~T هي مجموعة الأنواع التي أنواعها الكامنة هي T . نظرياً، هذه مجموعة لا نهائية.</li>
<li>مجموعة الأنواع لمواصفة طريقة هي مجموعة الأنواع غير الواجهية التي تتضمن مجموعات طرقها مواصفة الطريقة.
نظرياً، هذه مجموعة لا نهائية.</li>
<li>مجموعة الأنواع لواجهة فارغة (مثل <code>any</code> المعرّفة مسبقاً) هي مجموعة كل الأنواع غير الواجهية.
نظرياً، هذه مجموعة لا نهائية.</li>
<li>مجموعة الأنواع لاتحاد الحدود T1 | T2 | ... | Tn هي اتحاد مجموعات الأنواع للحدود.</li>
<li>مجموعة الأنواع لواجهة غير فارغة هي تقاطع مجموعات الأنواع لعناصر الواجهة.</li>
</ul>
<p>وفق المواصفة الحالية، يكون قيدان غير مسمّيين متكافئين إذا تساوت مجموعتاهما من الأنواع.</p>
<p>بالنظر إلى الأنواع المعرّفة في مقتطف الشيفرة التالي، تُوصف مجموعة الأنواع لكل نوع واجهة في التعليق السابق لذلك النوع.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Bytes []<span class="hljs-type">byte</span>  <span class="hljs-comment">// النوع الكامن هو []byte</span>
<span class="hljs-keyword">type</span> Letters Bytes <span class="hljs-comment">// النوع الكامن هو []byte</span>
<span class="hljs-keyword">type</span> Blank <span class="hljs-keyword">struct</span>{}
<span class="hljs-keyword">type</span> MyString <span class="hljs-type">string</span> <span class="hljs-comment">// النوع الكامن هو string</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(MyString)</span></span> M() {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(Bytes)</span></span> M() {}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(Blank)</span></span> M() {}

<span class="hljs-comment">// مجموعة الأنواع لـ P تحتوي نوعاً واحداً فقط:</span>
<span class="hljs-comment">// []byte.</span>
<span class="hljs-keyword">type</span> P <span class="hljs-keyword">interface</span> {[]<span class="hljs-type">byte</span>}

<span class="hljs-comment">// مجموعة الأنواع لـ Q تحتوي</span>
<span class="hljs-comment">// []byte وBytes وLetters.</span>
<span class="hljs-keyword">type</span> Q <span class="hljs-keyword">interface</span> {~[]<span class="hljs-type">byte</span>}

<span class="hljs-comment">// مجموعة الأنواع لـ R تحتوي نوعين فقط:</span>
<span class="hljs-comment">// []byte وstring.</span>
<span class="hljs-keyword">type</span> R <span class="hljs-keyword">interface</span> {[]<span class="hljs-type">byte</span> | <span class="hljs-type">string</span>}

<span class="hljs-comment">// مجموعة الأنواع لـ S فارغة.</span>
<span class="hljs-keyword">type</span> S <span class="hljs-keyword">interface</span> {R; M()}

<span class="hljs-comment">// مجموعة الأنواع لـ T تحتوي:</span>
<span class="hljs-comment">// []byte وBytes وLetters وstring وMyString.</span>
<span class="hljs-keyword">type</span> T <span class="hljs-keyword">interface</span> {~[]<span class="hljs-type">byte</span> | ~<span class="hljs-type">string</span>}

<span class="hljs-comment">// مجموعة الأنواع لـ U تحتوي:</span>
<span class="hljs-comment">// MyString وBytes وBlank.</span>
<span class="hljs-keyword">type</span> U <span class="hljs-keyword">interface</span> {M()}

<span class="hljs-comment">// V &lt;=&gt; P</span>
<span class="hljs-keyword">type</span> V <span class="hljs-keyword">interface</span> {[]<span class="hljs-type">byte</span>; any}

<span class="hljs-comment">// مجموعة الأنواع لـ W تحتوي:</span>
<span class="hljs-comment">// Bytes وMyString.</span>
<span class="hljs-keyword">type</span> W <span class="hljs-keyword">interface</span> {T; U}

<span class="hljs-comment">// Z &lt;=&gt; any. Z واجهة فارغة. مجموعتها</span>
<span class="hljs-comment">// من الأنواع تحتوي كل الأنواع غير الواجهية.</span>
<span class="hljs-keyword">type</span> Z <span class="hljs-keyword">interface</span> {~[]<span class="hljs-type">byte</span> | ~<span class="hljs-type">string</span> | any}
</code></pre>
<p>يرجى ملاحظة أن عناصر الواجهة تُفصل بفاصلة منقوطة (<code>;</code>)، إما صراحةً أو ضمناً (<a href="/article/fundamentals/line-break-rules">يدرج المصرِّفون بعض الفواصل المنقوطة الناقصة حسب الحاجة أثناء التصريف</a>). قيم الواجهات الحرفية التالية متكافئة، وكلها تدل على نوع واجهة غير مسمّى مجموعته من الأنواع فارغة. نوع الواجهة غير المسمّى هذا والنوع الكامن للنوع <code>S</code> المعروض في مقتطف الشيفرة أعلاه متماثلان فعلاً.</p>
<pre><code class="language-go"><span class="hljs-keyword">interface</span> {~<span class="hljs-type">string</span>; <span class="hljs-type">string</span>; M();}
<span class="hljs-keyword">interface</span> {~<span class="hljs-type">string</span>; <span class="hljs-type">string</span>; M()}
<span class="hljs-keyword">interface</span> {
	~<span class="hljs-type">string</span>
	<span class="hljs-type">string</span>
	M()
}
</code></pre>
<p>إذا كانت مجموعة الأنواع للنوع <code>X</code> مجموعة فرعية من نوع الواجهة <code>Y</code>، نقول إن <code>X</code> ينفّذ <code>Y</code>. هنا، قد يكون <code>X</code> نوع واجهة أو نوعاً غير واجهة.</p>
<p>لأن مجموعة الأنواع لنوع واجهة فارغة مجموعة شاملة لمجموعات الأنواع لأي أنواع، فإن كل الأنواع تنفّذ نوع واجهة فارغة. ومن جهة أخرى، لأن مجموعة الأنواع الفارغة مجموعة فرعية من أي مجموعات أنواع، فإن نوع واجهة مجموعته من الأنواع فارغة ينفّذ أي نوع واجهة.</p>
<p>خُذ الأنواع المعرّفة أعلاه مثالاً،</p>
<ul>
<li>نوع الواجهة S، الذي مجموعته من الأنواع فارغة، ينفّذ كل أنواع الواجهات.</li>
<li>كل الأنواع تنفّذ نوع الواجهة Z، وهو في الواقع نوع واجهة فارغة.</li>
</ul>
<p>تُسمى قائمة الطرق التي يحددها نوع واجهة مجموعة طرق نوع الواجهة. إذا كان نوع الواجهة <code>X</code> ينفّذ نوع واجهة آخر <code>Y</code>، فيجب أن تكون مجموعة طرق <code>X</code> مجموعة شاملة لـ <code>Y</code>.</p>
<p>تُسمى أنواع الواجهات التي يمكن تعريف مجموعات أنواعها كلياً بواسطة مجموعة طرق (قد تكون فارغة) أنواع الواجهات الأساسية. قبل 1.18، كانت Go تدعم أنواع الواجهات الأساسية فقط. يمكن استخدام الواجهات الأساسية كنوعي قيم أو كقيود أنواع، أما الواجهات غير الأساسية فلا يمكن استخدامها إلا كقيود أنواع (حتى Go 1.25).</p>
<p>خُذ الأنواع المعرّفة أعلاه مثالاً،، <code>L</code> و<code>M</code> و<code>U</code> و<code>Z</code> و<code>any</code> أنواع أساسية.</p>
<p>في الشيفرة التالية، يُصرَّف سطرا تعريف <code>x</code> و<code>y</code> بنجاح، لكن سطر تعريف <code>z</code> يفشل في التصريف.</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> x any
<span class="hljs-keyword">var</span> y <span class="hljs-keyword">interface</span> {M()}

<span class="hljs-comment">// خطأ: الواجهة تحتوي قيود أنواع</span>
<span class="hljs-keyword">var</span> z <span class="hljs-keyword">interface</span> {~[]<span class="hljs-type">byte</span>}
</code></pre>
<p>لم يتضح بعد ما إذا كانت أنواع الواجهات غير الأساسية ستُدعم كنوعي قيم في إصدارات Go المستقبلية أم لا.</p>
<p>لاحظ أنه قبل سلسلة أدوات Go 1.19، لم تكن الأسماء المستعارة لأنواع الواجهات غير الأساسية مدعومة. تعريفات الأسماء المستعارة التالية <a href="https://github.com/golang/go/issues/51616">لا تكون قانونية إلا بدءاً من سلسلة أدوات Go 1.19</a>.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> C[T any] <span class="hljs-keyword">interface</span>{~<span class="hljs-type">int</span>; M() T}
<span class="hljs-keyword">type</span> C1 = C[<span class="hljs-type">bool</span>]
<span class="hljs-keyword">type</span> C2 = comparable
<span class="hljs-keyword">type</span> C3 = <span class="hljs-keyword">interface</span> {~[]<span class="hljs-type">byte</span> | ~<span class="hljs-type">string</span>}
</code></pre>
<h2 id="المزيد-عن-القيد-comparable-المعرف-مسبقا">المزيد عن القيد <code>comparable</code> المعرّف مسبقاً</h2>
<p>كما ذُكر سابقاً، إلى جانب <code>any</code>، قدّمت Go 1.18 معرّفاً جديداً آخر معرّفاً مسبقاً هو <code>comparable</code>، ويدل على نوع واجهة تتألف مجموعته من الطرق من كل الأنواع (غير الواجهية) القابلة للمقارنة بصرامة (سيُشرح «القابل للمقارنة بصرامة» في القسم التالي).</p>
<p>يمكن تضمين نوع الواجهة <code>comparable</code> في أنواع واجهات أخرى لاستبعاد الأنواع غير القابلة للمقارنة بصرامة من مجموعاتها من الأنواع. مثلاً، مجموعة الأنواع للقيد <code>C</code> المعرّف أدناه تحتوي نوعاً واحداً فقط: <code>string</code>، لأن الأنواع الأخرى في الاتحاد إما <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">غير قابلة للمقارنة</a> (الأنواع الثلاثة الأولى) وإما غير <a href="#strictly-comparable">قابلة للمقارنة بصرامة</a> (النوع الأخير).</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> C <span class="hljs-keyword">interface</span> {
	comparable
	[]<span class="hljs-type">byte</span> | <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> | <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span> | <span class="hljs-type">string</span> | [<span class="hljs-number">2</span>]any
}
</code></pre>
<p><em>(ملاحظة: فشلت بعض الإصدارات الأقدم من سلسلتي أدوات Go 1.18 و1.19 في استبعاد <code>[2]any</code> من مجموعة الأنواع للقيد <code>C</code>. أُصلح الخطأ في إصدارات أحدث من سلسلتي أدوات Go 1.18 و1.19.)</em></p>
<p>حالياً (Go 1.25)، تُعالَج واجهة <code>comparable</code> كنوع واجهة غير أساسي. لذا لا يمكن الآن استخدامها إلا كقيد لوسائط الأنواع، وليس كنوع قيم. الشيفرة التالية غير قانونية:</p>
<pre><code class="language-go"><span class="hljs-keyword">var</span> x comparable = <span class="hljs-number">123</span>
</code></pre>
<p>من الواضح أن مجموعة الأنواع لواجهة <code>comparable</code> مجموعة فرعية من مجموعة الأنواع لواجهة <code>any</code>، لذا ينفّذ <code>comparable</code> بلا شك واجهة <code>any</code>، والعكس غير صحيح.</p>
<h2 id="القابل-للمقارنة-مقابل-القابل-للمقارنة-بصرامة">القابل للمقارنة مقابل القابل للمقارنة بصرامة</h2>
<p>نعلم أنه رغم أن أنواع الواجهات قابلة للمقارنة، فإن مقارنة قيمتين من نوع واجهة ستؤدي إلى panic في وقت التشغيل إذا كان النوعان الديناميكيان لقيمتي الواجهة متماثلين وكان النوع الديناميكي المتماثل غير قابل للمقارنة. وقد تؤدي مقارنة قيم من أنواع بنى أو مصفوفات تحتوي مكوّنات واجهات إلى panic أيضاً.</p>
<p>مثلاً، ستؤدي أي من المقارنات المعروضة في دالة <code>main</code> إلى panic في وقت التشغيل.</p>
<pre><code class="language-go"><span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> m any = <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>{}
<span class="hljs-keyword">var</span> a = [<span class="hljs-number">2</span>]any{<span class="hljs-number">1</span>, <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span>{}}
<span class="hljs-keyword">var</span> s = <span class="hljs-keyword">struct</span>{x any}{x: m}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_ = m == m
	_ = a == a
	_ = s == s
}
</code></pre>
<p>قُدّم مفهوم «القابل للمقارنة بصرامة» في Go 1.20. مقارنة قيم من نوع قابل للمقارنة بصرامة مضمونة بلا panic في وقت التشغيل. يكون النوع العادي قابلاً للمقارنة بصرامة إذا كان قابلاً للمقارنة ولم يكن نوع واجهة ولا مركّباً من أنواع واجهات.</p>
<p>أنواع القيم التالية غير قابلة للمقارنة بصرامة:</p>
<ul>
<li>أنواع الواجهات (الأساسية).</li>
<li>أنواع البنى التي تحتوي حقولها واجهات.</li>
<li>أنواع المصفوفات التي تحتوي عناصرها واجهات.</li>
<li>وسائط الأنواع التي تحتوي مجموعتها من الأنواع نوعاً واحداً على الأقل من الحالتين أعلاه (البنى والمصفوفات).</li>
</ul>
<p>في المثال أعلاه، الأنواع <code>any</code> و<code>[2]any</code> و<code>struct{x any}</code> كلها قابلة للمقارنة لكنها غير قابلة للمقارنة بصرامة.</p>
<p>كما ذُكر في القسم الأخير، كل الأنواع في مجموعة الأنواع لواجهة <code>comparable</code> المعرّفة مسبقاً قابلة للمقارنة بصرامة.</p>
<h2 id="تنفيذ-النوع-مقابل-إرضاء-النوع">تنفيذ النوع مقابل إرضاء النوع</h2>
<p>قبل Go 1.20، كان المصطلحان يُستخدمان بالتبادل. بعبارة أخرى، كان الوصفان التاليان متكافئين قبل Go 1.20:</p>
<ul>
<li>النوع X ينفّذ نوع الواجهة Y .</li>
<li>النوع X يُرضي نوع الواجهة Y .</li>
</ul>
<p>قبل Go 1.20، كانا يعنيان معاً أن مجموعة الأنواع للنوع <code>X</code> مجموعة فرعية من نوع الواجهة <code>Y</code>. لذا، قبل Go 1.20، إذا كان النوع <code>X</code> ينفّذ نوع الواجهة <code>Y</code>، فيجب أن يُرضي <code>Y</code> أيضاً؛ والعكس صحيح.</p>
<p>منذ Go 1.20، بقي معنى تنفيذ النوع كما هو. لكن قد يُرضي نوع قيمة عادي <code>X</code> أحياناً نوع واجهة <code>Y</code> حتى إن لم ينفّذ <code>Y</code>. بعبارة أخرى، منذ Go 1.20، إذا كان نوع قيمة عادي <code>X</code> ينفّذ نوع الواجهة <code>Y</code>، فيجب أن يُرضي <code>Y</code> أيضاً؛ لكن العكس غير صحيح.</p>
<p>وبشكل محدد، منذ Go 1.20، إذا كان نوع قيمة عادي قابل للمقارنة <code>X</code> غير قابل للمقارنة بصرامة ولا ينفّذ قيد نوع <code>Y</code>، لكن يمكن كتابة النوع الكامن لـ <code>Y</code> بالصيغة <code>interface{ comparable; E }</code>، حيث <code>E</code> نوع واجهة أساسي والنوع العادي <code>X</code> ينفّذ <code>E</code>، فإن <code>X</code> يُرضي <code>Y</code> أيضاً.</p>
<p>مثلاً، من المؤكد أن النوع <code>any</code> لا ينفّذ قيد النوع <code>comparable</code>. لكن عندما يُستخدم كنوع قيمة عادي، فإنه يُرضي <code>comparable</code>. لأن النوع الكامن لـ <code>comparable</code> يمكن كتابته بالصيغة <code>interface{ comparable; any }</code> والنوع <code>any</code> ينفّذ <code>any</code>.</p>
<p>في الشيفرة التالية، يُرضي النوعان <code>*A</code> و<code>*B</code> (لكنهما لا ينفّذان) نوع الواجهة <code>C</code>. لأن <code>C</code> يمكن كتابته بالصيغة <code>interface{ comparable; interface{ M() } }</code> وكل من <code>*A</code> و<code>*B</code> ينفّذ <code>interface{ M() }</code>.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> A [<span class="hljs-number">2</span>]any

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(a *A)</span></span> M() {}

<span class="hljs-keyword">type</span> B <span class="hljs-keyword">struct</span>{
	A
	x any
}

<span class="hljs-keyword">type</span> C <span class="hljs-keyword">interface</span> {
	comparable
	M()
}
</code></pre>
<p>حتى Go 1.25، يُستخدم إرضاء الأنواع للتحقق مما إذا كان نوع قيمة عادي يمكن استخدامه كمعطى نوع في تجسيد نوع/دالة عامة أم لا. يرجى قراءة الفصل التالي للتفاصيل.</p>
<h2 id="متطلبات-إضافية-لحدود-الاتحاد">متطلبات إضافية لحدود الاتحاد</h2>
<p>ذُكر أعلاه أن حد الاتحاد لا يجوز أن يكون وسيط نوع. هناك متطلبان آخران لحدود الاتحاد.</p>
<p>الأول متطلب خاص بالتنفيذ: لا يمكن لاتحاد حدود يضم أكثر من حد واحد أن يحتوي المعرّف <code>comparable</code> المعرّف مسبقاً أو واجهات لها طرق. مثلاً، اتحادا الحدود التاليان غير قانونيين معاً (حتى سلسلة أدوات Go 1.25):</p>
<pre><code class="language-go">[]<span class="hljs-type">byte</span> | comparable
<span class="hljs-type">string</span> | <span class="hljs-type">error</span>
</code></pre>
<p>لتبسيط الأوصاف، سينظر هذا الكتاب إلى نوع الواجهة <code>comparable</code> المعرّف مسبقاً على أنه نوع واجهة له طريقة (لكنه لن يعتبره نوع واجهة أساسي).</p>
<p>المتطلب (القيد) الآخر هو أن مجموعات الأنواع لكل حدود الأنواع غير الواجهية في اتحاد الحدود يجب ألا تتقاطع. مثلاً، في مقتطف الشيفرة التالي، يفشل اتحادا الحدود في التعريف الأول في التصريف، لكن الأخيرين يُصرَّفان بنجاح.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> _ <span class="hljs-keyword">interface</span> {
	<span class="hljs-type">int</span> | ~<span class="hljs-type">int</span> <span class="hljs-comment">// خطأ</span>
}

<span class="hljs-keyword">type</span> _ <span class="hljs-keyword">interface</span> {
	<span class="hljs-keyword">interface</span>{<span class="hljs-type">int</span>} | <span class="hljs-keyword">interface</span>{~<span class="hljs-type">int</span>} <span class="hljs-comment">// حسن</span>
}

<span class="hljs-keyword">type</span> _ <span class="hljs-keyword">interface</span> {
	<span class="hljs-type">int</span> | <span class="hljs-keyword">interface</span>{~<span class="hljs-type">int</span>} <span class="hljs-comment">// حسن</span>
}
</code></pre>
<p>اتحادات الحدود الثلاثة في مقتطف الشيفرة أعلاه متكافئة منطقياً، ما يعني أن هذا القيد ليس معقولاً جداً. لذا قد يُزال في إصدارات Go اللاحقة، أو يصبح أكثر صرامة لإبطال التحايل.</p>
<h2 id="قوائم-وسائط-الأنواع">قوائم وسائط الأنواع</h2>
<p>من الأمثلة المعروضة في الفصل الأخير، نعلم أن قوائم وسائط الأنواع تُستخدم في مواصفات الأنواع العامة، وتعريفات الطرق لأنواع أساسية عامة، وتعريفات الدوال العامة.</p>
<p>تحتوي قائمة وسائط الأنواع على تعريف واحد على الأقل لوسيط نوع وتُحاط بأقواس مربعة. يتألف كل تعريف وسيط من جزء اسم وجزء قيد (يمكننا اعتبار القيود ضمنية في تعريفات الطرق لأنواع أساسية عامة). يمثل الاسم وسيط نوع مقيّداً بالقيد. تُفصل تعريفات الوسائط بفواصل في قائمة وسائط الأنواع.</p>
<p>في قائمة وسائط الأنواع، يجب أن تكون أسماء كل وسائط الأنواع موجودة. وقد تكون المعرّف الفارغ <code>_</code> (ويُسمى الاسم الفارغ). يجب أن تكون كل الأسماء غير الفارغة في قائمة وسائط الأنواع فريدة.</p>
<p>على غرار قوائم وسائط القيم، إذا تطابقت قيود بعض تعريفات وسائط الأنواع المتتالية في قائمة وسائط الأنواع، فيمكن لتعريفات وسائط الأنواع هذه أن تتشارك جزء قيد مشتركاً في القائمة. مثلاً، قائمتا وسائط الأنواع التاليتان متكافئتان.</p>
<pre><code class="language-go">[A any, B any, X comparable, _ comparable]
[A, B any, X, _ comparable]
</code></pre>
<p>على غرار قوائم وسائط القيم، إذا كان الرمز <code>]</code> الأيمن في قائمة وسائط الأنواع وآخر قيد في القائمة على السطر نفسه، فيسمح بإدراج فاصلة اختيارية بينهما. <a href="/article/fundamentals/line-break-rules#commas">الفاصلة مطلوبة</a> إذا لم يكونا على السطر نفسه.</p>
<p>مثلاً، في الشيفرة التالية، الأسطر في البداية قانونية والأسطر في النهاية غير قانونية.</p>
<pre><code class="language-go"><span class="hljs-comment">// قانونية:</span>
[T <span class="hljs-keyword">interface</span>{~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>}]
[T <span class="hljs-keyword">interface</span>{~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>},]
[T <span class="hljs-keyword">interface</span>{~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>},
]
[A, B any, _, _ comparable]
[A, B any, _, _ comparable,]
[A, B any, _, _ comparable,
]
[A, B any,
_, _ comparable]

<span class="hljs-comment">// غير قانونية:</span>
[A, B any, _, _ comparable
]
[T <span class="hljs-keyword">interface</span>{~<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">string</span>}
]
</code></pre>
<p>وسائط الأنواع المتغيرة غير مدعومة.</p>
<p>لتبسيط الأوصاف، تُسمى مجموعة الأنواع الخاصة بقيد وسيط النوع أيضاً مجموعة الأنواع لوسيط النوع ومجموعة الأنواع لقيمة وسيط النوع في هذا الكتاب.</p>
<h2 id="صيغة-القيد-المبسطة">صيغة القيد المبسّطة</h2>
<p>في قائمة وسائط الأنواع، إذا كان القيد يحتوي عنصراً واحداً فقط وكان ذلك العنصر عنصر نوع، فيمكن حذف <code>interface{}</code> المحيطة به للتسهيل. مثلاً، قائمتا وسائط الأنواع التاليتان متكافئتان.</p>
<pre><code class="language-go">[X <span class="hljs-keyword">interface</span>{<span class="hljs-type">string</span>|[]<span class="hljs-type">byte</span>}, Y <span class="hljs-keyword">interface</span>{~<span class="hljs-type">int</span>}]
[X <span class="hljs-type">string</span>|[]<span class="hljs-type">byte</span>, Y ~<span class="hljs-type">int</span>]
</code></pre>
<p>تجعل صيغ القيد المبسّطة الشيفرة تبدو أنظف بكثير. وفي معظم الحالات، لا تسبب أي مشكلات. لكنها قد تسبب التباسات في التحليل النحوي في بعض الحالات الخاصة. وعلى وجه الخصوص، قد تنشأ التباسات في التحليل النحوي عندما تعلن قائمة وسائط الأنواع في مواصفة نوع عام عن وسيط نوع واحد يكون قيده بصيغة مبسّطة ويبدأ بـ <code>*</code> أو <code>(</code>.</p>
<p>مثلاً، هل تعرّف الشيفرة التالية نوعاً عاماً؟</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> G[T *<span class="hljs-type">int</span>] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>يعتمد ذلك على ما يدل عليه المعرّف <code>int</code>. إذا كان يدل على نوع (وهو محتمل جداً، لكن ليس مؤكداً)، فينبغي للمصرِّفين اعتبار الشيفرة تعرّف نوعاً عاماً. وإذا كان يدل على ثابت (وهو محتمل)، فسيعالج المصرِّفون <code>T *int</code> كتعبير ضرب ويعتبرون الشيفرة تعرّف نوع مصفوفة عادياً.</p>
<p>من الممكن للمصرِّفين التمييز بين ما يدل عليه المعرّف <code>int</code>، لكن تحقيق ذلك له بعض التكاليف. ولتجنب التكاليف، يعالج المصرِّفون المعرّف <code>int</code> دائماً كتعبير قيمة ويعتبرون التعريف أعلاه تعريف نوع مصفوفة عادي. لذا سيفشل سطر التعريف أعلاه في التصريف إذا لم يكن <code>T</code> أو <code>int</code> يدلان على ثوابت صحيحة.</p>
<p>إذاً كيف تعرّف نوعاً عاماً بوسيط نوع واحد يكون <code>*int</code> قيده؟ هناك طريقتان لتحقيق ذلك:</p>
<ol>
<li>استخدام صيغة القيد الكاملة، أو</li>
<li>إتباع صيغة القيد المبسّطة بفاصلة.</li>
</ol>
<p>تُعرض الطريقتان في مقتطف الشيفرة التالي:</p>
<pre><code class="language-go"><span class="hljs-comment">// افترض أن int نوع معرّف مسبقاً.</span>
<span class="hljs-keyword">type</span> G[T <span class="hljs-keyword">interface</span>{*<span class="hljs-type">int</span>}] <span class="hljs-keyword">struct</span>{}
<span class="hljs-keyword">type</span> G[T *<span class="hljs-type">int</span>,] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>الطريقتان المعروضتان أعلاه مفيدتان أيضاً لبعض الحالات الخاصة الأخرى التي قد تسبب التباسات في التحليل النحوي أيضاً. مثلاً،</p>
<pre><code class="language-go"><span class="hljs-comment">// قد تكون PA متغير مؤشر مصفوفة، أو اسم نوع.</span>
<span class="hljs-comment">// لا يعالجها المصرِّفون كاسم نوع.</span>
<span class="hljs-keyword">type</span> K[<span class="hljs-built_in">cap</span> (*PA)] <span class="hljs-keyword">struct</span>{}

<span class="hljs-comment">// قد تكون S ثابت نصي، أو اسم نوع.</span>
<span class="hljs-comment">// لا يعالجها المصرِّفون كاسم نوع.</span>
<span class="hljs-keyword">type</span> L[<span class="hljs-built_in">len</span> (S)] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>فيما يلي حالة أخرى قد تسبب التباساً في التحليل النحوي.</p>
<pre><code class="language-go"><span class="hljs-comment">// قد تكون T وint وbool ثلاثة ثوابت صحيحة،</span>
<span class="hljs-comment">// أو يكون int وbool نوعين معرّفين مسبقاً.</span>
<span class="hljs-keyword">type</span> C5[T *<span class="hljs-type">int</span>|<span class="hljs-type">bool</span>] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>ينبغي إدراج فاصلة بعد القيد المفترض <code>*int|bool</code> لإزالة الالتباس.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> C5[T *<span class="hljs-type">int</span>|<span class="hljs-type">bool</span>, ] <span class="hljs-keyword">struct</span>{} <span class="hljs-comment">// يُصرَّف بنجاح</span>
</code></pre>
<p>(ملاحظة: لا تعمل هذه الطريقة مع سلسلة أدوات Go 1.18. كان <a href="https://github.com/golang/go/issues/51488">خطأً</a> وأُصلح منذ سلسلة أدوات Go 1.19.)</p>
<p>يمكننا أيضاً استخدام صيغة القيد الكاملة أو تبديل موضعي <code>*int</code> و<code>bool</code> ليجري التصريف بنجاح.</p>
<pre><code class="language-go"><span class="hljs-comment">// افترض أن int وbool نوعان معرّفان مسبقاً.</span>
<span class="hljs-keyword">type</span> C5[T <span class="hljs-keyword">interface</span>{*<span class="hljs-type">int</span>|<span class="hljs-type">bool</span>}] <span class="hljs-keyword">struct</span>{}
<span class="hljs-keyword">type</span> C5[T <span class="hljs-type">bool</span>|*<span class="hljs-type">int</span>] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>ومن جهة أخرى، تعريفا النوعين العامين الغريبان التاليان قانونيان معاً.</p>
<pre><code class="language-go"><span class="hljs-comment">// &quot;make&quot; وسيط نوع معرّف.</span>
<span class="hljs-comment">// قيده interface{chan int}.</span>
<span class="hljs-keyword">type</span> PtrToChan[<span class="hljs-built_in">make</span> (<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>)] *<span class="hljs-built_in">make</span>

<span class="hljs-comment">// &quot;new&quot; وسيط نوع معرّف.</span>
<span class="hljs-comment">// قيده interface{[3]float64}.</span>
<span class="hljs-keyword">type</span> Matrix33[<span class="hljs-built_in">new</span> ([<span class="hljs-number">3</span>]<span class="hljs-type">float64</span>)] [<span class="hljs-number">3</span>]<span class="hljs-built_in">new</span>
</code></pre>
<p>التعريفان ممارستان سيئتان حقاً. لا تستخدمهما في شيفرة جادة.</p>
<h2 id="كل-وسيط-نوع-هو-نوع-مسمى-متميز">كل وسيط نوع هو نوع مسمّى متميز</h2>
<p>منذ Go 1.18، تشمل الأنواع المسمّاة</p>
<ul>
<li>الأنواع المعرّفة مسبقاً، مثل int وbool وstring .</li>
<li>الأنواع المعرّفة غير العامة.</li>
<li>الأنواع المجسّدة للأنواع العامة.</li>
<li>أنواع وسائط الأنواع (الأنواع المعرّفة في قوائم وسائط الأنواع).</li>
</ul>
<p>وسيطا نوع مختلفان لا يكونان متماثلين أبداً.</p>
<p>نوع وسيط النوع قيد، أي نوع واجهة. هذا يعني أن النوع الكامن لنوع وسيط النوع ينبغي أن يكون نوع واجهة. لكن هذا لا يعني أن وسيط النوع يتصرف كنوع واجهة. فلا يمكن لقيمه أن تغلّف قيماً غير واجهية ولا أن يُجرى عليها تأكيد نوع (حتى Go 1.25). في الواقع، الحديث عن الأنواع الكامنة لوسائط الأنواع لا معنى له تقريباً. نحتاج فقط إلى معرفة أن النوع الكامن لوسيط النوع ليس نفسه. وينبغي أن نعتبر أن وسيطَي نوع لا يتشاركان أبداً نوعاً كامناً متماثلاً، حتى لو تطابق قيدا وسيطَي النوع.</p>
<p>في الواقع، وسيط النوع مجرد عنصر نائب للأنواع في مجموعته من الأنواع. وبشكل عام، يمثل نوعاً يمتلك السمات المشتركة للأنواع في مجموعته من الأنواع.</p>
<p>بما أن النوع الكامن لنوع وسيط النوع ليس نوع وسيط النوع نفسه، فإن صيغة التلدة <code>~T</code> غير قانونية إذا كان <code>T</code> وسيط نوع. لذا فإن قائمتي وسائط الأنواع التاليتين (المتكافئتين) غير قانونيتين.</p>
<pre><code class="language-go">[A <span class="hljs-type">int</span>, B ~A]                       <span class="hljs-comment">// خطأ</span>
[A <span class="hljs-keyword">interface</span>{<span class="hljs-type">int</span>}, B <span class="hljs-keyword">interface</span>{~A}] <span class="hljs-comment">// خطأ</span>
</code></pre>
<p>كما ذُكر أعلاه، لا يُسمح أيضاً بتضمين وسائط الأنواع كأسماء أنواع وحدود أنواع في نوع واجهة. التعريفان التاليان غير قانونيين أيضاً.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> Cx[T <span class="hljs-type">int</span>] <span class="hljs-keyword">interface</span> {
	T
}

<span class="hljs-keyword">type</span> Cy[T <span class="hljs-type">int</span>] <span class="hljs-keyword">interface</span> {
	T | []<span class="hljs-type">string</span>
}
</code></pre>
<p>في الواقع، حالياً (Go 1.25)، <a href="/article/generics/888-the-status-quo-of-go-custom-generics#embed-type-parameter">لا يجوز تضمين وسائط الأنواع في أنواع البنى</a> أيضاً.</p>
<h2 id="نطاقات-وسائط-الأنواع">نطاقات وسائط الأنواع</h2>
<p>تقول مواصفة Go:</p>
<ul>
<li>يبدأ نطاق معرّف يدل على وسيط نوع لدالة أو معرّف بواسطة مستقبِل طريقة بعد اسم الدالة وينتهي عند نهاية جسم الدالة.</li>
<li>يبدأ نطاق معرّف يدل على وسيط نوع لنوع بعد اسم النوع وينتهي عند نهاية مواصفة النوع.</li>
</ul>
<p>لذا فإن تعريف النوع التالي صالح، حتى لو كان استخدام وسيط النوع <code>E</code> سابقاً لتعريفه. يُستخدم وسيط النوع <code>E</code> في قيد وسيط النوع <code>S</code>،</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> G[S ~[]E, E <span class="hljs-type">int</span>] <span class="hljs-keyword">struct</span>{}
</code></pre>
<p>يرجى ملاحظة ما يلي:</p>
<ul>
<li>كما ذُكر في القسم الأخير، رغم أن E نوع وسيط نوع، فإن []E نوع (شريحة) عادي.</li>
<li>النوع الكامن لـ S هو interface{~[]E} ، وليس []E .</li>
<li>النوع الكامن لـ E هو interface{int} ، وليس int .</li>
</ul>
<p>وفق مواصفة Go، تفشل تعريفات الدوال والطرق في الشيفرة التالية كلها في التصريف.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> C any
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo1</span>[<span class="hljs-title">C</span> <span class="hljs-title">C</span>]<span class="hljs-params">()</span></span> {}    <span class="hljs-comment">// خطأ: لا يمكن استخدام وسيط نوع كقيد</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">foo2</span>[<span class="hljs-title">T</span> <span class="hljs-title">C</span>]<span class="hljs-params">(T T)</span></span> {} <span class="hljs-comment">// خطأ: T معرّف مرة أخرى</span>

<span class="hljs-keyword">type</span> G[G any] <span class="hljs-keyword">struct</span>{x G} <span class="hljs-comment">// حسن</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(E G[E])</span></span> Bar1() {}   <span class="hljs-comment">// خطأ: E معرّف مرة أخرى</span>
</code></pre>
<p>ينبغي أن يُصرَّف تعريف الطريقة <code>Bar2</code> التالي بنجاح، لكن مع سلسلة أدوات Go v1.24+ فقط.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> G[G any] <span class="hljs-keyword">struct</span>{x G}
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-params">(v G[G])</span></span> Bar2() {}
</code></pre>
<h2 id="قيم-الأنواع-الحرفية-المركبة-الأنواع-غير-المسماة-التي-تحتوي-وسائط-أنواع-تدل-على-أنواع-عادية">قيم الأنواع الحرفية المركّبة (الأنواع غير المسمّاة) التي تحتوي وسائط أنواع تدل على أنواع عادية</h2>
<p>مثلاً، <code>*T</code> دائماً نوع (مؤشر) عادي. إنه قيمة حرفية لنوع، لذا نوعه الكامن هو نفسه، سواء كان <code>T</code> وسيط نوع أم لا. قائمة وسائط الأنواع التالية قانونية.</p>
<pre><code class="language-go">[A <span class="hljs-type">int</span>, B *A] <span class="hljs-comment">// حسن</span>
</code></pre>
<p>وللسبب نفسه، قائمتا وسائط الأنواع التاليتان قانونيتان أيضاً.</p>
<pre><code class="language-go">[T ~<span class="hljs-type">string</span>|~<span class="hljs-type">int</span>, A ~[<span class="hljs-number">2</span>]T, B ~<span class="hljs-keyword">chan</span> T]            <span class="hljs-comment">// حسن</span>
[T comparable, M ~<span class="hljs-keyword">map</span>[T]<span class="hljs-type">int32</span>, F ~<span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(T)</span></span> <span class="hljs-type">bool</span>] <span class="hljs-comment">// حسن</span>
</code></pre>
<h2 id="المزيد-عن-تعريفات-الأنواع-والدوال-العامة">المزيد عن تعريفات الأنواع والدوال العامة</h2>
<p>رأينا في الفصل الأخير تعريف نوع عام وبعض تعريفات الدوال العامة. وخلافاً لتعريفات الأنواع والدوال العادية، لكل تعريف من التعريفات العامة جزء قائمة وسائط أنواع.</p>
<p>لا يخطط هذا الكتاب للحديث أكثر عن صيغة تعريف الأنواع والدوال العامة.</p>
<p>يجب أن يكون جزء نوع المصدر في تعريف النوع العام نوعاً عادياً. لذا قد يكون</p>
<ul>
<li>قيمة حرفية لنوع مركّب. كما ذُكر أعلاه، تمثل القيمة الحرفية للنوع المركّب دائماً نوعاً عادياً.</li>
<li>اسم نوع يدل على نوع عادي.</li>
<li>نوع مجسّد. ستُشرح تجسيدات الأنواع بالتفصيل في الفصل التالي.
في الوقت الحالي، نحتاج فقط إلى معرفة أن كل نوع مجسّد نوع عادي مسمّى.</li>
</ul>
<p>تعرض الشيفرة التالية بعض تعريفات الأنواع العامة بمختلف أنواع المصادر. كل هذه التعريفات صالحة.</p>
<pre><code class="language-go"><span class="hljs-comment">// أنواع المصادر أسماء أنواع عادية.</span>
<span class="hljs-keyword">type</span> (
	Fake1[T any] <span class="hljs-type">int</span>
	Fake2[_ any] []<span class="hljs-type">bool</span>
)

<span class="hljs-comment">// نوع المصدر نوع غير مسمّى (نوع مركّب).</span>
<span class="hljs-keyword">type</span> MyData [A any, B ~<span class="hljs-type">bool</span>, C comparable] <span class="hljs-keyword">struct</span> {
	x A
	y B
	z C
}

<span class="hljs-comment">// نوع المصدر نوع مجسّد.</span>
<span class="hljs-keyword">type</span> YourData[C comparable] MyData[<span class="hljs-type">string</span>, <span class="hljs-type">bool</span>, C]
</code></pre>
<p>لا يجوز استخدام وسائط الأنواع كأنواع مصادر في تعريفات الأنواع العامة. مثلاً، الشيفرة التالية لا تُصرَّف.</p>
<pre><code class="language-go"><span class="hljs-keyword">type</span> G[T any] T <span class="hljs-comment">// خطأ</span>
</code></pre>
`,l={slug:s,group:n,title:a,headings:p,html:e};export{l as default,n as group,p as headings,e as html,s as slug,a as title};
