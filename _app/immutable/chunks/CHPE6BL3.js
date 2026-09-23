const s="constants-and-variables",n="fundamentals",a="الثوابت والمتغيرات",p=[{depth:2,id:"القيم-غير-المنمطة-والقيم-المنمطة",text:"القيم غير المنمَّطة والقيم المنمَّطة"},{depth:2,id:"التحويلات-الصريحة-للثوابت-غير-المنمطة",text:"التحويلات الصريحة للثوابت غير المنمَّطة"},{depth:2,id:"مقدمة-عن-استنتاج-الأنواع-في-go",text:"مقدمة عن استنتاج الأنواع في Go"},{depth:2,id:"تعريفات-الثوابت",text:"تعريفات الثوابت"},{depth:3,id:"الثوابت-المسماة-المنمطة",text:"الثوابت المسمّاة المنمَّطة"},{depth:3,id:"الإكمال-التلقائي-في-تعريفات-الثوابت",text:"الإكمال التلقائي في تعريفات الثوابت"},{depth:3,id:"iota-في-تعريفات-الثوابت",text:"iota في تعريفات الثوابت"},{depth:2,id:"المتغيرات-وتعريفات-المتغيرات-وإسنادات-القيم",text:"المتغيرات وتعريفات المتغيرات وإسنادات القيم"},{depth:3,id:"صيغ-تعريف-المتغيرات-القياسية",text:"صيغ تعريف المتغيرات القياسية"},{depth:3,id:"إسنادات-القيم-المحضة",text:"إسنادات القيم المحضة"},{depth:3,id:"صيغ-تعريف-المتغيرات-المختصرة",text:"صيغ تعريف المتغيرات المختصرة"},{depth:3,id:"حول-مصطلح-quotالإسنادquot",text:"حول مصطلح &quot;الإسناد&quot;"},{depth:3,id:"يجب-استخدام-كل-متغير-محلي-معرف-مرة-واحدة-على-الأقل-استخداما-فعالا",text:"يجب استخدام كل متغير محلي معرَّف مرة واحدة على الأقل استخدامًا فعّالًا"},{depth:3,id:"تؤثر-علاقات-الاعتماد-بين-متغيرات-مستوى-الحزمة-على-ترتيب-تهيئتها",text:"تؤثر علاقات الاعتماد بين متغيرات مستوى الحزمة على ترتيب تهيئتها"},{depth:2,id:"قابلية-القيم-للعنونة",text:"قابلية القيم للعنونة"},{depth:2,id:"التحويلات-الصريحة-على-القيم-العددية-غير-الثابتة",text:"التحويلات الصريحة على القيم العددية غير الثابتة"},{depth:2,id:"نطاقات-المتغيرات-والثوابت-المسماة",text:"نطاقات المتغيرات والثوابت المسمّاة"},{depth:2,id:"المزيد-عن-تعريفات-الثوابت",text:"المزيد عن تعريفات الثوابت"},{depth:3,id:"يمكن-أن-تتجاوز-قيمة-ثابت-غير-منمط-نوعه-الافتراضي",text:"يمكن أن تتجاوز قيمة ثابت غير منمَّط نوعه الافتراضي"},{depth:3,id:"يستبدل-كل-معرف-ثابت-مسمى-بالقيمة-الحرفية-المربوطة-به-في-وقت-التصريف",text:"يُستبدل كل معرّف ثابت مسمّى بالقيمة الحرفية المربوطة به في وقت التصريف"}],l=`<p>ستقدّم هذه المقالة تعريفات الثوابت والمتغيرات في Go. كما سيُقدَّم مفهوم القيم غير المنمَّطة (untyped values) والتحويلات الصريحة (explicit conversions).</p>
<p>تُسمّى جميع القيم الحرفية (literals) التي قُدّمت في <a href="/article/fundamentals/basic-types-and-value-literals">المقال السابق</a> ثوابت غير مسمّاة (أو ثوابت حرفية)، باستثناء <code>false</code> و<code>true</code>، فهما ثابتان مسمّيان مُعرَّفان مسبقًا (مدمجان). وستُقدَّم تعريفات الثوابت المسمّاة المخصّصة أدناه في هذه المقالة.</p>
<h2 id="القيم-غير-المنمطة-والقيم-المنمطة">القيم غير المنمَّطة والقيم المنمَّطة</h2>
<p>في Go، بعض القيم غير منمَّطة. والقيمة غير المنمَّطة تعني أن نوع القيمة لم يتأكّد بعد. وعلى العكس من ذلك، فإن نوع القيمة المنمَّطة محدَّد.</p>
<p>لمعظم القيم غير المنمَّطة نوع افتراضي واحد لكل منها. والقيمة <code>nil</code> المُعرَّفة مسبقًا هي القيمة غير المنمَّطة الوحيدة التي ليس لها نوع افتراضي. وسنتعلّم المزيد عن <code>nil</code> في مقالات أخرى من Go 101 لاحقًا.</p>
<p>جميع الثوابت الحرفية (الثوابت غير المسمّاة) قيم غير منمَّطة. في الواقع، معظم القيم غير المنمَّطة في Go هي ثوابت حرفية وثوابت مسمّاة (ستُقدَّم أدناه في هذه المقالة). وتشمل القيم غير المنمَّطة الأخرى القيمة <code>nil</code> المذكورة للتوّ وبعض النتائج المنطقية التي تُعيدها بعض العمليات والتي ستُقدَّم في مقالات أخرى لاحقًا.</p>
<p>يُحدَّد النوع الافتراضي للثابت الحرفي من صيغته الحرفية.</p>
<ul>
<li>النوع الافتراضي للنص الحرفي هو <code>string</code>.</li>
<li>النوع الافتراضي للقيمة الحرفية المنطقية هو <code>bool</code>.</li>
<li>النوع الافتراضي للقيمة الحرفية الصحيحة هو <code>int</code>.</li>
<li>النوع الافتراضي للقيمة الحرفية من نوع rune هو <code>rune</code> (المعروف أيضًا بـ <code>int32</code>).</li>
<li>النوع الافتراضي للقيمة الحرفية العشرية هو <code>float64</code>.</li>
<li>إذا احتوت قيمة حرفية على جزء تخيّلي، فنوعها الافتراضي هو <code>complex128</code>.</li>
</ul>
<h2 id="التحويلات-الصريحة-للثوابت-غير-المنمطة">التحويلات الصريحة للثوابت غير المنمَّطة</h2>
<p>مثل العديد من اللغات الأخرى، تدعم Go أيضًا تحويلات القيم. يمكننا استخدام الصيغة <code>T(v)</code> لتحويل قيمة <code>v</code> إلى النوع الذي يشير إليه <code>T</code> (أو ببساطة، النوع <code>T</code>). إذا كان التحويل <code>T(v)</code> قانونيًا، يعتبر المصرِّف <code>T(v)</code> قيمة منمَّطة من النوع <code>T</code>. وبالطبع، لجعل التحويل <code>T(v)</code> قانونيًا لنوع معيّن <code>T</code>، لا يمكن أن تكون القيمة <code>v</code> اعتباطية.</p>
<p>تنطبق القواعد المذكورة أدناه على كلٍّ من الثوابت الحرفية التي قُدّمت في المقال السابق والثوابت المسمّاة غير المنمَّطة التي ستُقدَّم قريبًا.</p>
<p>لقيمة ثابتة غير منمَّطة <code>v</code>، هناك حالتان يكون فيهما <code>T(v)</code> قانونيًا.</p>
<ol>
<li><code>v</code> (أو القيمة الحرفية التي تدل عليها <code>v</code>) <a href="/article/fundamentals/basic-types-and-value-literals#representability">قابلة للتمثيل</a> كقيمة من نوع أساسي <code>T</code>. والقيمة الناتجة ثابت منمَّط من النوع <code>T</code>.</li>
<li>النوع الافتراضي للقيمة <code>v</code> نوع صحيح (<code>int</code> أو <code>rune</code>) و<code>T</code> نوع نصي. نتيجة <code>T(v)</code> نص من النوع <code>T</code> ويحتوي على تمثيل UTF-8 للعدد الصحيح كنقطة ترميز Unicode. أما قيم الأعداد الصحيحة الخارجة عن نطاق نقاط ترميز Unicode الصالحة فتُنتج نصوصًا ممثَّلة بـ <code>&quot;\\uFFFD&quot;</code> (المعروفة أيضًا بـ <code>&quot;\\xef\\xbf\\xbd&quot;</code>). و<code>0xFFFD</code> هي نقطة الترميز لمحرف الاستبدال في Unicode. ويكون النص الناتج عن تحويل عدد صحيح محتويًا دائمًا على rune واحدة فقط لا غير. (ملاحظة: قد <a href="https://github.com/golang/go/issues/3939">تسمح إصدارات Go اللاحقة بتحويل أعداد rune أو byte الصحيحة إلى نصوص فقط</a>. منذ سلسلة أدوات Go 1.15، يحذّر الأمر <code>go vet</code> من التحويلات من أعداد صحيحة غير rune وغير byte إلى نصوص.)</li>
</ol>
<div class="note">
<div class="note">
<p>في الواقع، لا تشترط الحالة الثانية أن تكون <code>v</code> ثابتًا. إذا كانت <code>v</code> ثابتًا، فإن نتيجة التحويل تكون ثابتًا أيضًا؛ وإلا فليست النتيجة ثابتًا.</p>
</div>
</div>
<p>على سبيل المثال، جميع التحويلات التالية قانونية.</p>
<pre><code class="language-go">
<span class="hljs-comment">// يحدث تقريب في الأسطر الثلاثة التالية.</span>
<span class="hljs-type">complex128</span>(<span class="hljs-number">1</span> + <span class="hljs-number">-1e-1000i</span>)  <span class="hljs-comment">// 1.0+0.0i</span>
<span class="hljs-type">float32</span>(<span class="hljs-number">0.49999999</span>)        <span class="hljs-comment">// 0.5</span>
<span class="hljs-type">float32</span>(<span class="hljs-number">17000000000000000</span>)
<span class="hljs-comment">// لا يوجد تقريب في هذه الأسطر.</span>
<span class="hljs-type">float32</span>(<span class="hljs-number">123</span>)
<span class="hljs-type">uint</span>(<span class="hljs-number">1.0</span>)
<span class="hljs-type">int8</span>(<span class="hljs-number">-123</span>)
<span class="hljs-type">int16</span>(<span class="hljs-number">6</span>+<span class="hljs-number">0i</span>)
<span class="hljs-type">complex128</span>(<span class="hljs-number">789</span>)

<span class="hljs-type">string</span>(<span class="hljs-number">65</span>)          <span class="hljs-comment">// &quot;A&quot;</span>
<span class="hljs-type">string</span>(<span class="hljs-string">&#x27;A&#x27;</span>)         <span class="hljs-comment">// &quot;A&quot;</span>
<span class="hljs-type">string</span>(<span class="hljs-string">&#x27;\\u68ee&#x27;</span>)    <span class="hljs-comment">// &quot;森&quot;</span>
<span class="hljs-type">string</span>(<span class="hljs-number">-1</span>)          <span class="hljs-comment">// &quot;\\uFFFD&quot;</span>
<span class="hljs-type">string</span>(<span class="hljs-number">0xFFFD</span>)      <span class="hljs-comment">// &quot;\\uFFFD&quot;</span>
<span class="hljs-type">string</span>(<span class="hljs-number">0x2FFFFFFFF</span>) <span class="hljs-comment">// &quot;\\uFFFD&quot;</span>
</code></pre>
<p>والتحويلات التالية جميعها غير قانونية.</p>
<pre><code class="language-go">
<span class="hljs-comment">// 1.23 غير قابلة للتمثيل كقيمة من نوع int.</span>
<span class="hljs-type">int</span>(<span class="hljs-number">1.23</span>)
<span class="hljs-comment">// -1 غير قابل للتمثيل كقيمة من نوع uint8.</span>
<span class="hljs-type">uint8</span>(<span class="hljs-number">-1</span>)
<span class="hljs-comment">// 1+2i غير قابل للتمثيل كقيمة من نوع float64.</span>
<span class="hljs-type">float64</span>(<span class="hljs-number">1</span>+<span class="hljs-number">2i</span>)

<span class="hljs-comment">// الثابت -1e+1000 يتجاوز سعة float64.</span>
<span class="hljs-type">float64</span>(<span class="hljs-number">-1e1000</span>)
<span class="hljs-comment">// الثابت 0x10000000000000000 يتجاوز سعة int.</span>
<span class="hljs-type">int</span>(<span class="hljs-number">0x10000000000000000</span>)

<span class="hljs-comment">// النوع الافتراضي للقيمة 65.0 هو float64،</span>
<span class="hljs-comment">// وهو ليس نوعًا صحيحًا.</span>
<span class="hljs-type">string</span>(<span class="hljs-number">65.0</span>)
<span class="hljs-comment">// النوع الافتراضي للقيمة 66+0i هو complex128،</span>
<span class="hljs-comment">// وهو ليس نوعًا صحيحًا.</span>
<span class="hljs-type">string</span>(<span class="hljs-number">66</span>+<span class="hljs-number">0i</span>)
</code></pre>
<div class="note">
<div class="note">
<p>من الأمثلة أعلاه، نعلم أن الثابت غير المنمَّط (مثل <code>-1e1000</code> و<code>0x10000000000000000</code>) قد لا يكون قادرًا حتى على التمثيل كقيمة من نوعه الافتراضي.</p>
</div>
</div>
<p>لاحظ أنه في بعض الأحيان يجب كتابة صيغة التحويل الصريح على شكل <code>(T)(v)</code> لتجنّب الالتباس. وتحدث هذه الحالات غالبًا عندما لا يكون <code>T</code> معرّفًا.</p>
<p>سنتعلّم المزيد من قواعد التحويل الصريح لاحقًا في مقالات أخرى من Go 101.</p>
<h2 id="مقدمة-عن-استنتاج-الأنواع-في-go">مقدمة عن استنتاج الأنواع في Go</h2>
<p>تدعم Go استنتاج الأنواع (type deduction). بعبارة أخرى، في كثير من الحالات لا يحتاج المبرمجون إلى تحديد أنواع بعض القيم في الشيفرة صراحةً. إذ يستنتج المصرِّف أنواع هذه القيم من السياق.</p>
<p>كثيرًا ما يُسمّى استنتاج الأنواع أيضًا استنتاج النوع (type inference).</p>
<p>في شيفرة Go، إذا احتاج موضع ما إلى قيمة من نوع معيّن وكانت قيمة غير منمَّطة (غالبًا ثابت) قابلة للتمثيل كقيمة من ذلك النوع، فيمكن استخدام القيمة غير المنمَّطة في ذلك الموضع. وسيعتبر المصرِّف القيمة غير المنمَّطة قيمة منمَّطة من ذلك النوع. وتشمل هذه المواضع معامَلًا به في عملية معامل، أو معطى في استدعاء دالة، أو قيمة وجهة أو قيمة مصدر في إسناد، وما إلى ذلك.</p>
<p>بعض الحالات لا تفرض متطلبات على أنواع القيم المستخدمة. وإذا استُخدمت قيمة غير منمَّطة في مثل هذه الحالة، سيعاملها المصرِّف كقيمة منمَّطة من نوعها الافتراضي.</p>
<p>يمكن النظر إلى حالتي استنتاج الأنواع على أنهما تحويلان ضمنيان.</p>
<p>ستعرض الأقسام التالية عن تعريف الثوابت والمتغيرات بعض حالات استنتاج الأنواع. وستُقدَّم المزيد من قواعد وحالات استنتاج الأنواع في مقالات أخرى.</p>
<h2 id="تعريفات-الثوابت">تعريفات الثوابت</h2>
<p>الثوابت غير المسمّاة كلها قيم منطقية وعددية ونصية. ومثل الثوابت غير المسمّاة، لا يمكن أن تكون الثوابت المسمّاة أيضًا إلا قيمًا منطقية وعددية ونصية. وتُستخدم الكلمة المفتاحية <code>const</code> لتعريف الثوابت المسمّاة. ويحتوي البرنامج التالي على بعض تعريفات الثوابت.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// تعريف ثابتين منفردين. نعم،</span>
<span class="hljs-comment">// يمكن استخدام أحرف غير ASCII في المعرّفات.</span>
<span class="hljs-keyword">const</span> π = <span class="hljs-number">3.1416</span>
<span class="hljs-keyword">const</span> Pi = π <span class="hljs-comment">// &lt;=&gt; const Pi = 3.1416</span>

<span class="hljs-comment">// تعريف عدة ثوابت في مجموعة.</span>
<span class="hljs-keyword">const</span> (
	No         = !Yes
	Yes        = <span class="hljs-literal">true</span>
	MaxDegrees = <span class="hljs-number">360</span>
	Unit       = <span class="hljs-string">&quot;radian&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// تعريف عدة ثوابت في سطر واحد.</span>
	<span class="hljs-keyword">const</span> TwoPi, HalfPi, Unit2 = π * <span class="hljs-number">2</span>, π * <span class="hljs-number">0.5</span>, <span class="hljs-string">&quot;degree&quot;</span>
}
</code></pre>
<p>تسمّي مواصفة لغة Go كل سطر يحتوي على رمز <code>=</code> في مجموعة تعريف الثوابت أعلاه مواصفة ثابت (constant specification).</p>
<p>في المثال أعلاه، الرمز <code>*</code> هو معامل الضرب والرمز <code>!</code> هو معامل النفي المنطقي. وستُقدَّم المعاملات في المقال التالي، <a href="/article/fundamentals/operators">المعاملات الشائعة</a>.</p>
<p>الرمز <code>=</code> يعني &quot;الربط&quot; وليس &quot;الإسناد&quot;. وينبغي تفسير كل مواصفة ثابت على أنها ربط معرّف معلن بقيمة حرفية أساسية مقابلة. يُرجى قراءة القسم الأخير في هذه المقالة لمزيد من التوضيح.</p>
<p>في المثال أعلاه، الثابتان المسمّيان <code>π</code> و<code>Pi</code> مربوطان بالقيمة الحرفية <code>3.1416</code>. وقد يُستخدم الثابتان المسمّيان في مواضع كثيرة في الشيفرة. وبدون تعريفات الثوابت، ستُكتب القيمة الحرفية <code>3.1416</code> في تلك المواضع. وإذا أردنا تغيير القيمة الحرفية إلى <code>3.14</code> لاحقًا، فسيحتاج الأمر إلى تعديل مواضع كثيرة. أما بمساعدة تعريفات الثوابت، فلن تظهر القيمة الحرفية <code>3.1416</code> إلا في تعريف ثابت واحد، لذا يكفي تعديل موضع واحد فقط. وهذا هو الغرض الرئيسي من تعريفات الثوابت.</p>
<p>لاحقًا، سنستخدم مصطلح القيم غير الثابتة للدلالة على القيم التي ليست ثوابت. والمتغيرات التي ستُقدَّم أدناه تنتمي كلها إلى أحد أنواع القيم غير الثابتة.</p>
<p>لاحظ أنه يمكن تعريف الثوابت على مستوى الحزمة (خارج أي جسم دالة) وداخل أجسام الدوال. وتسمّى الثوابت المعرَّفة داخل أجسام الدوال ثوابت محلية. أما الثوابت المعرَّفة خارج أي جسم دالة فتسمّى ثوابت على مستوى الحزمة. وكثيرًا ما نسمّي ثوابت مستوى الحزمة ثوابت عامة (global constants).</p>
<p>ترتيب تعريف ثابتين على مستوى الحزمة ليس مهمًا. ففي المثال أعلاه، يمكن تبادل ترتيب تعريف <code>No</code> و<code>Yes</code>.</p>
<p>جميع الثوابت المعرَّفة في المثال السابق غير منمَّطة. والنوع الافتراضي للثابت المسمّى غير المنمَّط هو نفس نوع القيمة الحرفية المربوطة به.</p>
<h3 id="الثوابت-المسماة-المنمطة">الثوابت المسمّاة المنمَّطة</h3>
<p>يمكننا تعريف ثوابت منمَّطة، والثوابت المنمَّطة كلها مسمّاة. في المثال التالي، الثوابت الأربعة المعرَّفة كلها قيم منمَّطة. نوعا <code>X</code> و<code>Y</code> هما <code>float32</code> ونوعا <code>A</code> و<code>B</code> هما <code>int64</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> X <span class="hljs-type">float32</span> = <span class="hljs-number">3.14</span>

<span class="hljs-keyword">const</span> (
	A, B <span class="hljs-type">int64</span>   = <span class="hljs-number">-3</span>, <span class="hljs-number">5</span>
	Y    <span class="hljs-type">float32</span> = <span class="hljs-number">2.718</span>
)
</code></pre>
<p>إذا عُرِّفت عدة ثوابت منمَّطة في مواصفة الثابت نفسها، فيجب أن تكون أنواعها متماثلة، تمامًا مثل الثابتين <code>A</code> و<code>B</code> في المثال أعلاه.</p>
<p>يمكننا أيضًا استخدام تحويلات صريحة لتزويد المصرِّف بمعلومات كافية لاستنتاج أنواع الثوابت المسمّاة المنمَّطة. ومقتطف الشيفرة أعلاه مكافئ للمقتطف التالي، حيث <code>X</code> و<code>Y</code> و<code>A</code> و<code>B</code> كلها ثوابت منمَّطة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> X = <span class="hljs-type">float32</span>(<span class="hljs-number">3.14</span>)

<span class="hljs-keyword">const</span> (
	A, B = <span class="hljs-type">int64</span>(<span class="hljs-number">-3</span>), <span class="hljs-type">int64</span>(<span class="hljs-number">5</span>)
	Y    = <span class="hljs-type">float32</span>(<span class="hljs-number">2.718</span>)
)
</code></pre>
<p>إذا رُبطت قيمة حرفية أساسية بثابت منمَّط، فيجب أن تكون القيمة الحرفية الأساسية قابلة للتمثيل كقيمة من نوع الثابت. وتعريفات الثوابت المنمَّطة التالية غير صالحة.</p>
<pre><code class="language-go">
<span class="hljs-comment">// خطأ: 256 يتجاوز سعة uint8</span>
<span class="hljs-keyword">const</span> a <span class="hljs-type">uint8</span> = <span class="hljs-number">256</span>
<span class="hljs-comment">// خطأ: 256 يتجاوز سعة uint8</span>
<span class="hljs-keyword">const</span> b = <span class="hljs-type">uint8</span>(<span class="hljs-number">255</span>) + <span class="hljs-type">uint8</span>(<span class="hljs-number">1</span>)
<span class="hljs-comment">// خطأ: 128 يتجاوز سعة int8</span>
<span class="hljs-keyword">const</span> c = <span class="hljs-type">int8</span>(<span class="hljs-number">-128</span>) / <span class="hljs-type">int8</span>(<span class="hljs-number">-1</span>)
<span class="hljs-comment">// خطأ: -1 يتجاوز سعة uint</span>
<span class="hljs-keyword">const</span> MaxUint_a = <span class="hljs-type">uint</span>(^<span class="hljs-number">0</span>)
<span class="hljs-comment">// خطأ: -1 يتجاوز سعة uint</span>
<span class="hljs-keyword">const</span> MaxUint_b <span class="hljs-type">uint</span> = ^<span class="hljs-number">0</span>
</code></pre>
<p>في الأمثلة أعلاه والتالية، <code>^</code> هو معامل النفي على مستوى البتات (bitwise-not).</p>
<p>تعريف الثابت المنمَّط التالي صالح على أنظمة التشغيل 64-بت، لكنه غير صالح على أنظمة 32-بت. لأن كل قيمة <code>uint</code> لها 32 بتًا فقط على أنظمة 32-بت. و<code>(1 &lt;&lt; 64) - 1</code> غير قابلة للتمثيل كقيم 32-بت. (هنا، <code>&lt;&lt;</code> هو معامل الإزاحة اليسرى على مستوى البتات.)</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> MaxUint <span class="hljs-type">uint</span> = (<span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">64</span>) - <span class="hljs-number">1</span>
</code></pre>
<p>إذن كيف نعرّف ثابتًا منمَّطًا من نوع <code>uint</code> ونربط به أكبر قيمة <code>uint</code>؟ استخدم الطريقة التالية بدلًا من ذلك.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> MaxUint = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>)
</code></pre>
<p>وبالمثل، يمكننا تعريف ثابت منمَّط من نوع <code>int</code> وربط أكبر قيمة <code>int</code> به. (هنا، <code>&gt;&gt;</code> هو معامل الإزاحة اليمنى على مستوى البتات.)</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> MaxInt = <span class="hljs-type">int</span>(^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">1</span>)
</code></pre>
<p>ويمكن استخدام طريقة مشابهة للحصول على عدد بتات الكلمة الأصلية (native word)، والتحقق مما إذا كان نظام التشغيل الحالي 32-بت أو 64-بت.</p>
<pre><code class="language-go">
<span class="hljs-comment">// NativeWordBits إما 64 أو 32.</span>
<span class="hljs-keyword">const</span> NativeWordBits = <span class="hljs-number">32</span> &lt;&lt; (^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">63</span>)
<span class="hljs-keyword">const</span> Is64bitOS = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">63</span> != <span class="hljs-number">0</span>
<span class="hljs-keyword">const</span> Is32bitOS = ^<span class="hljs-type">uint</span>(<span class="hljs-number">0</span>) &gt;&gt; <span class="hljs-number">32</span> == <span class="hljs-number">0</span>
</code></pre>
<p>هنا، <code>!=</code> و<code>==</code> هما معاملَا &quot;لا يساوي&quot; و&quot;يساوي&quot;.</p>
<h3 id="الإكمال-التلقائي-في-تعريفات-الثوابت">الإكمال التلقائي في تعريفات الثوابت</h3>
<p>في تعريف الثوابت على نمط المجموعة، يمكن أن تكون مواصفات الثوابت الأخرى غير مكتملة باستثناء مواصفة الثابت الأولى. فمواصفة الثابت غير المكتملة تحتوي على قائمة معرّفات فقط. وسيكمل المصرِّف الأسطر غير المكتملة تلقائيًا نيابةً عنا بنسخ الجزء المفقود من أول مواصفة ثابت مكتملة تسبقها. على سبيل المثال، في وقت التصريف، سيكمل المصرِّف الشيفرة التالية تلقائيًا</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> (
	X <span class="hljs-type">float32</span> = <span class="hljs-number">3.14</span>
	Y           <span class="hljs-comment">// هنا يجب وجود معرّف واحد</span>
	Z           <span class="hljs-comment">// هنا يجب وجود معرّف واحد</span>

	A, B = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;language&quot;</span>
	C, _
	<span class="hljs-comment">// في السطر أعلاه، يجب وجود</span>
	<span class="hljs-comment">// المعرّف الفارغ.</span>
)
</code></pre>
<p>لتصبح</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> (
	X <span class="hljs-type">float32</span> = <span class="hljs-number">3.14</span>
	Y <span class="hljs-type">float32</span> = <span class="hljs-number">3.14</span>
	Z <span class="hljs-type">float32</span> = <span class="hljs-number">3.14</span>

	A, B = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;language&quot;</span>
	C, _ = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;language&quot;</span>
)
</code></pre>
<h3 id="iota-في-تعريفات-الثوابت"><code>iota</code> في تعريفات الثوابت</h3>
<p>ميزة الإكمال التلقائي بالإضافة إلى ميزة مولّد الثوابت <code>iota</code> تجلب سهولة كبيرة لبرمجة Go. إن <code>iota</code> ثابت مُعرَّف مسبقًا لا يمكن استخدامه إلا في تعريفات ثوابت أخرى. وهو معرَّف كما يلي</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> <span class="hljs-literal">iota</span> = <span class="hljs-number">0</span>
</code></pre>
<p>لكن قيمة <code>iota</code> في الشيفرة قد لا تكون <code>0</code> دائمًا. فعندما يُستخدم الثابت <code>iota</code> المُعرَّف مسبقًا في تعريف ثابت مخصّص، ففي وقت التصريف، وداخل تعريف الثابت المخصّص، ستُعاد قيمته إلى <code>0</code> عند مواصفة الثابت الأولى من كل مجموعة ثوابت وتزداد بمقدار <code>1</code> مواصفة ثابت بعد مواصفة. بعبارة أخرى، في مواصفة الثابت رقم n من تعريف ثابت، تكون قيمة <code>iota</code> هي n (بدءًا من الصفر). لذا لا يكون <code>iota</code> مفيدًا إلا في تعريفات الثوابت على نمط المجموعة.</p>
<p>إليك مثالًا يستخدم ميزتي الإكمال التلقائي ومولّد الثوابت <code>iota</code> معًا. يُرجى قراءة التعليقات لمعرفة ما سيحدث في وقت التصريف. والرمز <code>+</code> في هذا المثال هو معامل الجمع.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">const</span> (
		k = <span class="hljs-number">3</span> <span class="hljs-comment">// الآن، iota == 0</span>

		m <span class="hljs-type">float32</span> = <span class="hljs-literal">iota</span> + <span class="hljs-number">.5</span> <span class="hljs-comment">// m float32 = 1 + .5</span>
		n                     <span class="hljs-comment">// n float32 = 2 + .5</span>

		p = <span class="hljs-number">9</span>             <span class="hljs-comment">// الآن، iota == 3</span>
		q = <span class="hljs-literal">iota</span> * <span class="hljs-number">2</span>      <span class="hljs-comment">// q = 4 * 2</span>
		_                 <span class="hljs-comment">// _ = 5 * 2</span>
		r                 <span class="hljs-comment">// r = 6 * 2</span>
		s, t = <span class="hljs-literal">iota</span>, <span class="hljs-literal">iota</span> <span class="hljs-comment">// s, t = 7, 7</span>
		u, v              <span class="hljs-comment">// u, v = 8, 8</span>
		_, w              <span class="hljs-comment">// _, w = 9, 9</span>
	)

	<span class="hljs-keyword">const</span> x = <span class="hljs-literal">iota</span> <span class="hljs-comment">// x = 0</span>
	<span class="hljs-keyword">const</span> (
		y = <span class="hljs-literal">iota</span> <span class="hljs-comment">// y = 0</span>
		z        <span class="hljs-comment">// z = 1</span>
	)

	<span class="hljs-built_in">println</span>(m)             <span class="hljs-comment">// +1.500000e+000</span>
	<span class="hljs-built_in">println</span>(n)             <span class="hljs-comment">// +2.500000e+000</span>
	<span class="hljs-built_in">println</span>(q, r)          <span class="hljs-comment">// 8 12</span>
	<span class="hljs-built_in">println</span>(s, t, u, v, w) <span class="hljs-comment">// 7 7 8 8 9</span>
	<span class="hljs-built_in">println</span>(x, y, z)       <span class="hljs-comment">// 0 0 1</span>
}
</code></pre>
<p>المثال أعلاه مجرد عرض لقواعد ميزة مولّد الثوابت <code>iota</code>. وبالتأكيد، ينبغي في الممارسة استخدامها بطرق أكثر معنى. على سبيل المثال،</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> (
	Failed = <span class="hljs-literal">iota</span> - <span class="hljs-number">1</span> <span class="hljs-comment">// == -1</span>
	Unknown           <span class="hljs-comment">// == 0</span>
	Succeeded         <span class="hljs-comment">// == 1</span>
)

<span class="hljs-keyword">const</span> (
	Readable = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-literal">iota</span> <span class="hljs-comment">// == 1</span>
	Writable             <span class="hljs-comment">// == 2</span>
	Executable           <span class="hljs-comment">// == 4</span>
)
</code></pre>
<p>هنا، الرمز <code>-</code> هو معامل الطرح، والرمز <code>&lt;&lt;</code> هو معامل الإزاحة اليسرى. وسيُقدَّم هذان المعاملان في المقال التالي.</p>
<h2 id="المتغيرات-وتعريفات-المتغيرات-وإسنادات-القيم">المتغيرات وتعريفات المتغيرات وإسنادات القيم</h2>
<p>المتغيرات قيم مسمّاة. وتُخزَّن المتغيرات في الذاكرة في وقت التشغيل. ويمكن تعديل القيمة التي يمثّلها المتغير في وقت التشغيل.</p>
<p>جميع المتغيرات قيم منمَّطة. وعند تعريف متغير، يجب توفير معلومات كافية للمصرِّف لاستنتاج نوع المتغير.</p>
<p>تسمّى المتغيرات المعرَّفة داخل أجسام الدوال متغيرات محلية. أما المتغيرات المعرَّفة خارج أي جسم دالة فتسمّى متغيرات على مستوى الحزمة. وكثيرًا ما نسمّي متغيرات مستوى الحزمة متغيرات عامة (global variables).</p>
<p>هناك صيغتان أساسيتان لتعريف المتغيرات: الصيغة القياسية والصيغة المختصرة. ولا يمكن استخدام الصيغة المختصرة إلا لتعريف المتغيرات المحلية.</p>
<h3 id="صيغ-تعريف-المتغيرات-القياسية">صيغ تعريف المتغيرات القياسية</h3>
<p>يبدأ كل تعريف قياسي بالكلمة المفتاحية <code>var</code>، تليها اسم المتغير المعرَّف. ويجب أن تكون أسماء المتغيرات <a href="/article/fundamentals/keywords-and-identifiers#identifier">معرّفات</a>.</p>
<p>فيما يلي بعض صيغ التعريف القياسية الكاملة. في هذه التعريفات، تُحدَّد أنواع المتغيرات المعرَّفة وقيمها الابتدائية جميعها.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> lang, website <span class="hljs-type">string</span> = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;https://golang.org&quot;</span>
<span class="hljs-keyword">var</span> compiled, dynamic <span class="hljs-type">bool</span> = <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>
<span class="hljs-keyword">var</span> announceYear <span class="hljs-type">int</span> = <span class="hljs-number">2009</span>
</code></pre>
<p>كما لاحظنا، يمكن تعريف عدة متغيرات معًا في تعريف متغير واحد. لاحظ أنه لا يمكن تحديد إلا نوع واحد في تعريف المتغير. لذا يجب أن تكون أنواع المتغيرات المتعددة المعرَّفة في سطر التعريف نفسه متماثلة.</p>
<p>نادرًا ما تُستخدم صيغ تعريف المتغيرات القياسية الكاملة في الممارسة لأنها مطوّلة. وفي الممارسة، تُستخدم أكثر الصيغتان البديلتان لتعريف المتغيرات القياسية المقدَّمتان أدناه. وفي الصيغتين البديلتين، يُغفل إما أنواع المتغيرات المعرَّفة وإما قيمها الابتدائية.</p>
<p>فيما يلي بعض تعريفات المتغيرات القياسية دون تحديد أنواع المتغيرات. سيستنتج المصرِّف أنواع المتغيرات المعرَّفة على أنها أنواع قيمها الابتدائية (أو أنواعها الافتراضية). والتعريفات التالية مكافئة في الواقع للتعريفات أعلاه. لاحظ أنه في التعريفات التالية يمكن أن تختلف أنواع المتغيرات المتعددة المعرَّفة في سطر التعريف نفسه.</p>
<pre><code class="language-go">
<span class="hljs-comment">// سيستنتج المصرِّف نوعي المتغيرين lang وdynamic</span>
<span class="hljs-comment">// على أنهما النوعان المدمجان &quot;string&quot;</span>
<span class="hljs-comment">// و&quot;bool&quot; على التوالي.</span>
<span class="hljs-keyword">var</span> lang, dynamic = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-literal">false</span>

<span class="hljs-comment">// سيستنتج المصرِّف نوعي المتغيرين compiled وannounceYear</span>
<span class="hljs-comment">// على أنهما النوعان المدمجان</span>
<span class="hljs-comment">// &quot;bool&quot; و&quot;int&quot; على التوالي.</span>
<span class="hljs-keyword">var</span> compiled, announceYear = <span class="hljs-literal">true</span>, <span class="hljs-number">2009</span>

<span class="hljs-comment">// سيستنتج المصرِّف نوع المتغير website</span>
<span class="hljs-comment">// على أنه النوع المدمج &quot;string&quot;.</span>
<span class="hljs-keyword">var</span> website = <span class="hljs-string">&quot;https://golang.org&quot;</span>
</code></pre>
<p>يمكن النظر إلى عمليات استنتاج الأنواع في المثال أعلاه على أنها تحويلات ضمنية.</p>
<p>فيما يلي بعض التعريفات القياسية دون تحديد قيم ابتدائية للمتغيرات. في هذه التعريفات، تُهيَّأ جميع المتغيرات المعرَّفة على القيم الصفرية لأنواعها.</p>
<pre><code class="language-go">
<span class="hljs-comment">// يُهيَّأ كليهما كنصوص فارغة.</span>
<span class="hljs-keyword">var</span> lang, website <span class="hljs-type">string</span>
<span class="hljs-comment">// يُهيَّأ كليهما على false.</span>
<span class="hljs-keyword">var</span> interpreted, dynamic <span class="hljs-type">bool</span>
<span class="hljs-comment">// يُهيَّأ n على 0.</span>
<span class="hljs-keyword">var</span> n <span class="hljs-type">int</span>
</code></pre>
<p>يمكن تجميع عدة متغيرات في تعريف واحد بالصيغة القياسية باستخدام <code>()</code>. على سبيل المثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> (
	lang, bornYear, compiled     = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-number">2007</span>, <span class="hljs-literal">true</span>
	announceAt, releaseAt    <span class="hljs-type">int</span> = <span class="hljs-number">2009</span>, <span class="hljs-number">2012</span>
	createdBy, website       <span class="hljs-type">string</span>
)
</code></pre>
<p>المثال أعلاه منسَّق باستخدام الأمر <code>go fmt</code> الموفَّر في سلسلة أدوات Go. وفي المثال أعلاه، كل سطر من الأسطر الثلاثة داخل <code>()</code>، ويُعرف هذا بمواصفة متغير (variable specification).</p>
<p>عمومًا، تعريف المتغيرات المرتبطة معًا يجعل الشيفرة أكثر قابلية للقراءة.</p>
<h3 id="إسنادات-القيم-المحضة">إسنادات القيم المحضة</h3>
<p>في تعريفات المتغيرات أعلاه، تعني العلامة <code>=</code> الإسناد. وبمجرد تعريف متغير، يمكننا تعديل قيمته باستخدام إسنادات القيم المحضة. ومثل تعريفات المتغيرات، يمكن إسناد عدة قيم في إسناد محض واحد.</p>
<p>تُسمّى عناصر التعبير على يسار الرمز <code>=</code> في الإسناد المحض قيمًا وجهةً أو قيمًا هدفًا. ويجب أن تكون قيمًا قابلة للعنونة، أو تعبيرات فهرسة خريطة، أو المعرّف الفارغ (blank identifier). وستُقدَّم عناوين القيم والخرائط في مقالات لاحقة.</p>
<p>الثوابت غير قابلة للتغيير، لذا لا يمكن أن يظهر ثابت على الجانب الأيسر من إسناد محض كقيمة وجهة، بل يمكن أن يظهر فقط على الجانب الأيمن كقيمة مصدر. أما المتغيرات فيمكن استخدامها كقيم مصدر وقيم وجهة معًا، لذا يمكن أن تظهر على جانبي إسنادات القيم المحضة.</p>
<p>يمكن أن يظهر المعرّف الفارغ أيضًا على الجانب الأيسر من إسنادات القيم المحضة كقيمة وجهة، وفي هذه الحالة يعني ذلك أننا نتجاهل قيم الوجهة. ولا يمكن استخدام المعرّفات الفارغة كقيم مصدر في الإسنادات.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> N = <span class="hljs-number">123</span>
<span class="hljs-keyword">var</span> x <span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> y, z <span class="hljs-type">float32</span>

N = <span class="hljs-number">9</span> <span class="hljs-comment">// خطأ: الثابت N غير قابل للتعديل</span>
y = N <span class="hljs-comment">// صحيح: يُستنتج N كقيمة float32</span>
x = y <span class="hljs-comment">// خطأ: عدم تطابق الأنواع</span>
x = N <span class="hljs-comment">// صحيح: يُستنتج N كقيمة int</span>
y = x <span class="hljs-comment">// خطأ: عدم تطابق الأنواع</span>
z = y <span class="hljs-comment">// صحيح</span>
_ = y <span class="hljs-comment">// صحيح</span>

x, y = y, x <span class="hljs-comment">// خطأ: عدم تطابق الأنواع</span>
x, y = <span class="hljs-type">int</span>(y), <span class="hljs-type">float32</span>(x) <span class="hljs-comment">// صحيح</span>
z, y = y, z               <span class="hljs-comment">// صحيح</span>
_, y = y, z               <span class="hljs-comment">// صحيح</span>
z, _ = y, z               <span class="hljs-comment">// صحيح</span>
_, _ = y, z               <span class="hljs-comment">// صحيح</span>
x, y = <span class="hljs-number">69</span>, <span class="hljs-number">1.23</span>           <span class="hljs-comment">// صحيح</span>
</code></pre>
<p>تستخدم الشيفرة في السطر الأخير من المثال أعلاه تحويلات صريحة لجعل قيم الوجهة والمصدر المتقابلة متوافقة. وتُقدَّم أدناه قواعد التحويل الصريح للقيم العددية غير الثابتة. ولا تدعم Go سلسلة الإسناد. على سبيل المثال، الشيفرة التالية غير قانونية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span>
a = b = <span class="hljs-number">123</span> <span class="hljs-comment">// خطأ نحوي</span>
</code></pre>
<h3 id="صيغ-تعريف-المتغيرات-المختصرة">صيغ تعريف المتغيرات المختصرة</h3>
<p>يمكننا أيضًا استخدام صيغ تعريف المتغيرات المختصرة لتعريف المتغيرات. ولا يمكن استخدام تعريفات المتغيرات المختصرة إلا لتعريف المتغيرات المحلية. لنطّلع على مثال يستخدم بعض تعريفات المتغيرات المختصرة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// كلا المتغيرين lang وyear معرَّفان حديثًا.</span>
	lang, year := <span class="hljs-string">&quot;Go language&quot;</span>, <span class="hljs-number">2007</span>

	<span class="hljs-comment">// المتغير createdBy وحده معرَّف جديد.</span>
	<span class="hljs-comment">// أما المتغير year فقد عُرِّف سابقًا، لذا</span>
	<span class="hljs-comment">// تُعدَّل قيمته هنا فقط، أو يمكننا القول</span>
	<span class="hljs-comment">// إنه أُعيد تعريفه.</span>
	year, createdBy := <span class="hljs-number">2009</span>, <span class="hljs-string">&quot;Google Research&quot;</span>

	<span class="hljs-comment">// هذا إسناد محض.</span>
	lang, year = <span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-number">2012</span>

	<span class="hljs-built_in">print</span>(lang, <span class="hljs-string">&quot; is created by &quot;</span>, createdBy)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&quot;, and released at year&quot;</span>, year)
}
</code></pre>
<p>يجب أن يعرّف كل تعريف متغير مختصر متغيرًا جديدًا واحدًا على الأقل.</p>
<p>هناك عدة فروق بين تعريفات المتغيرات المختصرة والقياسية.</p>
<ol>
<li>في صيغة التعريف المختصرة، يجب إغفال الكلمة المفتاحية <code>var</code> وأنواع المتغيرات.</li>
<li>يجب أن تكون علامة الإسناد <code>:=</code> بدلًا من <code>=</code>.</li>
<li>في تعريف المتغير المختصر، يمكن أن تختلط المتغيرات القديمة والجديدة على يسار <code>:=</code>. لكن يجب أن يوجد متغير جديد واحد على الأقل على اليسار.</li>
</ol>
<div class="note">
<div class="note">
<p>لاحظ أنه بالمقارنة مع الإسنادات المحضة، هناك قيد على تعريفات المتغيرات المختصرة. في تعريف المتغير المختصر، يجب أن تكون جميع العناصر على يسار العلامة <code>:=</code> معرّفات محضة. وهذا يعني أن بعض العناصر الأخرى القابلة للإسناد إليها، والتي ستُقدَّم في مقالات أخرى، لا يمكن أن تظهر على يسار <code>:=</code>. وتشمل هذه العناصر المعرّفات المؤهَّلة، وعناصر الحاويات، وفكّ إشارة المؤشرات، ومحدِّدات حقول البنيات. أما الإسنادات المحضة فليس عليها هذا القيد.</p>
</div>
</div>
<h3 id="حول-مصطلح-quotالإسنادquot">حول مصطلح &quot;الإسناد&quot;</h3>
<p>لاحقًا، عند ذكر كلمة &quot;إسناد&quot;، فقد تعني إسنادًا محضًا، أو تعريف متغير مختصرًا، أو مواصفة متغير بقيم ابتدائية في تعريف متغير قياسي. في الواقع، يشمل تعريف أكثر عمومية أيضًا <a href="/article/fundamentals/function-declarations-and-calls#call">تمرير معطيات الدوال</a> الذي سيُقدَّم في مقال لاحق.</p>
<p>نقول إن <code>x</code> قابل للإسناد إلى <code>y</code> إذا كانت الجملة <code>y = x</code> قانونية (تُصرَّف بنجاح). وبافتراض أن نوع <code>y</code> هو <code>Ty</code>، يمكننا أحيانًا، تسهيلًا للوصف، أن نقول أيضًا إن <code>x</code> قابل للإسناد إلى النوع <code>Ty</code>.</p>
<p>عمومًا، إذا كان <code>x</code> قابلًا للإسناد إلى <code>y</code>، فيجب أن يكون <code>y</code> قابلًا للتغيير، وأن يكون نوعا <code>x</code> و<code>y</code> متماثلين أو أن يكون <code>x</code> قابلًا للتحويل ضمنيًا إلى نوع <code>y</code>. وبالطبع، يمكن أن يكون <code>y</code> أيضًا المعرّف الفارغ <code>_</code>.</p>
<h3 id="يجب-استخدام-كل-متغير-محلي-معرف-مرة-واحدة-على-الأقل-استخداما-فعالا">يجب استخدام كل متغير محلي معرَّف مرة واحدة على الأقل استخدامًا فعّالًا</h3>
<p>لاحظ أن مصرِّف Go القياسي وgccgo لا يسمحان معًا بتعريف متغيرات محلية دون استخدامها. أما متغيرات مستوى الحزمة فليس عليها هذا القيد.</p>
<p>إذا استُخدم متغير محلي فقط كقيم وجهة، فسيُعتبر أيضًا غير مستخدم. على سبيل المثال، في البرنامج التالي، يُستخدم <code>r</code> فقط كوجهة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-comment">// بعض المتغيرات على مستوى الحزمة.</span>
<span class="hljs-keyword">var</span> x, y, z = <span class="hljs-number">123</span>, <span class="hljs-literal">true</span>, <span class="hljs-string">&quot;foo&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> q, r = <span class="hljs-number">789</span>, <span class="hljs-literal">false</span>
	r, s := <span class="hljs-literal">true</span>, <span class="hljs-string">&quot;bar&quot;</span>
	r = y <span class="hljs-comment">// r غير مستخدم.</span>
	x = q <span class="hljs-comment">// q مستخدم.</span>
}
</code></pre>
<p>سيؤدي تصريف البرنامج أعلاه إلى أخطاء التصريف التالية (بافتراض أن اسم الملف المصدري هو <code>example-unused.go</code>):</p>
<pre><code>
./example-unused.go:6:6: r declared and not used
./example-unused.go:7:16: s declared and not used
</code></pre>
<p>الإصلاح سهل، إذ يمكننا إسناد <code>r</code> و<code>s</code> إلى معرّفات فارغة لتجنّب أخطاء التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> x, y, z = <span class="hljs-number">123</span>, <span class="hljs-literal">true</span>, <span class="hljs-string">&quot;foo&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> q, r = <span class="hljs-number">789</span>, <span class="hljs-literal">false</span>
	r, s := <span class="hljs-literal">true</span>, <span class="hljs-string">&quot;bar&quot;</span>
	r = y
	x = q

	_, _ = r, s <span class="hljs-comment">// اجعل r وs مستخدمين.</span>
}
</code></pre>
<p>عمومًا، لا يُنصح باستخدام الإصلاح أعلاه في شيفرة الإنتاج. وينبغي استخدامه في مرحلة التطوير/التنقيح فقط. وليست عادة جيدة ترك متغيرات محلية غير مستخدمة في الشيفرة، لأن المتغيرات المحلية غير المستخدمة لها آثار سلبية على كلٍّ من قابلية قراءة الشيفرة وأداء تنفيذ البرنامج.</p>
<h3 id="تؤثر-علاقات-الاعتماد-بين-متغيرات-مستوى-الحزمة-على-ترتيب-تهيئتها">تؤثر علاقات الاعتماد بين متغيرات مستوى الحزمة على ترتيب تهيئتها</h3>
<p>في المثال التالي،</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x, y = a+<span class="hljs-number">1</span>, <span class="hljs-number">5</span>         <span class="hljs-comment">// 8 5</span>
<span class="hljs-keyword">var</span> a, b, c = b+<span class="hljs-number">1</span>, c+<span class="hljs-number">1</span>, y <span class="hljs-comment">// 7 6 5</span>
</code></pre>
<p>يكون ترتيب تهيئة متغيرات مستوى الحزمة هو <code>y = 5</code> ثم <code>c = y</code> ثم <code>b = c+1</code> ثم <code>a = b+1</code> ثم <code>x = a+1</code>.</p>
<p>هنا، الرمز <code>+</code> هو معامل الجمع، وسيُقدَّم في المقال التالي.</p>
<p>لا يمكن أن تعتمد متغيرات مستوى الحزمة على بعضها اعتمادًا دائريًا في تعريفها. وتفشل الشيفرة التالية في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> x, y = y, x
</code></pre>
<h2 id="قابلية-القيم-للعنونة">قابلية القيم للعنونة</h2>
<p>في Go، بعض القيم قابلة للعنونة (أي يوجد عنوان للعثور عليها). وجميع المتغيرات قابلة للعنونة وجميع الثوابت غير قابلة للعنونة. ويمكننا تعلّم المزيد عن العناوين والمؤشرات من مقال <a href="/article/fundamentals/pointer">المؤشرات في Go</a>، وتعلّم قيم أخرى قابلة للعنونة وغير قابلة للعنونة من مقالات أخرى لاحقًا.</p>
<h2 id="التحويلات-الصريحة-على-القيم-العددية-غير-الثابتة">التحويلات الصريحة على القيم العددية غير الثابتة</h2>
<p>في Go، لا يمكن إسناد قيمتين منمَّطتين من نوعين أساسيين مختلفين إحداهما إلى الأخرى. بعبارة أخرى، يجب أن يكون نوعا قيمتي الوجهة والمصدر في الإسناد متماثلين إذا كانت القيمتان كلتاهما قيمتين أساسيتين. وإذا لم يكن نوع القيمة الأساسية المصدر مماثلًا لنوع القيمة الأساسية الوجهة، فيجب تحويل القيمة المصدر صراحةً إلى نوع قيمة الوجهة.</p>
<p>كما ذُكر أعلاه، يمكن تحويل قيم الأعداد الصحيحة غير الثابتة إلى نصوص. وهنا نقدّم حالتين قانونيتين إضافيتين للتحويلات المتعلقة بالقيم العددية غير الثابتة.</p>
<ul>
<li>يمكن تحويل القيم العشرية والصحيحة غير الثابتة صراحةً إلى أي أنواع عشرية وصحيحة أخرى.</li>
<li>يمكن تحويل القيم المركّبة غير الثابتة صراحةً إلى أي أنواع مركّبة أخرى.</li>
</ul>
<p>بخلاف تحويلات الأعداد الثابتة، يُسمح بالتجاوزات في تحويلات الأعداد غير الثابتة. وعند تحويل قيمة عشرية غير ثابتة إلى عدد صحيح، يُسمح أيضًا بالتقريب. وإذا لم تتجاوز قيمة عشرية غير ثابتة سعة نوع صحيح، فسيُهمَل الجزء الكسري من القيمة العشرية (باتجاه الصفر) عند تحويلها إلى النوع الصحيح.</p>
<p>في جميع التحويلات غير الثابتة التي تتضمن قيمًا عشرية أو مركّبة، إذا لم يستطع نوع النتيجة تمثيل القيمة، فإن التحويل ينجح لكن قيمة النتيجة تعتمد على التنفيذ.</p>
<p>في المثال التالي، لا يعمل التحويلان الضمنيان المقصودان في السطر 7 والسطر 18. كما أن التحويلين الصريحين في السطر 5 والسطر 16 غير مسموح بهما أيضًا.</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> a = <span class="hljs-number">-1.23</span>
<span class="hljs-comment">// يُستنتج نوع b على أنه float64.</span>
<span class="hljs-keyword">var</span> b = a
<span class="hljs-comment">// خطأ: الثابت 1.23 مقتطع إلى عدد صحيح.</span>
<span class="hljs-keyword">var</span> x = <span class="hljs-type">int32</span>(a)
<span class="hljs-comment">// خطأ: لا يمكن إسناد float64 إلى int32.</span>
<span class="hljs-keyword">var</span> y <span class="hljs-type">int32</span> = b
<span class="hljs-comment">// صحيح: z == -1، ونوع z هو int32.</span>
<span class="hljs-comment">//       يُهمَل الجزء الكسري من b.</span>
<span class="hljs-keyword">var</span> z = <span class="hljs-type">int32</span>(b)

<span class="hljs-keyword">const</span> k <span class="hljs-type">int16</span> = <span class="hljs-number">255</span>
<span class="hljs-comment">// يُستنتج نوع n على أنه int16.</span>
<span class="hljs-keyword">var</span> n = k
<span class="hljs-comment">// خطأ: الثابت 256 يتجاوز سعة uint8.</span>
<span class="hljs-keyword">var</span> f = <span class="hljs-type">uint8</span>(k + <span class="hljs-number">1</span>)
<span class="hljs-comment">// خطأ: لا يمكن إسناد int16 إلى uint8.</span>
<span class="hljs-keyword">var</span> g <span class="hljs-type">uint8</span> = n + <span class="hljs-number">1</span>
<span class="hljs-comment">// صحيح: h == 0، ونوع h هو uint8.</span>
<span class="hljs-comment">//       n+1 يتجاوز سعة uint8 ويُقتطع.</span>
<span class="hljs-keyword">var</span> h = <span class="hljs-type">uint8</span>(n + <span class="hljs-number">1</span>)

</code></pre>
<p>يمكننا اعتبار أن القيمة <code>a</code> في السطر 3 تُحوَّل ضمنيًا إلى نوعها الافتراضي (<code>float64</code>)، فيُستنتج نوع <code>b</code> على أنه <code>float64</code>. وستُقدَّم المزيد من قواعد التحويل الضمني في مقالات أخرى لاحقًا.</p>
<h2 id="نطاقات-المتغيرات-والثوابت-المسماة">نطاقات المتغيرات والثوابت المسمّاة</h2>
<p>في Go، يمكننا استخدام زوج من <code>{</code> و<code>}</code> لتكوين كتلة شيفرة. ويمكن لكتلة الشيفرة أن تضمّ كتل شيفرة أخرى. وسيحجب متغير أو ثابت مسمّى معرَّف في كتلة شيفرة داخلية المتغيرات والثوابت المعرَّفة بالاسم نفسه في كتل الشيفرة الخارجية. على سبيل المثال، يعرّف البرنامج التالي ثلاثة متغيرات متمايزة، جميعها تسمّى <code>x</code>. ويحجب المتغير <code>x</code> الداخلي المتغير الخارجي.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> y = <span class="hljs-number">789</span>
<span class="hljs-keyword">var</span> x <span class="hljs-type">int</span> = <span class="hljs-number">123</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// المتغير x يحجب متغير مستوى</span>
	<span class="hljs-comment">// الحزمة x المعرَّف أعلاه.</span>
	<span class="hljs-keyword">var</span> x = <span class="hljs-literal">true</span>

	<span class="hljs-comment">// كتلة شيفرة متداخلة.</span>
	{
		<span class="hljs-comment">// هنا، كلا المتغيرين x وy على اليسار</span>
		<span class="hljs-comment">// معرَّف جديد. أما الموجودان على اليمين</span>
		<span class="hljs-comment">// فمعرَّفان في كتل خارجية.</span>
		x, y := x, y

		<span class="hljs-comment">// في كتلة الشيفرة هذه، يحجب المتغيران x وy</span>
		<span class="hljs-comment">// المعرَّفان حديثًا المعرّفات المماثلة</span>
		<span class="hljs-comment">// في الاسم المعرَّفة خارجيًا.</span>
		x, z := !x, y/<span class="hljs-number">10</span> <span class="hljs-comment">// z وحده معرَّف جديد</span>
		y /= <span class="hljs-number">100</span>
		<span class="hljs-built_in">println</span>(x, y, z) <span class="hljs-comment">// false 7 78</span>
	}
	<span class="hljs-built_in">println</span>(x) <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(z) <span class="hljs-comment">// خطأ: z غير معرَّف.</span>
}
</code></pre>
<p>نطاق متغير على مستوى الحزمة (أو ثابت مسمّى) هو الحزمة بأكملها التي عُرِّف فيها المتغير (أو الثابت المسمّى). ويبدأ نطاق المتغير المحلي (أو الثابت المسمّى) من نهاية تعريفه وينتهي عند نهاية كتلة الشيفرة الحاوية له الأكثر عمقًا. ولهذا لا يُصرَّف السطر الأخير في الدالة <code>main</code> في المثال أعلاه.</p>
<p>وستُشرح كتل الشيفرة ونطاقات المعرّفات بالتفصيل في <a href="/article/fundamentals/blocks-and-scopes">الكتل والنطاقات</a> لاحقًا.</p>
<h2 id="المزيد-عن-تعريفات-الثوابت">المزيد عن تعريفات الثوابت</h2>
<h3 id="يمكن-أن-تتجاوز-قيمة-ثابت-غير-منمط-نوعه-الافتراضي">يمكن أن تتجاوز قيمة ثابت غير منمَّط نوعه الافتراضي</h3>
<p>على سبيل المثال، تُصرَّف الشيفرة التالية بنجاح.</p>
<pre><code class="language-go">
<span class="hljs-comment">// ثلاثة ثوابت مسمّاة غير منمَّطة. قيمها</span>
<span class="hljs-comment">// المربوطة تتجاوز جميعها أنواعها</span>
<span class="hljs-comment">// الافتراضية. وهذا مسموح به.</span>
<span class="hljs-keyword">const</span> n = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">64</span>          <span class="hljs-comment">// يتجاوز سعة int</span>
<span class="hljs-keyword">const</span> r = <span class="hljs-string">&#x27;a&#x27;</span> + <span class="hljs-number">0x7FFFFFFF</span> <span class="hljs-comment">// يتجاوز سعة rune</span>
<span class="hljs-keyword">const</span> x = <span class="hljs-number">2e+308</span>           <span class="hljs-comment">// يتجاوز سعة float64</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	_ = n &gt;&gt; <span class="hljs-number">2</span>
	_ = r - <span class="hljs-number">0x7FFFFFFF</span>
	_ = x / <span class="hljs-number">2</span>
}
</code></pre>
<p>لكن الشيفرة التالية لا تُصرَّف، لأن الثوابت كلها منمَّطة.</p>
<pre><code class="language-go">
<span class="hljs-comment">// ثلاثة ثوابت مسمّاة منمَّطة. لا يُسمح</span>
<span class="hljs-comment">// لقيمها المربوطة بتجاوز أنواعها</span>
<span class="hljs-comment">// الافتراضية. والأسطر الثلاثة</span>
<span class="hljs-comment">// كلها تفشل في التصريف.</span>
<span class="hljs-keyword">const</span> n <span class="hljs-type">int</span> = <span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">64</span>           <span class="hljs-comment">// يتجاوز سعة int</span>
<span class="hljs-keyword">const</span> r <span class="hljs-type">rune</span> = <span class="hljs-string">&#x27;a&#x27;</span> + <span class="hljs-number">0x7FFFFFFF</span> <span class="hljs-comment">// يتجاوز سعة rune</span>
<span class="hljs-keyword">const</span> x <span class="hljs-type">float64</span> = <span class="hljs-number">2e+308</span>        <span class="hljs-comment">// يتجاوز سعة float64</span>
</code></pre>
<h3 id="يستبدل-كل-معرف-ثابت-مسمى-بالقيمة-الحرفية-المربوطة-به-في-وقت-التصريف">يُستبدل كل معرّف ثابت مسمّى بالقيمة الحرفية المربوطة به في وقت التصريف</h3>
<p>يمكن النظر إلى تعريفات الثوابت على أنها وحدات ماكرو <code>#define</code> محسَّنة في لغة C. فتعريف الثابت يعرّف ثابتًا مسمّى يمثّل قيمة حرفية. وستُستبدل جميع مواضع ظهور الثابت المسمّى بالقيمة الحرفية التي يمثّلها في وقت التصريف.</p>
<p>إذا كان المعامَلان به في عملية معامل ثابتين معًا، فستُقيَّم العملية في وقت التصريف. يُرجى قراءة المقال التالي <a href="/article/fundamentals/operators">المعاملات الشائعة</a> للتفاصيل.</p>
<p>على سبيل المثال، في وقت التصريف، ستُعتبر الشيفرة التالية</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">const</span> X = <span class="hljs-number">3</span>
<span class="hljs-keyword">const</span> Y = X + X
<span class="hljs-keyword">var</span> a = X

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	b := Y
	<span class="hljs-built_in">println</span>(a, b, X, Y)
}
</code></pre>
<p>كما يلي</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">var</span> a = <span class="hljs-number">3</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	b := <span class="hljs-number">6</span>
	<span class="hljs-built_in">println</span>(a, b, <span class="hljs-number">3</span>, <span class="hljs-number">6</span>)
}
</code></pre>
`,c={slug:s,group:n,title:a,headings:p,html:l};export{c as default,n as group,p as headings,l as html,s as slug,a as title};
