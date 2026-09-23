const s="container",n="fundamentals",a="المصفوفات والشرائح والخرائط في Go",p=[{depth:2,id:"نظرة-عامة-مبسطة-على-أنواع-الحاويات-وقيمها",text:"نظرة عامة مبسّطة على أنواع الحاويات وقيمها"},{depth:2,id:"التمثيلات-الحرفية-لأنواع-الحاويات-غير-المسماة",text:"التمثيلات الحرفية لأنواع الحاويات غير المسمّاة"},{depth:2,id:"القيم-الحرفية-للحاويات",text:"القيم الحرفية للحاويات"},{depth:2,id:"التمثيلات-الحرفية-للقيم-الصفرية-لأنواع-الحاويات",text:"التمثيلات الحرفية للقيم الصفرية لأنواع الحاويات"},{depth:2,id:"القيم-الحرفية-المركبة-غير-قابلة-لأخذ-العناوين-لكن-يمكن-أخذ-عناوينها",text:"القيم الحرفية المركّبة غير قابلة لأخذ العناوين لكن يمكن أخذ عناوينها"},{depth:2,id:"يمكن-تبسيط-القيم-الحرفية-المركبة-المتداخلة",text:"يمكن تبسيط القيم الحرفية المركّبة المتداخلة"},{depth:2,id:"مقارنة-قيم-الحاويات",text:"مقارنة قيم الحاويات"},{depth:2,id:"التحقق-من-أطوال-وسعات-قيم-الحاويات",text:"التحقق من أطوال وسعات قيم الحاويات"},{depth:2,id:"استرجاع-عناصر-الحاويات-وتعديلها",text:"استرجاع عناصر الحاويات وتعديلها"},{depth:2,id:"تذكر-تعريف-البنية-الداخلية-لأنواع-الشرائح",text:"تذكّر تعريف البنية الداخلية لأنواع الشرائح"},{depth:2,id:"إسنادات-الحاويات",text:"إسنادات الحاويات"},{depth:2,id:"إلحاق-عناصر-الحاويات-وحذفها",text:"إلحاق عناصر الحاويات وحذفها"},{depth:2,id:"إنشاء-الشرائح-والخرائط-بالدالة-المدمجة-make",text:"إنشاء الشرائح والخرائط بالدالة المدمجة make"},{depth:2,id:"تخصيص-الحاويات-بالدالة-المدمجة-new",text:"تخصيص الحاويات بالدالة المدمجة new"},{depth:2,id:"قابلية-أخذ-عناوين-عناصر-الحاويات",text:"قابلية أخذ عناوين عناصر الحاويات"},{depth:2,id:"اشتقاق-الشرائح-من-المصفوفات-والشرائح",text:"اشتقاق الشرائح من المصفوفات والشرائح"},{depth:2,id:"تحويل-الشريحة-إلى-مؤشر-مصفوفة",text:"تحويل الشريحة إلى مؤشر مصفوفة"},{depth:2,id:"تحويل-الشريحة-إلى-مصفوفة",text:"تحويل الشريحة إلى مصفوفة"},{depth:2,id:"نسخ-عناصر-الشرائح-بالدالة-المدمجة-copy",text:"نسخ عناصر الشرائح بالدالة المدمجة copy"},{depth:2,id:"التكرار-على-عناصر-الحاويات",text:"التكرار على عناصر الحاويات"},{depth:2,id:"استخدام-مؤشرات-المصفوفات-كمصفوفات",text:"استخدام مؤشرات المصفوفات كمصفوفات"},{depth:2,id:"استخدام-الدالة-المدمجة-clear-لمسح-مدخلات-الخريطة-وإعادة-ضبط-عناصر-الشريحة",text:"استخدام الدالة المدمجة clear لمسح مُدخلات الخريطة وإعادة ضبط عناصر الشريحة"},{depth:2,id:"تحسين-memclr",text:"تحسين memclr"},{depth:2,id:"قد-تقيم-استدعاءات-الدالتين-المدمجتين-len-وcap-في-وقت-التصريف",text:"قد تُقيَّم استدعاءات الدالتين المدمجتين len وcap في وقت التصريف"},{depth:2,id:"تعديل-خاصيتي-الطول-والسعة-لقيمة-شريحة-بشكل-فردي",text:"تعديل خاصيتَي الطول والسعة لقيمة شريحة بشكل فردي"},{depth:2,id:"مزيد-من-معالجات-الشرائح",text:"مزيد من معالجات الشرائح"},{depth:2,id:"استخدام-الخرائط-لمحاكاة-المجموعات",text:"استخدام الخرائط لمحاكاة المجموعات"},{depth:2,id:"العمليات-المتعلقة-بالحاويات-ليست-متزامنة-داخليا",text:"العمليات المتعلقة بالحاويات ليست متزامنة داخلياً"}],l=`<p>بالمعنى الدقيق، هناك ثلاثة أنواع من أنواع الحاويات من مواطني الدرجة الأولى في Go، هي المصفوفة والشريحة والخريطة. أحياناً يمكن أيضاً النظر إلى النصوص والقنوات على أنها أنواع حاويات، لكن هذا المقال لن يتطرق إلى هذين النوعين. جميع أنواع الحاويات التي يتحدث عنها المقال الحالي هي المصفوفات والشرائح والخرائط.</p>
<p>توجد تفاصيل كثيرة متعلقة بالحاويات في Go. سيسردها هذا المقال واحدة واحدة.</p>
<h2 id="نظرة-عامة-مبسطة-على-أنواع-الحاويات-وقيمها">نظرة عامة مبسّطة على أنواع الحاويات وقيمها</h2>
<p>تُستخدم كل قيمة من الأنواع الثلاثة لتخزين مجموعة من قيم العناصر. أنواع جميع العناصر المخزنة في قيمة حاوية متطابقة. ويُسمى النوع المتطابق نوع العنصر (element type) الخاص بـ (نوع الحاوية الخاص بـ) قيمة الحاوية.</p>
<p>لكل عنصر في حاوية مفتاح مرتبط به. يمكن الوصول إلى قيمة عنصر أو تعديلها عبر مفتاحه المرتبط. يجب أن تكون أنواع مفاتيح أنواع الخرائط <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">أنواعاً قابلة للمقارنة</a>. أنواع مفاتيح أنواع المصفوفات والشرائح كلها النوع المدمج <code>int</code>. ومفاتيح عناصر مصفوفة أو شريحة هي أعداد صحيحة غير سالبة تحدد مواضع هذه العناصر في المصفوفة أو الشريحة. وغالباً ما تُسمى المفاتيح الصحيحة غير السالبة فهارس (indexes).</p>
<p>لكل قيمة حاوية خاصية طول (length) تشير إلى عدد العناصر المخزنة في تلك الحاوية. النطاق الصالح للمفاتيح الصحيحة لقيمة مصفوفة أو شريحة هو من الصفر (شاملاً) إلى الطول (غير شامل) للمصفوفة أو الشريحة. ولكل قيمة من نوع خريطة، يمكن أن تكون قيم مفاتيح تلك الخريطة أي قيمة من نوع مفتاح نوع الخريطة.</p>
<p>توجد أيضاً اختلافات كثيرة بين أنواع الحاويات الثلاثة. معظم هذه الاختلافات تنشأ من الاختلافات بين تخطيطات ذاكرة القيم للأنواع الثلاثة. تعلمنا من المقال السابق، <a href="/article/fundamentals/value-part">أجزاء القيمة</a>، أن قيمة مصفوفة تتكون من جزء مباشر واحد فقط، بينما قد تحتوي قيمة شريحة أو خريطة على جزء أساسي (underlying part) يُشار إليه من الجزء المباشر لقيمة الشريحة أو الخريطة.</p>
<p>تُخزَّن عناصر المصفوفة أو الشريحة معاً بشكل متجاور في قطعة ذاكرة متصلة. بالنسبة للمصفوفة، فإن قطعة الذاكرة المتصلة تستضيف الجزء المباشر من المصفوفة. وبالنسبة للشريحة، فإن قطعة الذاكرة المتصلة تستضيف الجزء الأساسي غير المباشر من الشريحة. ويعتمد تنفيذ الخرائط في المصرِّف/وقت التشغيل القياسي لـ Go على خوارزمية الجدول المبعثر (hashtable). لذا فإن جميع عناصر الخريطة تُخزَّن أيضاً في قطعة ذاكرة متصلة أساسية، لكنها قد لا تكون متجاورة. وقد توجد ثقوب (فجوات) كثيرة داخل قطعة الذاكرة المتصلة. وخوارزمية شائعة أخرى لتنفيذ الخرائط هي خوارزمية الشجرة الثنائية (binary tree). وأياً كانت الخوارزمية المستخدمة، فإن المفاتيح المرتبطة بعناصر الخريطة تُخزَّن أيضاً في (الأجزاء الأساسية لـ) الخريطة.</p>
<p>يمكننا الوصول إلى عنصر عبر مفتاحه. التعقيدات الزمنية للوصول إلى العناصر في جميع قيم الحاويات هي <code>O(1)</code> كلها، مع أن الوصول إلى عناصر الخرائط أبطأ عموماً عدة مرات من الوصول إلى عناصر المصفوفات والشرائح. لكن للخرائط ميزتان على المصفوفات والشرائح:</p>
<ul>
<li>يمكن أن تكون أنواع مفاتيح الخرائط أي أنواع قابلة للمقارنة.</li>
<li>تستهلك الخرائط ذاكرة أقل بكثير من المصفوفات والشرائح إذا كانت معظم العناصر قيماً صفرية.</li>
</ul>
<p>تعلمنا من المقال السابق أن الأجزاء الأساسية للقيمة لا تُنسخ عند نسخ القيمة. بعبارة أخرى، إذا كانت لقيمة ما أجزاء أساسية، فإن نسخة القيمة ستشارك الأجزاء الأساسية مع القيمة. هذا هو السبب الجذري للعديد من اختلافات السلوك بين قيم المصفوفات وقيم الشرائح/الخرائط. وستُقدَّم اختلافات السلوك هذه أدناه.</p>
<h2 id="التمثيلات-الحرفية-لأنواع-الحاويات-غير-المسماة">التمثيلات الحرفية لأنواع الحاويات غير المسمّاة</h2>
<p>التمثيلات الحرفية لأنواع الحاويات الثلاثة غير المسمّاة:</p>
<ul>
<li>أنواع المصفوفات: <code>[N]T</code></li>
<li>أنواع الشرائح: <code>[]T</code></li>
<li>أنواع الخرائط: <code>map[K]T</code> حيث</li>
<li><code>T</code> نوع اعتباطي. يحدد نوع العنصر لنوع الحاوية. ولا يمكن تخزين إلا قيم النوع المحدد كقيم عناصر لقيم نوع الحاوية.</li>
<li>يجب أن يكون <code>N</code> ثابتاً صحيحاً غير سالب. يحدد عدد العناصر المخزنة في أي قيمة من نوع مصفوفة، ويمكن تسميته طول نوع المصفوفة. هذا يعني أن طول نوع مصفوفة جزء أصيل من نوع المصفوفة. مثلاً، <code>[5]int</code> و<code>[8]int</code> نوعان مختلفان من المصفوفات.</li>
<li><code>K</code> نوع اعتباطي قابل للمقارنة. يحدد نوع المفتاح لنوع خريطة. معظم الأنواع في Go قابلة للمقارنة، والأنواع غير القابلة للمقارنة <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">مذكورة هنا</a>.</li>
</ul>
<p>إليك بعض الأمثلة على التمثيلات الحرفية لأنواع الحاويات:</p>
<pre><code class="language-go">
<span class="hljs-keyword">const</span> Size = <span class="hljs-number">32</span>

<span class="hljs-keyword">type</span> Person <span class="hljs-keyword">struct</span> {
	name <span class="hljs-type">string</span>
	age  <span class="hljs-type">int</span>
}

<span class="hljs-comment">/* أنواع المصفوفات */</span>

[<span class="hljs-number">5</span>]<span class="hljs-type">string</span>
[Size]<span class="hljs-type">int</span>
<span class="hljs-comment">// نوع العنصر هو نوع شريحة: []byte</span>
[<span class="hljs-number">16</span>][]<span class="hljs-type">byte</span>
<span class="hljs-comment">// نوع العنصر هو نوع بنية: Person</span>
[<span class="hljs-number">100</span>]Person

<span class="hljs-comment">/* أنواع الشرائح */</span>

[]<span class="hljs-type">bool</span>
[]<span class="hljs-type">int64</span>
<span class="hljs-comment">// نوع العنصر هو نوع خريطة: map[int]bool</span>
[]<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
<span class="hljs-comment">// نوع العنصر هو نوع مؤشر: *int</span>
[]*<span class="hljs-type">int</span>

<span class="hljs-comment">/* أنواع الخرائط */</span>

<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
<span class="hljs-comment">// نوع العنصر هو نوع مصفوفة: [6]string</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">int16</span>][<span class="hljs-number">6</span>]<span class="hljs-type">string</span>
<span class="hljs-comment">// نوع العنصر هو نوع شريحة: []string</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">bool</span>][]<span class="hljs-type">string</span>
<span class="hljs-comment">// نوع العنصر هو نوع مؤشر: *int8،</span>
<span class="hljs-comment">// ونوع المفتاح هو نوع بنية.</span>
<span class="hljs-keyword">map</span>[<span class="hljs-keyword">struct</span>{x <span class="hljs-type">int</span>}]*<span class="hljs-type">int8</span>
</code></pre>
<p>إن <a href="/article/fundamentals/type-system-overview#value-size">أحجام</a> جميع أنواع الشرائح متماثلة. وأحجام جميع أنواع الخرائط متماثلة أيضاً. أما حجم نوع المصفوفة فيعتمد على طوله وحجم نوع عنصره. وحجم نوع مصفوفة بطول صفر أو نوع مصفوفة بنوع عنصر بحجم صفر هو صفر.</p>
<h2 id="القيم-الحرفية-للحاويات">القيم الحرفية للحاويات</h2>
<p>مثل قيم البنى، يمكن أيضاً تمثيل قيم الحاويات بالقيم الحرفية المركّبة (composite literals)، <code>T{...}</code>، حيث يشير <code>T</code> إلى نوع الحاوية (باستثناء القيم الصفرية لأنواع الشرائح والخرائط). وإليك بعض الأمثلة:</p>
<pre><code class="language-go">
<span class="hljs-comment">// قيمة مصفوفة تحتوي أربع قيم منطقية.</span>
[<span class="hljs-number">4</span>]<span class="hljs-type">bool</span>{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}

<span class="hljs-comment">// قيمة شريحة تحتوي ثلاث كلمات.</span>
[]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;break&quot;</span>, <span class="hljs-string">&quot;continue&quot;</span>, <span class="hljs-string">&quot;fallthrough&quot;</span>}

<span class="hljs-comment">// قيمة خريطة تحتوي بعض أزواج المفتاح-القيمة.</span>
<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;C&quot;</span>: <span class="hljs-number">1972</span>, <span class="hljs-string">&quot;Python&quot;</span>: <span class="hljs-number">1991</span>, <span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">2009</span>}
</code></pre>
<p>يُسمى كل زوج مفتاح-عنصر بين القوسين لقيمة حرفية مركّبة لخريطة أيضاً مُدخَلاً (entry).</p>
<p>توجد عدة صيغ مختلفة للقيم الحرفية المركّبة للمصفوفات والشرائح:</p>
<pre><code class="language-go">
<span class="hljs-comment">// القيم الحرفية المركّبة للشرائح التالية</span>
<span class="hljs-comment">// متكافئة مع بعضها.</span>
[]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;break&quot;</span>, <span class="hljs-string">&quot;continue&quot;</span>, <span class="hljs-string">&quot;fallthrough&quot;</span>}
[]<span class="hljs-type">string</span>{<span class="hljs-number">0</span>: <span class="hljs-string">&quot;break&quot;</span>, <span class="hljs-number">1</span>: <span class="hljs-string">&quot;continue&quot;</span>, <span class="hljs-number">2</span>: <span class="hljs-string">&quot;fallthrough&quot;</span>}
[]<span class="hljs-type">string</span>{<span class="hljs-number">2</span>: <span class="hljs-string">&quot;fallthrough&quot;</span>, <span class="hljs-number">1</span>: <span class="hljs-string">&quot;continue&quot;</span>, <span class="hljs-number">0</span>: <span class="hljs-string">&quot;break&quot;</span>}
[]<span class="hljs-type">string</span>{<span class="hljs-number">2</span>: <span class="hljs-string">&quot;fallthrough&quot;</span>, <span class="hljs-number">0</span>: <span class="hljs-string">&quot;break&quot;</span>, <span class="hljs-string">&quot;continue&quot;</span>}

<span class="hljs-comment">// القيم الحرفية المركّبة للمصفوفات التالية</span>
<span class="hljs-comment">// متكافئة مع بعضها.</span>
[<span class="hljs-number">4</span>]<span class="hljs-type">bool</span>{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}
[<span class="hljs-number">4</span>]<span class="hljs-type">bool</span>{<span class="hljs-number">0</span>: <span class="hljs-literal">false</span>, <span class="hljs-number">1</span>: <span class="hljs-literal">true</span>, <span class="hljs-number">2</span>: <span class="hljs-literal">true</span>, <span class="hljs-number">3</span>: <span class="hljs-literal">false</span>}
[<span class="hljs-number">4</span>]<span class="hljs-type">bool</span>{<span class="hljs-number">1</span>: <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>}
[<span class="hljs-number">4</span>]<span class="hljs-type">bool</span>{<span class="hljs-number">2</span>: <span class="hljs-literal">true</span>, <span class="hljs-number">1</span>: <span class="hljs-literal">true</span>}
[...]<span class="hljs-type">bool</span>{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}
[...]<span class="hljs-type">bool</span>{<span class="hljs-number">3</span>: <span class="hljs-literal">false</span>, <span class="hljs-number">1</span>: <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>}
</code></pre>
<p>في القيمتين الحرفيتين الأخيرتين، تعني <code>...</code> أننا نريد أن يستنتج المصرِّف الأطوال لقيم المصفوفات المقابلة.</p>
<p>نعلم من الأمثلة أعلاه أن فهارس العناصر (المفاتيح) اختيارية في القيم الحرفية المركّبة للمصفوفات والشرائح. وفي القيمة الحرفية المركّبة لمصفوفة أو شريحة،</p>
<ul>
<li>إذا كان الفهرس موجوداً، فلا يلزم أن يكون قيمة مُنمّطة من نوع المفتاح <code>int</code>، لكن يجب أن يكون ثابتاً غير سالب قابلاً للتمثيل كقيمة من النوع <code>int</code>. وإذا كان مُنمّطاً، فيجب أن يكون نوعه <a href="/article/fundamentals/basic-types-and-value-literals#overview">نوعاً صحيحاً أساسياً</a>.</li>
<li>العنصر الذي يكون فهرسه غائباً يستخدم فهرس العنصر السابق زائد واحد كفهرس له.</li>
<li>إذا كان فهرس العنصر الأول غائباً، فإن فهرسه صفر.</li>
</ul>
<p>يجب ألا تكون مفاتيح المُدخلات في القيمة الحرفية لخريطة غائبة، ويمكن أن تكون غير ثوابت.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> a <span class="hljs-type">uint</span> = <span class="hljs-number">1</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[<span class="hljs-type">uint</span>]<span class="hljs-type">int</span> {a : <span class="hljs-number">123</span>} <span class="hljs-comment">// لا مشكلة</span>

<span class="hljs-comment">// السطران التاليان يفشلان في التصريف،</span>
<span class="hljs-comment">// لأن &quot;a&quot; ليس مفتاحاً/فهرساً ثابتاً.</span>
<span class="hljs-keyword">var</span> _ = []<span class="hljs-type">int</span>{a: <span class="hljs-number">100</span>}  <span class="hljs-comment">// خطأ</span>
<span class="hljs-keyword">var</span> _ = [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{a: <span class="hljs-number">100</span>} <span class="hljs-comment">// خطأ</span>
</code></pre>
<p>المفاتيح الثابتة في قيمة حرفية مركّبة واحدة محددة <a href="/article/fundamentals/details#constant-keys-in-composite-literals">لا يمكن أن تتكرر</a>.</p>
<h2 id="التمثيلات-الحرفية-للقيم-الصفرية-لأنواع-الحاويات">التمثيلات الحرفية للقيم الصفرية لأنواع الحاويات</h2>
<p>مثل البنى، يمكن تمثيل القيمة الصفرية لنوع مصفوفة <code>A</code> بالقيمة الحرفية المركّبة <code>A{}</code>. مثلاً، يمكن الإشارة إلى القيمة الصفرية للنوع <code>[100]int</code> بالشكل <code>[100]int{}</code>. وجميع العناصر المخزنة في القيمة الصفرية لنوع مصفوفة هي قيم صفرية لنوع عنصر نوع المصفوفة.</p>
<p>ومثل أنواع المؤشرات، تُمثَّل القيم الصفرية لجميع أنواع الشرائح والخرائط بالمعرّف المُعلَن مسبقاً <code>nil</code>.</p>
<p>بالمناسبة، هناك أنواع أخرى أيضاً تُمثَّل قيمها الصفرية بـ <code>nil</code>، منها أنواع الدوال والقنوات والواجهات التي ستُقدَّم لاحقاً.</p>
<p>عند تعريف متغير مصفوفة دون تحديد قيمة ابتدائية، تكون الذاكرة قد خُصِّصت لعناصر قيمة المصفوفة الصفرية. أما ذاكرة عناصر قيمة شريحة أو خريطة بقيمة <code>nil</code> فلم تُخصَّص بعد.</p>
<p>لاحظ أن <code>[]T{}</code> تمثل قيمة شريحة فارغة (بعناصر معدومة) من نوع الشريحة <code>[]T</code>، وهي مختلفة عن <code>[]T(nil)</code>. والوضع نفسه ينطبق على <code>map[K]T{}</code> و<code>map[K]T(nil)</code>.</p>
<h2 id="القيم-الحرفية-المركبة-غير-قابلة-لأخذ-العناوين-لكن-يمكن-أخذ-عناوينها">القيم الحرفية المركّبة غير قابلة لأخذ العناوين لكن يمكن أخذ عناوينها</h2>
<p>تعلمنا سابقاً أن <a href="/article/fundamentals/struct#take-composite-literal-address">عناوين القيم الحرفية المركّبة للبنى يمكن أخذها مباشرة</a>. ولا استثناء هنا للقيم الحرفية المركّبة للحاويات.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	pm := &amp;<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;C&quot;</span>: <span class="hljs-number">1972</span>, <span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">2009</span>}
	ps := &amp;[]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;break&quot;</span>, <span class="hljs-string">&quot;continue&quot;</span>}
	pa := &amp;[...]<span class="hljs-type">bool</span>{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, pm) <span class="hljs-comment">// *map[string]int</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, ps) <span class="hljs-comment">// *[]string</span>
	fmt.Printf(<span class="hljs-string">&quot;%T\\n&quot;</span>, pa) <span class="hljs-comment">// *[4]bool</span>
}
</code></pre>
<h2 id="يمكن-تبسيط-القيم-الحرفية-المركبة-المتداخلة">يمكن تبسيط القيم الحرفية المركّبة المتداخلة</h2>
<p>إذا كانت قيمة حرفية مركّبة تحتوي على قيم حرفية مركّبة أخرى متداخلة كثيرة، فيمكن تبسيط تلك القيم الحرفية المركّبة المتداخلة إلى الصيغة <code>{...}</code>.</p>
<p>مثلاً، قيمة الشريحة الحرفية</p>
<pre><code class="language-go">
<span class="hljs-comment">// قيمة شريحة من نوع نوع عنصره</span>
<span class="hljs-comment">// *[4]byte. نوع العنصر هو نوع مؤشر</span>
<span class="hljs-comment">// نوعه الأساسي [4]byte. والنوع الأساسي</span>
<span class="hljs-comment">// هو نوع مصفوفة نوع عنصره &quot;byte&quot;.</span>
<span class="hljs-keyword">var</span> heads = []*[<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>{
	&amp;[<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;P&#x27;</span>, <span class="hljs-string">&#x27;N&#x27;</span>, <span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27; &#x27;</span>},
	&amp;[<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27;I&#x27;</span>, <span class="hljs-string">&#x27;F&#x27;</span>, <span class="hljs-string">&#x27; &#x27;</span>},
	&amp;[<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>{<span class="hljs-string">&#x27;J&#x27;</span>, <span class="hljs-string">&#x27;P&#x27;</span>, <span class="hljs-string">&#x27;E&#x27;</span>, <span class="hljs-string">&#x27;G&#x27;</span>},
}
</code></pre>
<p>يمكن تبسيطها إلى</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> heads = []*[<span class="hljs-number">4</span>]<span class="hljs-type">byte</span>{
	{<span class="hljs-string">&#x27;P&#x27;</span>, <span class="hljs-string">&#x27;N&#x27;</span>, <span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27; &#x27;</span>},
	{<span class="hljs-string">&#x27;G&#x27;</span>, <span class="hljs-string">&#x27;I&#x27;</span>, <span class="hljs-string">&#x27;F&#x27;</span>, <span class="hljs-string">&#x27; &#x27;</span>},
	{<span class="hljs-string">&#x27;J&#x27;</span>, <span class="hljs-string">&#x27;P&#x27;</span>, <span class="hljs-string">&#x27;E&#x27;</span>, <span class="hljs-string">&#x27;G&#x27;</span>},
}
</code></pre>
<p>وقيمة المصفوفة الحرفية في المثال التالي</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> language <span class="hljs-keyword">struct</span> {
	name <span class="hljs-type">string</span>
	year <span class="hljs-type">int</span>
}

<span class="hljs-keyword">var</span> _ = [...]language{
	language{<span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-number">1972</span>},
	language{<span class="hljs-string">&quot;Python&quot;</span>, <span class="hljs-number">1991</span>},
	language{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-number">2009</span>},
}
</code></pre>
<p>يمكن تبسيطها إلى</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = [...]language{
	{<span class="hljs-string">&quot;C&quot;</span>, <span class="hljs-number">1972</span>},
	{<span class="hljs-string">&quot;Python&quot;</span>, <span class="hljs-number">1991</span>},
	{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-number">2009</span>},
}
</code></pre>
<p>وقيمة الخريطة الحرفية في المثال التالي</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> LangCategory <span class="hljs-keyword">struct</span> {
	dynamic <span class="hljs-type">bool</span>
	strong  <span class="hljs-type">bool</span>
}

<span class="hljs-comment">// قيمة من نوع خريطة نوع مفتاحها</span>
<span class="hljs-comment">// نوع بنية ونوع عنصرها</span>
<span class="hljs-comment">// نوع خريطة آخر &quot;map[string]int&quot;.</span>
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[LangCategory]<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
	LangCategory{<span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>}: <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
		<span class="hljs-string">&quot;Python&quot;</span>: <span class="hljs-number">1991</span>,
		<span class="hljs-string">&quot;Erlang&quot;</span>: <span class="hljs-number">1986</span>,
	},
	LangCategory{<span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}: <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
		<span class="hljs-string">&quot;JavaScript&quot;</span>: <span class="hljs-number">1995</span>,
	},
	LangCategory{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>}: <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
		<span class="hljs-string">&quot;Go&quot;</span>:   <span class="hljs-number">2009</span>,
		<span class="hljs-string">&quot;Rust&quot;</span>: <span class="hljs-number">2010</span>,
	},
	LangCategory{<span class="hljs-literal">false</span>, <span class="hljs-literal">false</span>}: <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
		<span class="hljs-string">&quot;C&quot;</span>: <span class="hljs-number">1972</span>,
	},
}
</code></pre>
<p>يمكن تبسيطها إلى</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> _ = <span class="hljs-keyword">map</span>[LangCategory]<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{
	{<span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>}: {
		<span class="hljs-string">&quot;Python&quot;</span>: <span class="hljs-number">1991</span>,
		<span class="hljs-string">&quot;Erlang&quot;</span>: <span class="hljs-number">1986</span>,
	},
	{<span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}: {
		<span class="hljs-string">&quot;JavaScript&quot;</span>: <span class="hljs-number">1995</span>,
	},
	{<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>}: {
		<span class="hljs-string">&quot;Go&quot;</span>:   <span class="hljs-number">2009</span>,
		<span class="hljs-string">&quot;Rust&quot;</span>: <span class="hljs-number">2010</span>,
	},
	{<span class="hljs-literal">false</span>, <span class="hljs-literal">false</span>}: {
		<span class="hljs-string">&quot;C&quot;</span>: <span class="hljs-number">1972</span>,
	},
}
</code></pre>
<p>لاحظ أنه في الأمثلة العديدة أعلاه، لا يمكن حذف الفاصلة التي تلي العنصر الأخير في كل قيمة حرفية مركّبة. اقرأ <a href="/article/fundamentals/line-break-rules">قواعد كسر الأسطر في Go</a> لمزيد من المعلومات لاحقاً.</p>
<h2 id="مقارنة-قيم-الحاويات">مقارنة قيم الحاويات</h2>
<p>كما ذُكر في مقال <a href="/article/fundamentals/type-system-overview#types-not-support-comparison">نظرة عامة على نظام أنواع Go</a>، فإن نوعي الخرائط والشرائح نوعان غير قابلين للمقارنة. لذا لا يمكن استخدام نوعي الخرائط والشرائح كنوعي مفاتيح للخرائط.</p>
<p>رغم أنه لا يمكن مقارنة قيمة شريحة أو خريطة بقيمة شريحة أو خريطة أخرى (أو بنفسها)، يمكن مقارنتها بمعرّف <code>nil</code> غير المُنمّط المجرد للتحقق مما إذا كانت قيمة الشريحة أو الخريطة قيمة صفرية أم لا.</p>
<p>معظم أنواع المصفوفات قابلة للمقارنة، باستثناء تلك التي أنواع عناصرها أنواع غير قابلة للمقارنة.</p>
<p>عند مقارنة قيمتي مصفوفتين، ستُقارَن كل زوج من العناصر المتناظرة. ويمكننا اعتبار أن أزواج العناصر تُقارَن بترتيب فهارسها. وتكون قيمتا المصفوفتين متساويتين فقط إذا كانت جميع عناصرهما المتناظرة متساوية. وتتوقف المقارنة مبكراً عند العثور على زوج عناصر غير متساوٍ أو <a href="/article/fundamentals/interface#comparison">حدوث panic</a>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a [<span class="hljs-number">16</span>]<span class="hljs-type">byte</span>
	<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>

	fmt.Println(a == a)   <span class="hljs-comment">// true</span>
	fmt.Println(m == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// true</span>
	fmt.Println(s == <span class="hljs-literal">nil</span>) <span class="hljs-comment">// true</span>
	fmt.Println(<span class="hljs-literal">nil</span> == <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{}) <span class="hljs-comment">// false</span>
	fmt.Println(<span class="hljs-literal">nil</span> == []<span class="hljs-type">int</span>{})          <span class="hljs-comment">// false</span>

	<span class="hljs-comment">// الأسطر التالية تفشل في التصريف.</span>
	<span class="hljs-comment">/*
	_ = m == m
	_ = s == s
	_ = m == map[string]int(nil)
	_ = s == []int(nil)
	var x [16][]int
	_ = x == x
	var y [16]map[int]bool
	_ = y == y
	*/</span>
}
</code></pre>
<h2 id="التحقق-من-أطوال-وسعات-قيم-الحاويات">التحقق من أطوال وسعات قيم الحاويات</h2>
<p>إلى جانب خاصية الطول، لكل قيمة حاوية أيضاً خاصية سعة (capacity). وسعة المصفوفة تساوي دائماً طول المصفوفة. ويمكن اعتبار سعة الخريطة غير الفارغة (non-nil) غير محدودة. لذلك، في الممارسة العملية، سعات قيم الشرائح فقط هي ذات معنى. وسعة الشريحة دائماً تساوي طول الشريحة أو أكبر منه. وسيُشرح معنى سعات الشرائح في القسم الذي يلي القسم التالي.</p>
<p>يمكننا استخدام الدالة المدمجة <code>len</code> للحصول على طول قيمة حاوية، والدالة المدمجة <code>cap</code> للحصول على سعة قيمة حاوية. وتُرجع كل من الدالتين نتيجة من النوع <code>int</code> أو نتيجة غير مُنمّطة نوعها الافتراضي <code>int</code>، اعتماداً على ما إذا كانت المعطاة الممرَّرة تعبيراً ثابتاً أم لا. وبما أن سعة أي قيمة خريطة غير محدودة، فإن الدالة المدمجة <code>cap</code> لا تنطبق على قيم الخرائط.</p>
<p>لا يمكن أن يتغير طول قيمة مصفوفة وسعتها أبداً. وأطوال وسعات جميع قيم نوع مصفوفة تساوي دائماً طول نوع المصفوفة. أما طول قيمة الشريحة وسعتها فقد يتغيران في وقت التشغيل. لذا يمكن اعتبار الشرائح مصفوفات ديناميكية. والشرائح أكثر مرونة بكثير من المصفوفات وتُستخدم أكثر منها في الممارسة العملية.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>
	fmt.Println(<span class="hljs-built_in">len</span>(a), <span class="hljs-built_in">cap</span>(a)) <span class="hljs-comment">// 5 5</span>
	<span class="hljs-keyword">var</span> s []<span class="hljs-type">int</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 0 0</span>
	s, s2 := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>}, []<span class="hljs-type">bool</span>{}
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s))   <span class="hljs-comment">// 3 3</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s2), <span class="hljs-built_in">cap</span>(s2)) <span class="hljs-comment">// 0 0</span>
	<span class="hljs-keyword">var</span> m <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>
	fmt.Println(<span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// 0</span>
	m, m2 := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>{<span class="hljs-number">1</span>: <span class="hljs-literal">true</span>, <span class="hljs-number">0</span>: <span class="hljs-literal">false</span>}, <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{}
	fmt.Println(<span class="hljs-built_in">len</span>(m), <span class="hljs-built_in">len</span>(m2)) <span class="hljs-comment">// 2 0</span>
}
</code></pre>
<p>طول كل شريحة وسعتها في قيمة المثال المحددة أعلاه متساويان. لكن هذا ليس صحيحاً لكل قيمة شريحة. وسنستخدم بعض الشرائح التي لا تتساوى أطوالها وسعاتها في الأقسام التالية.</p>
<h2 id="استرجاع-عناصر-الحاويات-وتعديلها">استرجاع عناصر الحاويات وتعديلها</h2>
<p>يُمثَّل العنصر المرتبط بالمفتاح <code>k</code> والمخزَّن في قيمة حاوية <code>v</code> بصيغة فهرسة العناصر <code>v[k]</code>.</p>
<p>في استخدام <code>v[k]</code>، بافتراض أن <code>v</code> مصفوفة أو شريحة،</p>
<ul>
<li>إذا كان <code>k</code> ثابتاً، فيجب أن يحقق <a href="#value-literals">المتطلبات الموضحة أعلاه</a> الخاصة بالفهارس في القيم الحرفية المركّبة للحاويات. إضافةً إلى ذلك، إذا كانت <code>v</code> مصفوفة، فيجب أن يكون <code>k</code> أصغر من طول المصفوفة.</li>
<li>إذا كانت <code>k</code> قيمة غير ثابتة، فيجب أن تكون قيمة من أي نوع صحيح أساسي. إضافةً إلى ذلك، يجب أن تكون أكبر من أو تساوي الصفر وأصغر من <code>len(v)</code>، وإلا فسيحدث panic في وقت التشغيل.</li>
<li>إذا كانت <code>v</code> شريحة بقيمة <code>nil</code>، فسيحدث panic في وقت التشغيل.</li>
</ul>
<p>وفي استخدام <code>v[k]</code>، بافتراض أن <code>v</code> خريطة، فيجب أن يكون <code>k</code> قابلاً للإسناد إلى قيم نوع عنصر نوع الخريطة، و</p>
<ul>
<li>إذا كانت <code>k</code> قيمة واجهة نوعها الديناميكي غير قابل للمقارنة، فسيحدث panic في وقت التشغيل.</li>
<li>إذا استُخدم <code>v[k]</code> كقيمة هدف في إسناد وكانت <code>v</code> خريطة بقيمة <code>nil</code>، فسيحدث panic في وقت التشغيل.</li>
<li>إذا استُخدم <code>v[k]</code> لاسترجاع قيمة العنصر المقابل للمفتاح <code>k</code> في الخريطة <code>v</code>، فلن يحدث أي panic، حتى لو كانت <code>v</code> خريطة بقيمة <code>nil</code>. (بافتراض أن تقييم <code>k</code> لن يُحدث panic.)</li>
<li>إذا استُخدم <code>v[k]</code> لاسترجاع قيمة العنصر المقابل للمفتاح <code>k</code> في الخريطة <code>v</code>، ولم تكن الخريطة <code>v</code> تحتوي مُدخَلاً بالمفتاح <code>k</code>، فإن <code>v[k]</code> ينتج قيمة صفرية من نوع عنصر نوع الخريطة المقابل لـ <code>v</code>. وعموماً، يُعامل <code>v[k]</code> كتعبير أحادي القيمة. لكن عندما يُستخدم <code>v[k]</code> كتعبير المصدر الوحيد في إسناد، يمكن معاملته كتعبير متعدد القيم وينتج قيمة منطقية ثانية اختيارية غير مُنمّطة، تشير إلى ما إذا كانت الخريطة <code>v</code> تحتوي مُدخَلاً بالمفتاح <code>k</code> أم لا.</li>
</ul>
<p>مثال على الوصول إلى عناصر الحاويات وتعديلها:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">3</span>]<span class="hljs-type">int</span>{<span class="hljs-number">-1</span>, <span class="hljs-number">0</span>, <span class="hljs-number">1</span>}
	s := []<span class="hljs-type">bool</span>{<span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>}
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;abc&quot;</span>: <span class="hljs-number">123</span>, <span class="hljs-string">&quot;xyz&quot;</span>: <span class="hljs-number">789</span>}
	fmt.Println (a[<span class="hljs-number">2</span>], s[<span class="hljs-number">1</span>], m[<span class="hljs-string">&quot;abc&quot;</span>])    <span class="hljs-comment">// استرجاع</span>
	a[<span class="hljs-number">2</span>], s[<span class="hljs-number">1</span>], m[<span class="hljs-string">&quot;abc&quot;</span>] = <span class="hljs-number">999</span>, <span class="hljs-literal">true</span>, <span class="hljs-number">567</span> <span class="hljs-comment">// تعديل</span>
	fmt.Println (a[<span class="hljs-number">2</span>], s[<span class="hljs-number">1</span>], m[<span class="hljs-string">&quot;abc&quot;</span>])    <span class="hljs-comment">// استرجاع</span>

	n, present := m[<span class="hljs-string">&quot;hello&quot;</span>]
	fmt.Println(n, present, m[<span class="hljs-string">&quot;hello&quot;</span>]) <span class="hljs-comment">// 0 false 0</span>
	n, present = m[<span class="hljs-string">&quot;abc&quot;</span>]
	fmt.Println(n, present, m[<span class="hljs-string">&quot;abc&quot;</span>]) <span class="hljs-comment">// 567 true 567</span>
	m = <span class="hljs-literal">nil</span>
	fmt.Println(m[<span class="hljs-string">&quot;abc&quot;</span>]) <span class="hljs-comment">// 0</span>

	<span class="hljs-comment">// السطران التاليان يفشلان في التصريف.</span>
	<span class="hljs-comment">/*
	_ = a[3]  // الفهرس 3 خارج الحدود
	_ = s[-1] // يجب أن يكون الفهرس غير سالب
	*/</span>

	<span class="hljs-comment">// كل من الأسطر التالية يمكن أن يسبب panic.</span>
	_ = a[n]         <span class="hljs-comment">// panic: index out of range</span>
	_ = s[n]         <span class="hljs-comment">// panic: index out of range</span>
	m[<span class="hljs-string">&quot;hello&quot;</span>] = <span class="hljs-number">555</span> <span class="hljs-comment">// panic: assign to entry in nil map</span>
}
</code></pre>
<h2 id="تذكر-تعريف-البنية-الداخلية-لأنواع-الشرائح">تذكّر تعريف البنية الداخلية لأنواع الشرائح</h2>
<p>لفهم أنواع الشرائح وقيمها بشكل أفضل وشرح الشرائح بسهولة أكبر، نحتاج إلى تكوين انطباع عن البنية الداخلية لأنواع الشرائح. تعلمنا من المقال السابق، <a href="/article/fundamentals/value-part">أجزاء القيمة</a>، أن البنية الداخلية لأنواع الشرائح كما يعرّفها المصرِّف/وقت التشغيل القياسي لـ Go تكون كالتالي</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> _slice <span class="hljs-keyword">struct</span> {
	elements unsafe.Pointer <span class="hljs-comment">// يشير إلى العناصر الأساسية</span>
	<span class="hljs-built_in">len</span>      <span class="hljs-type">int</span>            <span class="hljs-comment">// الطول</span>
	<span class="hljs-built_in">cap</span>      <span class="hljs-type">int</span>            <span class="hljs-comment">// السعة</span>
}
</code></pre>
<p>قد لا تكون تعريفات البنية الداخلية المستخدمة في تطبيقات مصرِّفات/أوقات تشغيل أخرى مطابقة تماماً، لكنها ستكون مشابهة. والشروح التالية مبنية على تنفيذ الشرائح الرسمي.</p>
<p>يوضح التركيب الداخلي المعروض أعلاه تخطيطات الذاكرة للأجزاء المباشرة لقيم الشرائح. فالحقل <code>len</code> في الجزء المباشر للشريحة يشير إلى طول الشريحة، والحقل <code>cap</code> يشير إلى سعة الشريحة. وتصوّر الصورة التالية أحد تخطيطات الذاكرة الممكنة لقيمة شريحة.</p>
<p><img src="/images/go101/fundamentals/slice-internal.png" alt=""></p>
<p>رغم أن قطعة الذاكرة الأساسية التي تستضيف عناصر الشريحة قد تكون كبيرة جداً، فقد لا تكون الشريحة على علم إلا بقطعة فرعية من قطعة الذاكرة. مثلاً، في الصورة أعلاه، الشريحة على علم فقط بالقطعة الفرعية الرمادية الوسطى من قطعة الذاكرة كاملة.</p>
<p>وبالنسبة للشريحة المصوَّرة أعلاه، لا تنتمي العناصر من الفهرس <code>len</code> إلى الفهرس <code>cap</code> (غير شامل) إلى عناصر الشريحة. إنها مجرد خانات عناصر زائدة عن الحاجة بالنسبة للشريحة المصوَّرة، لكنها قد تكون عناصر فعّالة لشرائح أخرى أو لمصفوفة أخرى.</p>
<p>سيشرح القسم التالي كيفية إلحاق عناصر بشريحة أساسية (base slice) وإنتاج شريحة جديدة باستخدام الدالة المدمجة <code>append</code>. وقد تشترك الشريحة الناتجة عن استدعاء الدالة <code>append</code> في العناصر الأولى مع الشريحة الأساسية أو لا تشترك، اعتماداً على سعة الشريحة الأساسية (وطولها) وعدد العناصر الملحَقة.</p>
<p>عند استخدام الشريحة كشريحة أساسية في استدعاء الدالة <code>append</code>،</p>
<ul>
<li>إذا كان عدد العناصر الملحَقة أكبر من عدد خانات العناصر الزائدة في الشريحة الأساسية، فستُخصَّص قطعة ذاكرة أساسية جديدة للشريحة الناتجة، وبالتالي لن تشترك الشريحة الناتجة والشريحة الأساسية في أي عناصر.</li>
<li>وإلا فلن تُخصَّص قطع ذاكرة أساسية جديدة للشريحة الناتجة، وستنتمي عناصر الشريحة الأساسية أيضاً إلى عناصر الشريحة الناتجة. بعبارة أخرى، تشترك الشريحتان في بعض العناصر وجميع عناصرهما مستضافة على قطعة الذاكرة الأساسية نفسها.</li>
</ul>
<p>سيعرض القسم الذي يلي القسم التالي صورة تصف الحالتين المحتملتين في إلحاق عناصر الشريحة.</p>
<p>وتوجد طرق أخرى تؤدي إلى استضافة عناصر شريحتين على قطعة الذاكرة الأساسية نفسها، مثل الإسنادات وعمليات الشرائح الفرعية (subslice) التي ستُقدَّم أدناه.</p>
<p>لاحظ أنه لا يمكننا عموماً تعديل الحقول الثلاثة لقيمة شريحة بشكل فردي، إلا عبر طريقتي <a href="#modify-slice-length-and-capacity">الانعكاس</a> و<a href="/article/fundamentals/unsafe">unsafe</a>. بعبارة أخرى، لتعديل قيمة شريحة عموماً، يجب تعديل حقولها الثلاثة معاً. ويتحقق ذلك عموماً بإسناد قيمة شريحة أخرى (من نوع الشريحة نفسه) إلى الشريحة التي يجب تعديلها.</p>
<h2 id="إسنادات-الحاويات">إسنادات الحاويات</h2>
<p>إذا أُسندت خريطة إلى خريطة أخرى، فستشترك الخريطتان في جميع العناصر (الأساسية). وإلحاق عناصر في إحدى الخريطتين (أو حذف عناصر منها) سيظهر أثره في الخريطة الأخرى.</p>
<p>ومثل إسنادات الخرائط، إذا أُسندت شريحة إلى شريحة أخرى، فستشتركان في جميع العناصر (الأساسية). ويتساوى طول كل منهما وسعتها. لكن إذا تغيّر طول/سعة إحدى الشريحتين لاحقاً، فلن يظهر هذا التغيير في الشريحة الأخرى.</p>
<p>وعند إسناد مصفوفة إلى مصفوفة أخرى، تُنسخ جميع العناصر من المصفوفة المصدر إلى المصفوفة الهدف. ولا تشترك المصفوفتان في أي عناصر.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m0 := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">int</span>{<span class="hljs-number">0</span>:<span class="hljs-number">7</span>, <span class="hljs-number">1</span>:<span class="hljs-number">8</span>, <span class="hljs-number">2</span>:<span class="hljs-number">9</span>}
	m1 := m0
	m1[<span class="hljs-number">0</span>] = <span class="hljs-number">2</span>
	fmt.Println(m0, m1) <span class="hljs-comment">// map[0:2 1:8 2:9] map[0:2 1:8 2:9]</span>

	s0 := []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	s1 := s0
	s1[<span class="hljs-number">0</span>] = <span class="hljs-number">2</span>
	fmt.Println(s0, s1) <span class="hljs-comment">// [2 8 9] [2 8 9]</span>

	a0 := [...]<span class="hljs-type">int</span>{<span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	a1 := a0
	a1[<span class="hljs-number">0</span>] = <span class="hljs-number">2</span>
	fmt.Println(a0, a1) <span class="hljs-comment">// [7 8 9] [2 8 9]</span>
}
</code></pre>
<h2 id="إلحاق-عناصر-الحاويات-وحذفها">إلحاق عناصر الحاويات وحذفها</h2>
<p>صيغة إلحاق زوج مفتاح-عنصر (مُدخَل) بخريطة هي نفسها صيغة تعديل عنصر خريطة. مثلاً، لقيمة خريطة <code>m</code> غير فارغة (non-nil)، السطر التالي</p>
<pre><code class="language-go">
m[k] = e
</code></pre>
<p>يضع زوج المفتاح-العنصر <code>(k, e)</code> في الخريطة <code>m</code> إذا لم تكن <code>m</code> تحتوي مُدخَلاً بالمفتاح <code>k</code>، أو يعدّل قيمة العنصر المرتبط بـ <code>k</code> إذا كانت <code>m</code> تحتوي مُدخَلاً بالمفتاح <code>k</code>.</p>
<p>وتوجد دالة مدمجة <code>delete</code> تُستخدم لحذف مُدخَل من خريطة. مثلاً، السطر التالي سيحذف المُدخَل ذا المفتاح <code>k</code> من الخريطة <code>m</code>. وإذا لم تكن الخريطة <code>m</code> تحتوي مُدخَلاً بالمفتاح <code>k</code>، فالعملية لا تفعل شيئاً ولن يحدث أي panic، حتى لو كانت <code>m</code> خريطة بقيمة <code>nil</code>.</p>
<pre><code class="language-go">
<span class="hljs-built_in">delete</span>(m, k)
</code></pre>
<p>مثال يوضح كيفية إلحاق (وضع) مُدخلات بالخرائط وحذف مُدخلات منها:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">2007</span>}
	m[<span class="hljs-string">&quot;C&quot;</span>] = <span class="hljs-number">1972</span>     <span class="hljs-comment">// إلحاق</span>
	m[<span class="hljs-string">&quot;Java&quot;</span>] = <span class="hljs-number">1995</span>  <span class="hljs-comment">// إلحاق</span>
	fmt.Println(m)    <span class="hljs-comment">// map[C:1972 Go:2007 Java:1995]</span>
	m[<span class="hljs-string">&quot;Go&quot;</span>] = <span class="hljs-number">2009</span>    <span class="hljs-comment">// تعديل</span>
	<span class="hljs-built_in">delete</span>(m, <span class="hljs-string">&quot;Java&quot;</span>) <span class="hljs-comment">// حذف</span>
	fmt.Println(m)    <span class="hljs-comment">// map[C:1972 Go:2009]</span>
}
</code></pre>
<p>لاحظ أنه قبل Go 1.12، كان ترتيب طباعة مُدخلات الخريطة غير محدد.</p>
<p>ولا يمكن إلحاق عناصر المصفوفة ولا حذفها، مع أنه يمكن تعديل عناصر المصفوفات القابلة لأخذ العنوان.</p>
<p>يمكننا استخدام الدالة المدمجة <code>append</code> لإلحاق عدة عناصر بشريحة أساسية وإنتاج شريحة جديدة. وتحتوي الشريحة الجديدة الناتجة على عناصر الشريحة الأساسية والعناصر الملحَقة. لاحظ أن الشريحة الأساسية لا تُعدَّل بواسطة استدعاء الدالة <code>append</code>. وبالطبع، إذا أردنا ذلك (وهو شائع في الممارسة العملية)، يمكننا إسناد الشريحة الناتجة إلى الشريحة الأساسية لتعديل الشريحة الأساسية.</p>
<p>ولا توجد طريقة مدمجة لحذف عنصر من شريحة. ويجب استخدام الدالة <code>append</code> وميزة الشرائح الفرعية المقدمة أدناه معاً لتحقيق هذا الهدف. وستُعرض عمليات حذف عناصر الشرائح وإدراجها في قسم <a href="#slice-manipulations">مزيد من معالجات الشرائح</a> أدناه. وهنا، يعرض المثال التالي فقط كيفية استخدام الدالة <code>append</code>.</p>
<p>مثال يوضح كيفية استخدام الدالة <code>append</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s0 := []<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>}
	fmt.Println(s0, <span class="hljs-built_in">cap</span>(s0)) <span class="hljs-comment">// [2 3 5] 3</span>
	s1 := <span class="hljs-built_in">append</span>(s0, <span class="hljs-number">7</span>)      <span class="hljs-comment">// إلحاق عنصر واحد</span>
	fmt.Println(s1, <span class="hljs-built_in">cap</span>(s1)) <span class="hljs-comment">// [2 3 5 7] 6</span>
	s2 := <span class="hljs-built_in">append</span>(s1, <span class="hljs-number">11</span>, <span class="hljs-number">13</span>) <span class="hljs-comment">// إلحاق عنصرين</span>
	fmt.Println(s2, <span class="hljs-built_in">cap</span>(s2)) <span class="hljs-comment">// [2 3 5 7 11 13] 6</span>
	s3 := <span class="hljs-built_in">append</span>(s0)         <span class="hljs-comment">// &lt;=&gt; s3 := s0</span>
	fmt.Println(s3, <span class="hljs-built_in">cap</span>(s3)) <span class="hljs-comment">// [2 3 5] 3</span>
	s4 := <span class="hljs-built_in">append</span>(s0, s0...)  <span class="hljs-comment">// مضاعفة s0 كـ s4</span>
	fmt.Println(s4, <span class="hljs-built_in">cap</span>(s4)) <span class="hljs-comment">// [2 3 5 2 3 5] 6</span>

	s0[<span class="hljs-number">0</span>], s1[<span class="hljs-number">0</span>] = <span class="hljs-number">99</span>, <span class="hljs-number">789</span>
	fmt.Println(s2[<span class="hljs-number">0</span>], s3[<span class="hljs-number">0</span>], s4[<span class="hljs-number">0</span>]) <span class="hljs-comment">// 789 99 2</span>
}
</code></pre>
<p>لاحظ أن الدالة المدمجة <code>append</code> هي <a href="/article/fundamentals/function#variadic-function">دالة متغيرة الوسائط</a>. لها وسيطان، والثاني هو <a href="/article/fundamentals/function#variadic-parameter">وسيط متغير</a>.</p>
<p>ستُشرح الدوال متغيرة الوسائط في المقال الذي يلي المقال التالي. وحالياً، نحتاج فقط إلى معرفة أن هناك طريقتين لتمرير المعطيات المتغيرة. في المثال أعلاه، يستخدم السطر 8 والسطر 10 والسطر 12 طريقة واحدة، ويستخدم السطر 14 الطريقة الأخرى. في الطريقة الأولى، يمكننا تمرير صفر أو أكثر من قيم العناصر كمعطيات متغيرة. وفي الطريقة الثانية، يجب تمرير شريحة كالمعطاة المتغيرة الوحيدة ويجب أن تتبعها ثلاث نقاط <code>...</code>. ويمكننا تعلم كيفية استدعاء الدوال متغيرة الوسائط من <a href="/article/fundamentals/function#variadic-call">المقال الذي يلي المقال التالي</a>.</p>
<p>في المثال أعلاه، السطر 14 مكافئ لـ</p>
<pre><code class="language-go">
	s4 := <span class="hljs-built_in">append</span>(s0, s0[<span class="hljs-number">0</span>], s0[<span class="hljs-number">1</span>], s0[<span class="hljs-number">2</span>])
</code></pre>
<p>والسطر 8 مكافئ لـ</p>
<pre><code class="language-go">
	s1 := <span class="hljs-built_in">append</span>(s0, []<span class="hljs-type">int</span>{<span class="hljs-number">7</span>}...)
</code></pre>
<p>والسطر 10 مكافئ لـ</p>
<pre><code class="language-go">
	s2 := <span class="hljs-built_in">append</span>(s1, []<span class="hljs-type">int</span>{<span class="hljs-number">11</span>, <span class="hljs-number">13</span>}...)
</code></pre>
<p>وفي طريقة النقاط الثلاث <code>...</code>، لا تشترط الدالة <code>append</code> أن تكون المعطاة المتغيرة شريحة من النوع نفسه للمعطاة الشريحة الأولى، لكن يجب أن يتطابق نوعا عنصريهما. بعبارة أخرى، يجب أن تشترك شريحتا المعطاتين في <a href="/article/fundamentals/type-system-overview#underlying-type">النوع الأساسي</a> نفسه.</p>
<p>في البرنامج أعلاه،</p>
<ul>
<li>سيخصص استدعاء <code>append</code> في السطر 8 قطعة ذاكرة أساسية جديدة للشريحة <code>s1</code>، لأن الشريحة <code>s0</code> ليس لديها خانات عناصر زائدة كافية لتخزين العنصر الملحَق الجديد. والوضع نفسه ينطبق على استدعاء <code>append</code> في السطر 14.</li>
<li>ولن يخصص استدعاء <code>append</code> في السطر 10 قطعة ذاكرة أساسية جديدة للشريحة <code>s2</code>، لأن الشريحة <code>s1</code> لديها خانات عناصر زائدة كافية لتخزين العناصر الملحَقة الجديدة.</li>
</ul>
<p>لذا، تشترك <code>s1</code> و<code>s2</code> في بعض العناصر، وتشترك <code>s0</code> و<code>s3</code> في جميع العناصر، ولا تشترك <code>s4</code> في أي عناصر مع غيرها. وتصوّر الصورة التالية حالات هذه الشرائح عند نهاية البرنامج أعلاه.</p>
<p><img src="/images/go101/fundamentals/slice-append.png" alt=""></p>
<p>لاحظ أنه عندما يخصص استدعاء <code>append</code> قطعة ذاكرة أساسية جديدة للشريحة الناتجة، فإن سعة الشريحة الناتجة تعتمد على المصرِّف. وبالنسبة للمصرِّف القياسي لـ Go، إذا كانت سعة الشريحة الأساسية صغيرة، فستكون سعة الشريحة الناتجة على الأقل ضعف الشريحة الأساسية، لتجنب تخصيص قطع ذاكرة أساسية بشكل متكرر عند استخدام الشريحة الناتجة كشريحة أساسية في استدعاءات <code>append</code> المحتملة لاحقاً.</p>
<p>وكما ذُكر أعلاه، يمكننا إسناد الشريحة الناتجة إلى الشريحة الأساسية في استدعاء <code>append</code> لإلحاق عناصر بالشريحة الأساسية. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = <span class="hljs-built_in">append</span>([]<span class="hljs-type">string</span>(<span class="hljs-literal">nil</span>), <span class="hljs-string">&quot;array&quot;</span>, <span class="hljs-string">&quot;slice&quot;</span>)
	fmt.Println(s)      <span class="hljs-comment">// [array slice]</span>
	fmt.Println(<span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 2</span>
	s = <span class="hljs-built_in">append</span>(s, <span class="hljs-string">&quot;map&quot;</span>)
	fmt.Println(s)      <span class="hljs-comment">// [array slice map]</span>
	fmt.Println(<span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 4</span>
	s = <span class="hljs-built_in">append</span>(s, <span class="hljs-string">&quot;channel&quot;</span>)
	fmt.Println(s)      <span class="hljs-comment">// [array slice map channel]</span>
	fmt.Println(<span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 4</span>
}
</code></pre>
<p>لا يمكن أن تكون المعطاة الأولى لاستدعاء الدالة <code>append</code> قيمة <code>nil</code> غير مُنمّطة (حتى Go 1.25).</p>
<h2 id="إنشاء-الشرائح-والخرائط-بالدالة-المدمجة-make">إنشاء الشرائح والخرائط بالدالة المدمجة <code>make</code></h2>
<p>إلى جانب استخدام القيم الحرفية المركّبة لإنشاء قيم الخرائط والشرائح، يمكننا أيضاً استخدام الدالة المدمجة <code>make</code> لإنشاء قيم الخرائط والشرائح. ولا يمكن استخدام الدالة المدمجة <code>make</code> لإنشاء قيم المصفوفات.</p>
<p>بالمناسبة، يمكن أيضاً استخدام الدالة المدمجة <code>make</code> لإنشاء القنوات، وهو ما سيُشرح في مقال <a href="/article/fundamentals/channel">القنوات في Go</a> لاحقاً.</p>
<p>بافتراض أن <code>M</code> نوع خريطة وأن <code>n</code> عدد صحيح، يمكننا استخدام الصيغتين التاليتين لإنشاء خرائط جديدة من النوع <code>M</code>.</p>
<pre><code class="language-go">
<span class="hljs-built_in">make</span>(M, n)
<span class="hljs-built_in">make</span>(M)
</code></pre>
<p>تُنشئ الصيغة الأولى خريطة فارغة جديدة خُصِّصت لها مساحة كافية لاستيعاب <code>n</code> مُدخَلاً على الأقل دون إعادة تخصيص الذاكرة مرة أخرى. أما الصيغة الثانية فتأخذ معطاة واحدة فقط، وفي هذه الحالة تُنشأ خريطة فارغة جديدة بمساحة كافية لاستيعاب عدد صغير من المُدخلات دون إعادة تخصيص الذاكرة مرة أخرى. وهذا العدد الصغير يعتمد على المصرِّف.</p>
<p>ملاحظة: قد تكون المعطاة الثانية <code>n</code> سالبة أو صفراً، وفي هذه الحالة ستُتجاهَل.</p>
<p>بافتراض أن <code>S</code> نوع شريحة، وأن <code>length</code> و<code>capacity</code> عددان صحيحان غير سالبين، وأن <code>length</code> ليس أكبر من <code>capacity</code>، يمكننا استخدام الصيغتين التاليتين لإنشاء شرائح جديدة من النوع <code>S</code>. (لا يُشترط أن يكون نوعا <code>length</code> و<code>capacity</code> متطابقين.)</p>
<pre><code class="language-go">
<span class="hljs-built_in">make</span>(S, length, capacity)
<span class="hljs-built_in">make</span>(S, length)
</code></pre>
<p>تُنشئ الصيغة الأولى شريحة جديدة بالطول والسعة المحددين. أما الصيغة الثانية فتأخذ معطاتين فقط، وفي هذه الحالة تكون سعة الشريحة المنشأة حديثاً مساوية لطولها.</p>
<p>وتُهيَّأ جميع العناصر في الشريحة الناتجة عن استدعاء الدالة <code>make</code> على القيمة الصفرية (لنوع عنصر الشريحة).</p>
<p>مثال على كيفية استخدام الدالة المدمجة <code>make</code> لإنشاء الخرائط والشرائح:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-comment">// إنشاء خرائط جديدة.</span>
	fmt.Println(<span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)) <span class="hljs-comment">// map[]</span>
	m := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>)
	fmt.Println(m, <span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// map[] 0</span>
	m[<span class="hljs-string">&quot;C&quot;</span>] = <span class="hljs-number">1972</span>
	m[<span class="hljs-string">&quot;Go&quot;</span>] = <span class="hljs-number">2009</span>
	fmt.Println(m, <span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// map[C:1972 Go:2009] 2</span>

	<span class="hljs-comment">// إنشاء شرائح جديدة.</span>
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>)
	fmt.Println(s, <span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// [0 0 0] 3 5</span>
	s = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">2</span>)
	fmt.Println(s, <span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// [0 0] 2 2</span>
}
</code></pre>
<h2 id="تخصيص-الحاويات-بالدالة-المدمجة-new">تخصيص الحاويات بالدالة المدمجة <code>new</code></h2>
<p>تعلمنا من مقال <a href="/article/fundamentals/pointer">المؤشرات في Go</a> أنه يمكننا أيضاً استدعاء الدالة المدمجة <code>new</code> لتخصيص قيمة من أي نوع والحصول على مؤشر يشير إلى القيمة المخصصة. والقيمة المخصصة هي قيمة صفرية من نوعها. ولهذا السبب، لا معنى لاستخدام الدالة <code>new</code> لإنشاء قيم الخرائط والشرائح.</p>
<p>وليس بلا معنى تماماً تخصيص قيمة صفرية لنوع مصفوفة بالدالة المدمجة <code>new</code>. لكن نادراً ما يُفعل ذلك في الممارسة العملية، لأن استخدام القيم الحرفية المركّبة لتخصيص المصفوفات أكثر ملاءمة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := *<span class="hljs-built_in">new</span>(<span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>)   <span class="hljs-comment">// &lt;=&gt; var m map[string]int</span>
	fmt.Println(m == <span class="hljs-literal">nil</span>)       <span class="hljs-comment">// true</span>
	s := *<span class="hljs-built_in">new</span>([]<span class="hljs-type">int</span>)            <span class="hljs-comment">// &lt;=&gt; var s []int</span>
	fmt.Println(s == <span class="hljs-literal">nil</span>)       <span class="hljs-comment">// true</span>
	a := *<span class="hljs-built_in">new</span>([<span class="hljs-number">5</span>]<span class="hljs-type">bool</span>)          <span class="hljs-comment">// &lt;=&gt; var a [5]bool</span>
	fmt.Println(a == [<span class="hljs-number">5</span>]<span class="hljs-type">bool</span>{}) <span class="hljs-comment">// true</span>
}
</code></pre>
<h2 id="قابلية-أخذ-عناوين-عناصر-الحاويات">قابلية أخذ عناوين عناصر الحاويات</h2>
<p>فيما يلي بعض الحقائق حول قابلية أخذ عناوين عناصر الحاويات.</p>
<ul>
<li>عناصر قيم المصفوفات القابلة لأخذ عنوانها قابلة لأخذ عنوانها أيضاً. وعناصر قيم المصفوفات غير القابلة لأخذ عنوانها غير قابلة لأخذ عنوانها أيضاً. والسبب أن كل قيمة مصفوفة تتكون من <a href="/article/fundamentals/value-part">جزء مباشر</a> واحد فقط.</li>
<li>عناصر أي قيمة شريحة قابلة لأخذ عنوانها دائماً، سواء كانت قيمة الشريحة تلك قابلة لأخذ عنوانها أم لا. وهذا لأن عناصر الشريحة مخزنة في جزء القيمة الأساسي (غير المباشر) للشريحة، والجزء الأساسي مستضاف دائماً على قطعة ذاكرة مخصصة.</li>
<li>عناصر قيم الخرائط غير قابلة لأخذ عنوانها دائماً. اقرأ <a href="/article/fundamentals/unofficial-faq#map-elements-are-unaddressable">بند الأسئلة الشائعة هذا</a> لمعرفة الأسباب.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>}
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">bool</span>, <span class="hljs-number">2</span>)
	pa2, ps1 := &amp;a[<span class="hljs-number">2</span>], &amp;s[<span class="hljs-number">1</span>]
	fmt.Println(*pa2, *ps1) <span class="hljs-comment">// 5 false</span>
	a[<span class="hljs-number">2</span>], s[<span class="hljs-number">1</span>] = <span class="hljs-number">99</span>, <span class="hljs-literal">true</span>
	fmt.Println(*pa2, *ps1) <span class="hljs-comment">// 99 true</span>
	ps0 := &amp;[]<span class="hljs-type">string</span>{<span class="hljs-string">&quot;Go&quot;</span>, <span class="hljs-string">&quot;C&quot;</span>}[<span class="hljs-number">0</span>]
	fmt.Println(*ps0) <span class="hljs-comment">// Go</span>

	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-type">bool</span>{<span class="hljs-number">1</span>: <span class="hljs-literal">true</span>}
	_ = m
	<span class="hljs-comment">// الأسطر التالية تفشل في التصريف.</span>
	<span class="hljs-comment">/*
	_ = &amp;[3]int{2, 3, 5}[0]
	_ = &amp;map[int]bool{1: true}[1]
	_ = &amp;m[1]
	*/</span>
}
</code></pre>
<p>بخلاف معظم القيم الأخرى غير القابلة لأخذ عنوانها، التي لا يمكن تعديل أجزائها المباشرة، يمكن تعديل الجزء المباشر لقيم عناصر الخريطة، لكن يمكن تعديله (الكتابة فوقه) ككل فقط. وبالنسبة لمعظم أنواع العناصر، هذه ليست مشكلة كبيرة. لكن إذا كان نوع عنصر نوع الخريطة نوع مصفوفة أو نوع بنية، تصبح الأمور غير بديهية إلى حد ما.</p>
<p>تعلمنا من المقال السابق، <a href="/article/fundamentals/value-part">أجزاء القيمة</a>، أن كل قيمة بنية وقيمة مصفوفة تتكون من جزء مباشر واحد فقط. لذا</p>
<ul>
<li>إذا كان نوع عنصر خريطة نوع بنية، فلا يمكننا تعديل كل حقل من حقول عنصر (وهو بنية) في الخريطة بشكل فردي.</li>
<li>وإذا كان نوع عنصر خريطة نوع مصفوفة، فلا يمكننا تعديل كل عنصر من عناصر عنصر (وهو مصفوفة) في الخريطة بشكل فردي.</li>
</ul>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{age <span class="hljs-type">int</span>}
	mt := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]T{}
	mt[<span class="hljs-string">&quot;John&quot;</span>] = T{age: <span class="hljs-number">29</span>} <span class="hljs-comment">// تعديله ككل</span>
	ma := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>][<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{}
	ma[<span class="hljs-number">1</span>] = [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>: <span class="hljs-number">789</span>} <span class="hljs-comment">// تعديله ككل</span>

	<span class="hljs-comment">// السطران التاليان يفشلان في التصريف،</span>
	<span class="hljs-comment">// لأن عناصر الخريطة يمكن تعديلها جزئياً.</span>
	<span class="hljs-comment">/*
	ma[1][1] = 123      // خطأ
	mt[&quot;John&quot;].age = 30 // خطأ
	*/</span>

	<span class="hljs-comment">// عمليات الوصول مقبولة.</span>
	fmt.Println(ma[<span class="hljs-number">1</span>][<span class="hljs-number">1</span>])       <span class="hljs-comment">// 789</span>
	fmt.Println(mt[<span class="hljs-string">&quot;John&quot;</span>].age) <span class="hljs-comment">// 29</span>
}
</code></pre>
<p>لجعل أي تعديل مرغوب يعمل في المثال أعلاه، يجب أولاً حفظ عنصر الخريطة المقابل في متغير مؤقت، ثم يُعدَّل المتغير المؤقت حسب الحاجة، وفي النهاية تُكتب قيمة المتغير المؤقت فوق عنصر الخريطة المقابل. مثلاً،</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> T <span class="hljs-keyword">struct</span>{age <span class="hljs-type">int</span>}
	mt := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]T{}
	mt[<span class="hljs-string">&quot;John&quot;</span>] = T{age: <span class="hljs-number">29</span>}
	ma := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>][<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{}
	ma[<span class="hljs-number">1</span>] = [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{<span class="hljs-number">1</span>: <span class="hljs-number">789</span>}

	t := mt[<span class="hljs-string">&quot;John&quot;</span>] <span class="hljs-comment">// نسخة مؤقتة</span>
	t.age = <span class="hljs-number">30</span>
	mt[<span class="hljs-string">&quot;John&quot;</span>] = t <span class="hljs-comment">// الكتابة فوقه مرة أخرى</span>

	a := ma[<span class="hljs-number">1</span>] <span class="hljs-comment">// نسخة مؤقتة</span>
	a[<span class="hljs-number">1</span>] = <span class="hljs-number">123</span>
	ma[<span class="hljs-number">1</span>] = a <span class="hljs-comment">// الكتابة فوقه مرة أخرى</span>

	fmt.Println(ma[<span class="hljs-number">1</span>][<span class="hljs-number">1</span>], mt[<span class="hljs-string">&quot;John&quot;</span>].age) <span class="hljs-comment">// 123 30</span>
}
</code></pre>
<p>ملاحظة: القيد المذكور للتو <a href="https://github.com/golang/go/issues/3117">قد يُرفع لاحقاً</a>.</p>
<h2 id="اشتقاق-الشرائح-من-المصفوفات-والشرائح">اشتقاق الشرائح من المصفوفات والشرائح</h2>
<p>يمكننا اشتقاق شريحة جديدة من شريحة أخرى (أساسية) أو من مصفوفة أساسية قابلة لأخذ عنوانها باستخدام صيغ الشرائح الفرعية (وتسميها مواصفات Go صيغ الشرائح). وغالباً ما تُسمى هذه العملية أيضاً إعادة التشريح (reslicing). وعناصر الشريحة المشتقة والمصفوفة أو الشريحة الأساسية مستضافة على قطعة الذاكرة نفسها. بعبارة أخرى، قد تشترك الشريحة المشتقة والمصفوفة أو الشريحة الأساسية في بعض العناصر المتجاورة.</p>
<p>وتوجد صيغتان لكتابة الشرائح الفرعية (حيث <code>baseContainer</code> مصفوفة أو شريحة):</p>
<pre><code class="language-go">
baseContainer[low : high]       <span class="hljs-comment">// الصيغة ذات الفهرسَين</span>
baseContainer[low : high : max] <span class="hljs-comment">// الصيغة ذات الفهارس الثلاثة</span>
</code></pre>
<p>الصيغة ذات الفهرسَين مكافئة لـ</p>
<pre><code class="language-go">
baseContainer[low : high : <span class="hljs-built_in">cap</span>(baseContainer)]
</code></pre>
<p>إذن الصيغة ذات الفهرسَين حالة خاصة من الصيغة ذات الفهارس الثلاثة. والصيغة ذات الفهرسَين أكثر استخداماً بكثير من الصيغة ذات الفهارس الثلاثة في الممارسة العملية.</p>
<p>لاحظ أن الصيغة ذات الفهارس الثلاثة مدعومة فقط منذ Go 1.2.</p>
<p>وفي تعبير الشريحة الفرعية، يجب أن تحقق الفهارس <code>low</code> و<code>high</code> و<code>max</code> علاقات المتطلبات التالية.</p>
<pre><code class="language-go">
<span class="hljs-comment">// الصيغة ذات الفهرسَين</span>
<span class="hljs-number">0</span> &lt;= low &lt;= high &lt;= <span class="hljs-built_in">cap</span>(baseContainer)

<span class="hljs-comment">// الصيغة ذات الفهارس الثلاثة</span>
<span class="hljs-number">0</span> &lt;= low &lt;= high &lt;= max &lt;= <span class="hljs-built_in">cap</span>(baseContainer)
</code></pre>
<p>وقد تجعل الفهارس التي لا تحقق هذه المتطلبات تعبير الشريحة الفرعية يفشل في التصريف في وقت التصريف أو يسبب panic في وقت التشغيل، اعتماداً على نوع نوع الحاوية الأساسية وما إذا كانت الفهارس ثوابت أم لا.</p>
<p>لاحظ أن</p>
<ul>
<li>يمكن أن يكون الفهرسان <code>low</code> و<code>high</code> أكبر من <code>len(baseContainer)</code> معاً، ما دامت العلاقات أعلاه كلها محققة. لكن يجب ألا يكون الفهرسان أكبر من <code>cap(baseContainer)</code>.</li>
<li>لن يسبب تعبير الشريحة الفرعية panic إذا كانت <code>baseContainer</code> شريحة بقيمة <code>nil</code> وكانت جميع الفهارس المستخدمة في التعبير صفراً. والشريحة الناتجة المشتقة من شريحة بقيمة <code>nil</code> تبقى شريحة بقيمة <code>nil</code>.</li>
</ul>
<p>وطول الشريحة المشتقة الناتجة يساوي <code>high - low</code>، وسعة الشريحة المشتقة الناتجة تساوي <code>max - low</code>. وقد يكون طول الشريحة المشتقة أكبر من الحاوية الأساسية، لكن السعة لن تكون أبداً أكبر من الحاوية الأساسية.</p>
<p>وفي الممارسة العملية، وللتبسيط، غالباً ما نحذف بعض الفهارس في صيغ الشرائح الفرعية. وقواعد الحذف هي:</p>
<ul>
<li>إذا كان الفهرس <code>low</code> يساوي صفراً، فيمكن حذفه، سواء في الصيغة ذات الفهرسَين أو الصيغة ذات الفهارس الثلاثة.</li>
<li>إذا كان <code>high</code> يساوي <code>len(baseContainer)</code>، فيمكن حذفه، لكن في الصيغة ذات الفهرسَين فقط.</li>
<li>ولا يمكن حذف <code>max</code> أبداً في الصيغ ذات الفهارس الثلاثة.</li>
</ul>
<p>مثلاً، التعبيرات التالية متكافئة.</p>
<pre><code class="language-go">
baseContainer[<span class="hljs-number">0</span> : <span class="hljs-built_in">len</span>(baseContainer)]
baseContainer[: <span class="hljs-built_in">len</span>(baseContainer)]
baseContainer[<span class="hljs-number">0</span> :]
baseContainer[:]
baseContainer[<span class="hljs-number">0</span> : <span class="hljs-built_in">len</span>(baseContainer) : <span class="hljs-built_in">cap</span>(baseContainer)]
baseContainer[: <span class="hljs-built_in">len</span>(baseContainer) : <span class="hljs-built_in">cap</span>(baseContainer)]
</code></pre>
<p>مثال على استخدام صيغ الشرائح الفرعية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [...]<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">4</span>, <span class="hljs-number">5</span>, <span class="hljs-number">6</span>}
	s0 := a[:]     <span class="hljs-comment">// &lt;=&gt; s0 := a[0:7:7]</span>
	s1 := s0[:]    <span class="hljs-comment">// &lt;=&gt; s1 := s0</span>
	s2 := s1[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>]  <span class="hljs-comment">// &lt;=&gt; s2 := a[1:3]</span>
	s3 := s1[<span class="hljs-number">3</span>:]   <span class="hljs-comment">// &lt;=&gt; s3 := s1[3:7]</span>
	s4 := s0[<span class="hljs-number">3</span>:<span class="hljs-number">5</span>]  <span class="hljs-comment">// &lt;=&gt; s4 := s0[3:5:7]</span>
	s5 := s4[:<span class="hljs-number">2</span>:<span class="hljs-number">2</span>] <span class="hljs-comment">// &lt;=&gt; s5 := s0[3:5:5]</span>
	s6 := <span class="hljs-built_in">append</span>(s4, <span class="hljs-number">77</span>)
	s7 := <span class="hljs-built_in">append</span>(s5, <span class="hljs-number">88</span>)
	s8 := <span class="hljs-built_in">append</span>(s7, <span class="hljs-number">66</span>)
	s3[<span class="hljs-number">1</span>] = <span class="hljs-number">99</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s2), <span class="hljs-built_in">cap</span>(s2), s2) <span class="hljs-comment">// 2 6 [1 2]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s3), <span class="hljs-built_in">cap</span>(s3), s3) <span class="hljs-comment">// 4 4 [3 99 77 6]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s4), <span class="hljs-built_in">cap</span>(s4), s4) <span class="hljs-comment">// 2 4 [3 99]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s5), <span class="hljs-built_in">cap</span>(s5), s5) <span class="hljs-comment">// 2 2 [3 99]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s6), <span class="hljs-built_in">cap</span>(s6), s6) <span class="hljs-comment">// 3 4 [3 99 77]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s7), <span class="hljs-built_in">cap</span>(s7), s7) <span class="hljs-comment">// 3 4 [3 4 88]</span>
	fmt.Println(<span class="hljs-built_in">len</span>(s8), <span class="hljs-built_in">cap</span>(s8), s8) <span class="hljs-comment">// 4 4 [3 4 88 66]</span>
}
</code></pre>
<p>وتصوّر الصورة التالية تخطيطات الذاكرة النهائية لقيم المصفوفة والشرائح المستخدمة في المثال أعلاه.</p>
<p><img src="/images/go101/fundamentals/slice-subslice-2.png" alt=""></p>
<p>نعلم من الصورة أن عناصر الشريحتين <code>s7</code> و<code>s8</code> مستضافة على قطعة ذاكرة أساسية مختلفة عن الحاويات الأخرى. أما عناصر الشرائح الأخرى فمستضافة على قطعة الذاكرة نفسها التي تستضيف المصفوفة <code>a</code>.</p>
<p>لاحظ أن عمليات الشرائح الفرعية قد تسبب نوعاً من تسريب الذاكرة. مثلاً، سيُهدر نصف الذاكرة المخصصة للشريحة المُرجَعة من استدعاء الدالة التالية ما لم تصبح الشريحة المُرجَعة غير قابلة للوصول (إذا لم تكن هناك شرائح أخرى تشترك مع الشريحة المُرجَعة في قطعة ذاكرة العناصر الأساسية).</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">f</span><span class="hljs-params">()</span></span> []<span class="hljs-type">int</span> {
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">10</span>, <span class="hljs-number">100</span>)
	<span class="hljs-keyword">return</span> s[<span class="hljs-number">50</span>:<span class="hljs-number">60</span>]
}
</code></pre>
<p>لاحظ أنه في الدالة أعلاه، الفهرس الأدنى (<code>50</code>) أكبر من طول <code>s</code> (<code>10</code>)، وهذا مسموح به.</p>
<h2 id="تحويل-الشريحة-إلى-مؤشر-مصفوفة">تحويل الشريحة إلى مؤشر مصفوفة</h2>
<p>منذ Go 1.17، يمكن تحويل شريحة إلى مؤشر مصفوفة. وفي هذا التحويل، إذا كان طول نوع المصفوفة الأساسي لنوع المؤشر أكبر من طول الشريحة، فسيحدث panic.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">type</span> S []<span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> A [<span class="hljs-number">2</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">type</span> P *A

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> x []<span class="hljs-type">int</span>
	<span class="hljs-keyword">var</span> y = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">0</span>)
	<span class="hljs-keyword">var</span> x0 = (*[<span class="hljs-number">0</span>]<span class="hljs-type">int</span>)(x) <span class="hljs-comment">// لا مشكلة، x0 == nil</span>
	<span class="hljs-keyword">var</span> y0 = (*[<span class="hljs-number">0</span>]<span class="hljs-type">int</span>)(y) <span class="hljs-comment">// لا مشكلة، y0 != nil</span>
	_, _ = x0, y0

	<span class="hljs-keyword">var</span> z = <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>)
	<span class="hljs-keyword">var</span> _ = (*[<span class="hljs-number">3</span>]<span class="hljs-type">int</span>)(z) <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = (*[<span class="hljs-number">2</span>]<span class="hljs-type">int</span>)(z) <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = (*A)(z)      <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = P(z)         <span class="hljs-comment">// لا مشكلة</span>

	<span class="hljs-keyword">var</span> w = S(z)
	<span class="hljs-keyword">var</span> _ = (*[<span class="hljs-number">3</span>]<span class="hljs-type">int</span>)(w) <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = (*[<span class="hljs-number">2</span>]<span class="hljs-type">int</span>)(w) <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = (*A)(w)      <span class="hljs-comment">// لا مشكلة</span>
	<span class="hljs-keyword">var</span> _ = P(w)         <span class="hljs-comment">// لا مشكلة</span>

	<span class="hljs-keyword">var</span> _ = (*[<span class="hljs-number">4</span>]<span class="hljs-type">int</span>)(z) <span class="hljs-comment">// سينتج panic</span>
}
</code></pre>
<h2 id="تحويل-الشريحة-إلى-مصفوفة">تحويل الشريحة إلى مصفوفة</h2>
<p>منذ Go 1.20، يمكن تحويل شريحة إلى مصفوفة. وفي هذا التحويل، إذا كان طول نوع المصفوفة أكبر من طول الشريحة، فسيحدث panic. ولا تشترك الشريحة والمصفوفة الناتجة في أي عنصر.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> s = []<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	<span class="hljs-keyword">var</span> a = [<span class="hljs-number">3</span>]<span class="hljs-type">int</span>(s[<span class="hljs-number">1</span>:])
	s[<span class="hljs-number">2</span>] = <span class="hljs-number">9</span>
	fmt.Println(s) <span class="hljs-comment">// [0 1 9 3]</span>
	fmt.Println(a) <span class="hljs-comment">// [1 2 3]</span>

	_ = [<span class="hljs-number">3</span>]<span class="hljs-type">int</span>(s[:<span class="hljs-number">2</span>]) <span class="hljs-comment">// panic</span>
}
</code></pre>
<h2 id="نسخ-عناصر-الشرائح-بالدالة-المدمجة-copy">نسخ عناصر الشرائح بالدالة المدمجة <code>copy</code></h2>
<p>يمكننا استخدام الدالة المدمجة <code>copy</code> لنسخ العناصر من شريحة إلى أخرى، ولا يُشترط أن يكون نوعا الشريحتين متطابقين، لكن يجب أن يتطابق نوعا عنصريهما. بعبارة أخرى، يجب أن تشترك شريحتا المعطاتين في النوع الأساسي نفسه. والوسيط الأول للدالة <code>copy</code> هو الشريحة الهدف والثاني هو الشريحة المصدر. ويمكن أن يتشارك الوسيطان بعض العناصر. وتُرجع الدالة <code>copy</code> عدد العناصر المنسوخة، وهو الأصغر من طولي الوسيطين.</p>
<p>وبمساعدة صيغة الشرائح الفرعية، يمكننا استخدام الدالة <code>copy</code> لنسخ العناصر بين مصفوفتين أو بين مصفوفة وشريحة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Ta []<span class="hljs-type">int</span>
	<span class="hljs-keyword">type</span> Tb []<span class="hljs-type">int</span>
	dest := Ta{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
	src := Tb{<span class="hljs-number">5</span>, <span class="hljs-number">6</span>, <span class="hljs-number">7</span>, <span class="hljs-number">8</span>, <span class="hljs-number">9</span>}
	n := <span class="hljs-built_in">copy</span>(dest, src)
	fmt.Println(n, dest) <span class="hljs-comment">// 3 [5 6 7]</span>
	n = <span class="hljs-built_in">copy</span>(dest[<span class="hljs-number">1</span>:], dest)
	fmt.Println(n, dest) <span class="hljs-comment">// 2 [5 5 6]</span>

	a := [<span class="hljs-number">4</span>]<span class="hljs-type">int</span>{} <span class="hljs-comment">// مصفوفة</span>
	n = <span class="hljs-built_in">copy</span>(a[:], src)
	fmt.Println(n, a) <span class="hljs-comment">// 4 [5 6 7 8]</span>
	n = <span class="hljs-built_in">copy</span>(a[:], a[<span class="hljs-number">2</span>:])
	fmt.Println(n, a) <span class="hljs-comment">// 2 [7 8 7 8]</span>
}
</code></pre>
<p>لاحظ أنه، كحالة خاصة، يمكن استخدام الدالة المدمجة <code>copy</code> لـ<a href="/article/fundamentals/string#use-string-as-byte-slice">نسخ البايتات من نص إلى شريحة بايتات</a>.</p>
<p>ولا يمكن أن تكون أي من معطاتَي استدعاء الدالة <code>copy</code> قيمة <code>nil</code> غير مُنمّطة (حتى Go 1.25).</p>
<h2 id="التكرار-على-عناصر-الحاويات">التكرار على عناصر الحاويات</h2>
<p>في Go، يمكن التكرار على مفاتيح وعناصر قيمة حاوية بالصيغة التالية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> key, element = <span class="hljs-keyword">range</span> aContainer {
	<span class="hljs-comment">// استخدم key وelement ...</span>
}
</code></pre>
<p>حيث <code>for</code> و<code>range</code> كلمتان مفتاحيتان، وتسمى <code>key</code> و<code>element</code> متغيري التكرار. وإذا كانت <code>aContainer</code> شريحة أو مصفوفة (أو مؤشر مصفوفة، انظر أدناه)، فيجب أن يكون نوع <code>key</code> هو النوع المدمج <code>int</code>.</p>
<p>ويمكن أن تكون علامة الإسناد <code>=</code> علامة تعريف متغير قصير <code>:=</code>، وفي هذه الحالة يكون متغيرا التكرار متغيرين جديدين معرَّفين ولا يظهران إلا داخل جسم كتلة الشيفرة <code>for-range</code>، وإذا كانت <code>aContainer</code> شريحة أو مصفوفة (أو مؤشر مصفوفة)، فيُستنتج نوع <code>key</code> على أنه <code>int</code>.</p>
<p>ومثل كتلة حلقة <code>for</code> التقليدية، تُنشئ كل كتلة حلقة <code>for-range</code> كتلتي شيفرة، إحداهما ضمنية والأخرى صريحة تتشكل باستخدام <code>{}</code>. والكتلة الصريحة متداخلة في الكتلة الضمنية.</p>
<p>ومثل كتل حلقات <code>for</code>، يمكن أيضاً استخدام جملتي <code>break</code> و<code>continue</code> في كتل حلقات <code>for-range</code>،</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">string</span>]<span class="hljs-type">int</span>{<span class="hljs-string">&quot;C&quot;</span>: <span class="hljs-number">1972</span>, <span class="hljs-string">&quot;C++&quot;</span>: <span class="hljs-number">1983</span>, <span class="hljs-string">&quot;Go&quot;</span>: <span class="hljs-number">2009</span>}
	<span class="hljs-keyword">for</span> lang, year := <span class="hljs-keyword">range</span> m {
		fmt.Printf(<span class="hljs-string">&quot;%v: %v \\n&quot;</span>, lang, year)
	}

	a := [...]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>}
	<span class="hljs-keyword">for</span> i, prime := <span class="hljs-keyword">range</span> a {
		fmt.Printf(<span class="hljs-string">&quot;%v: %v \\n&quot;</span>, i, prime)
	}

	s := []<span class="hljs-type">string</span>{<span class="hljs-string">&quot;go&quot;</span>, <span class="hljs-string">&quot;defer&quot;</span>, <span class="hljs-string">&quot;goto&quot;</span>, <span class="hljs-string">&quot;var&quot;</span>}
	<span class="hljs-keyword">for</span> i, keyword := <span class="hljs-keyword">range</span> s {
		fmt.Printf(<span class="hljs-string">&quot;%v: %v \\n&quot;</span>, i, keyword)
	}
}
</code></pre>
<p>ولصيغة كتلة الشيفرة <code>for-range</code> عدة أشكال مختلفة:</p>
<pre><code class="language-go">
<span class="hljs-comment">// تجاهل متغير التكرار key.</span>
<span class="hljs-keyword">for</span> _, element = <span class="hljs-keyword">range</span> aContainer {
	<span class="hljs-comment">// ...</span>
}

<span class="hljs-comment">// تجاهل متغير التكرار element.</span>
<span class="hljs-keyword">for</span> key, _ = <span class="hljs-keyword">range</span> aContainer {
	element = aContainer[key]
	<span class="hljs-comment">// ...</span>
}

<span class="hljs-comment">// متغير التكرار element محذوف.</span>
<span class="hljs-comment">// هذا الشكل مكافئ للأخير.</span>
<span class="hljs-keyword">for</span> key = <span class="hljs-keyword">range</span> aContainer {
	element = aContainer[key]
	<span class="hljs-comment">// ...</span>
}

<span class="hljs-comment">// تجاهل متغيري التكرار key وelement معاً.</span>
<span class="hljs-keyword">for</span> _, _ = <span class="hljs-keyword">range</span> aContainer {
	<span class="hljs-comment">// هذا الشكل ليس مفيداً كثيراً.</span>
}

<span class="hljs-comment">// متغيرا التكرار key وelement كلاهما</span>
<span class="hljs-comment">// محذوفان. هذا الشكل مكافئ للأخير.</span>
<span class="hljs-keyword">for</span> <span class="hljs-keyword">range</span> aContainer {
	<span class="hljs-comment">// هذا الشكل ليس مفيداً كثيراً.</span>
}
</code></pre>
<p>يُسمح بالتكرار على خرائط بقيمة <code>nil</code> أو شرائح بقيمة <code>nil</code>. ومثل هذه التكرارات لا تفعل شيئاً.</p>
<p>وبعض التفاصيل حول التكرار على الخرائط مذكورة هنا.</p>
<ul>
<li>بالنسبة للخريطة، ترتيب المُدخلات في تكرار ما ليس مضموناً أن يكون نفسه في التكرار التالي، حتى لو لم تُعدَّل الخريطة بين التكرارين. ووفقاً لمواصفات Go، الترتيب غير محدد (نوع من العشوائية).</li>
<li>إذا أُزيل مُدخَل خريطة (زوج مفتاح-عنصر) لم يُبلَغ بعد أثناء تكرار ما، فسيضمن عدم التكرار على ذلك المُدخَل في التكرار نفسه.</li>
<li>وإذا أُنشئ مُدخَل خريطة أثناء تكرار ما، فقد يُكرَّر على ذلك المُدخَل أثناء التكرار نفسه، أو لا.</li>
</ul>
<p>إذا كان مضموناً عدم وجود goroutines أخرى تتلاعب بالخريطة <code>m</code>، فالشيفرة التالية مضمونة لمسح جميع المُدخلات (عدا تلك التي مفاتيحها <code>NaN</code>) المخزنة في الخريطة <code>m</code>:</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> key := <span class="hljs-keyword">range</span> m {
	<span class="hljs-built_in">delete</span>(m, key)
}
</code></pre>
<p>(ملاحظة: قدّمت Go 1.21 <a href="#clear">دالة <code>clear</code> المدمجة</a>، التي يمكن استخدامها لمسح جميع مُدخلات خريطة، بما فيها تلك التي مفاتيحها <code>NaN</code>.)</p>
<p>وبالتأكيد، يمكن أيضاً التكرار على عناصر المصفوفات والشرائح باستخدام كتلة حلقة <code>for</code> التقليدية:</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; <span class="hljs-built_in">len</span>(anArrayOrSlice); i++ {
	<span class="hljs-comment">// ... استخدم anArrayOrSlice[i]</span>
}
</code></pre>
<p>وبالنسبة لكتلة حلقة <code>for-range</code> (سواء كان قبل <code>range</code> علامة <code>=</code> أو <code>:=</code>)</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> key, element = <span class="hljs-keyword">range</span> aContainer {...}
</code></pre>
<p>هناك حقيقتان مهمتان.</p>
<ol>
<li>الحاوية المكرَّر عليها هي نسخة من <code>aContainer</code>. لاحظ أن <a href="/article/fundamentals/value-part#about-value-copy">الجزء المباشر فقط من <code>aContainer</code> هو الذي يُنسخ</a>. ونسخة الحاوية مجهولة، لذا لا توجد طرق لتعديلها. - إذا كانت <code>aContainer</code> مصفوفة، فلن تنعكس التعديلات التي تُجرى على عناصر المصفوفة أثناء التكرار على متغيري التكرار. والسبب أن نسخة المصفوفة لا تشترك في العناصر مع المصفوفة.</li>
</ol>
<ul>
<li>وإذا كانت <code>aContainer</code> شريحة أو خريطة، فستنعكس التعديلات التي تُجرى على عناصر الشريحة أو الخريطة أثناء التكرار على متغيري التكرار. والسبب أن نسخة الشريحة (أو الخريطة) تشترك في جميع العناصر (المُدخلات) مع الشريحة (أو الخريطة).</li>
</ul>
<ol start="2">
<li>سيُسنَد زوج مفتاح-عنصر من نسخة <code>aContainer</code> (ويُنسخ) إلى زوج متغيري التكرار في كل خطوة تكرار، لذا لن تنعكس التعديلات التي تُجرى على الأجزاء المباشرة لمتغيري التكرار على العناصر (والمفاتيح بالنسبة للخرائط) المخزنة في <code>aContainer</code>. (لهذه الحقيقة، وبما أن استخدام كتل حلقات <code>for-range</code> هو الطريقة الوحيدة للتكرار على مفاتيح وعناصر الخرائط، يُنصح بعدم استخدام أنواع كبيرة الحجم كنوعي مفاتيح وعناصر الخرائط، لتجنب أعباء النسخ الكبيرة.)</li>
</ol>
<p>مثال يثبت الحقيقتين الأولى والثانية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">type</span> Person <span class="hljs-keyword">struct</span> {
		name <span class="hljs-type">string</span>
		age  <span class="hljs-type">int</span>
	}
	persons := [<span class="hljs-number">2</span>]Person {{<span class="hljs-string">&quot;Alice&quot;</span>, <span class="hljs-number">28</span>}, {<span class="hljs-string">&quot;Bob&quot;</span>, <span class="hljs-number">25</span>}}
	<span class="hljs-keyword">for</span> i, p := <span class="hljs-keyword">range</span> persons {
		fmt.Println(i, p)

		<span class="hljs-comment">// هذا التعديل ليس له تأثير على</span>
		<span class="hljs-comment">// التكرار، لأن المصفوفة المكرَّر عليها</span>
		<span class="hljs-comment">// نسخة من مصفوفة persons.</span>
		persons[<span class="hljs-number">1</span>].name = <span class="hljs-string">&quot;Jack&quot;</span>

		<span class="hljs-comment">// هذا التعديل ليس له تأثير على</span>
		<span class="hljs-comment">// مصفوفة persons، لأن p مجرد</span>
		<span class="hljs-comment">// نسخة من نسخة لعنصر من عناصر persons.</span>
		p.age = <span class="hljs-number">31</span>
	}
	fmt.Println(<span class="hljs-string">&quot;persons:&quot;</span>, &amp;persons)
}
</code></pre>
<p>المخرجات:</p>
<pre><code>
0 {Alice 28}
1 {Bob 25}
persons: &amp;[{Alice 28} {Jack 25}]
</code></pre>
<p>إذا غيّرنا المصفوفة أعلاه إلى شريحة، فإن التعديل على الشريحة أثناء التكرار يكون له تأثير على التكرار، لكن التعديل على متغير التكرار ليس له تأثير على الشريحة.</p>
<pre><code class="language-go">
...

	<span class="hljs-comment">// شريحة.</span>
	persons := []Person {{<span class="hljs-string">&quot;Alice&quot;</span>, <span class="hljs-number">28</span>}, {<span class="hljs-string">&quot;Bob&quot;</span>, <span class="hljs-number">25</span>}}
	<span class="hljs-keyword">for</span> i, p := <span class="hljs-keyword">range</span> persons {
		fmt.Println(i, p)

		<span class="hljs-comment">// الآن هذا التعديل له تأثير</span>
		<span class="hljs-comment">// على التكرار.</span>
		persons[<span class="hljs-number">1</span>].name = <span class="hljs-string">&quot;Jack&quot;</span>

		<span class="hljs-comment">// هذا التعديل لا يزال ليس له</span>
		<span class="hljs-comment">// أي تأثير حقيقي.</span>
		p.age = <span class="hljs-number">31</span>
	}
	fmt.Println(<span class="hljs-string">&quot;persons:&quot;</span>, &amp;persons)
}
</code></pre>
<p>وتصبح المخرجات:</p>
<pre><code>
0 {Alice 28}
1 {Jack 25}
persons: &amp;[{Alice 28} {Jack 25}]
</code></pre>
<p>ويثبت المثال التالي الحقيقة الثانية.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	m := <span class="hljs-keyword">map</span>[<span class="hljs-type">int</span>]<span class="hljs-keyword">struct</span>{ dynamic, strong <span class="hljs-type">bool</span> } {
		<span class="hljs-number">0</span>: {<span class="hljs-literal">true</span>, <span class="hljs-literal">false</span>},
		<span class="hljs-number">1</span>: {<span class="hljs-literal">false</span>, <span class="hljs-literal">true</span>},
		<span class="hljs-number">2</span>: {<span class="hljs-literal">false</span>, <span class="hljs-literal">false</span>},
	}

	<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> m {
		<span class="hljs-comment">// هذا السطر التالي ليس له تأثير على الخريطة m.</span>
		v.dynamic, v.strong = <span class="hljs-literal">true</span>, <span class="hljs-literal">true</span>
	}

	fmt.Println(m[<span class="hljs-number">0</span>]) <span class="hljs-comment">// {true false}</span>
	fmt.Println(m[<span class="hljs-number">1</span>]) <span class="hljs-comment">// {false true}</span>
	fmt.Println(m[<span class="hljs-number">2</span>]) <span class="hljs-comment">// {false false}</span>
}
</code></pre>
<p>كلفة إسناد شريحة أو خريطة صغيرة، لكن كلفة إسناد مصفوفة كبيرة إذا كان حجم نوع المصفوفة كبيراً. لذا، ليس من الجيد عموماً التكرار بـ range على مصفوفة كبيرة. ويمكننا التكرار بـ range على شريحة مشتقة من المصفوفة، أو التكرار بـ range على مؤشر إلى المصفوفة (انظر القسم التالي للتفاصيل).</p>
<p>وبالنسبة لمصفوفة أو شريحة، إذا كان حجم نوع عنصرها كبيراً، فليس من الجيد عموماً أيضاً استخدام متغير التكرار الثاني لتخزين العنصر المكرَّر عليه في كل خطوة حلقة. ولمثل هذه المصفوفات والشرائح، ينبغي استخدام شكل حلقة <code>for-range</code> بمتغير تكرار واحد أو حلقة <code>for</code> التقليدية للتكرار على عناصرها. وفي المثال التالي، الحلقة في الدالة <code>fa</code> أقل كفاءة بكثير من الحلقة في الدالة <code>fb</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">type</span> Buffer <span class="hljs-keyword">struct</span> {
	start, end <span class="hljs-type">int</span>
	data       [<span class="hljs-number">1024</span>]<span class="hljs-type">byte</span>
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fa</span><span class="hljs-params">(buffers []Buffer)</span></span> <span class="hljs-type">int</span> {
	numUnreads := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> _, buf := <span class="hljs-keyword">range</span> buffers {
		numUnreads += buf.end - buf.start
	}
	<span class="hljs-keyword">return</span> numUnreads
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">fb</span><span class="hljs-params">(buffers []Buffer)</span></span> <span class="hljs-type">int</span> {
	numUnreads := <span class="hljs-number">0</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> buffers {
		numUnreads += buffers[i].end - buffers[i].start
	}
	<span class="hljs-keyword">return</span> numUnreads
}
</code></pre>
<p>قبل Go 1.22، عندما تُنفَّذ كتلة حلقة <code>for-range</code> (لاحظ أن العلامة قبل <code>range</code> هي <code>:=</code>)</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> key, element := <span class="hljs-keyword">range</span> aContainer {...}
</code></pre>
<p>تُسنَد جميع أزواج المفتاح-العنصر إلى زوج متغيرَي التكرار نفسه. لكن منذ Go 1.22، سيُسنَد كل زوج مفتاح-عنصر إلى زوج متغيرَي تكرار مميز (أي ستُنشأ نسخة مميزة لكل متغير تكرار في كل تكرار حلقة).</p>
<p>ويوضح المثال التالي اختلافات السلوك بين إصدارات Go 1.21- و1.22+.</p>
<pre><code class="language-go">
<span class="hljs-comment">// forrange1.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">for</span> i, n := <span class="hljs-keyword">range</span> []<span class="hljs-type">int</span>{<span class="hljs-number">0</span>, <span class="hljs-number">1</span>, <span class="hljs-number">2</span>} {
		<span class="hljs-keyword">defer</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			fmt.Println(i, n)
		}()
	}
}
</code></pre>
<p>وباستخدام إصدارات مختلفة من سلسلة أدوات Go لتشغيل الشيفرة (<a href="/article/apps-and-libs/gotv">gotv</a> أداة تُستخدم لإدارة واستخدام تثبيتات متعددة متعايشة من إصدارات سلسلة أدوات Go الرسمية)، سنحصل على مخرجات مختلفة:</p>
<pre><code class="language-go">
$ gotv <span class="hljs-number">1.21</span>. run forrange1.<span class="hljs-keyword">go</span>
[Run]: $HOME/.cache/gotv/tag_go1<span class="hljs-number">.21</span><span class="hljs-number">.8</span>/bin/<span class="hljs-keyword">go</span> run forrange1.<span class="hljs-keyword">go</span>
<span class="hljs-number">2</span> <span class="hljs-number">2</span>
<span class="hljs-number">2</span> <span class="hljs-number">2</span>
<span class="hljs-number">2</span> <span class="hljs-number">2</span>
$ gotv <span class="hljs-number">1.22</span>. run forrange1.<span class="hljs-keyword">go</span>
[Run]: $HOME/.cache/gotv/tag_go1<span class="hljs-number">.22</span><span class="hljs-number">.1</span>/bin/<span class="hljs-keyword">go</span> run forrange1.<span class="hljs-keyword">go</span>
<span class="hljs-number">2</span> <span class="hljs-number">2</span>
<span class="hljs-number">1</span> <span class="hljs-number">1</span>
<span class="hljs-number">0</span> <span class="hljs-number">0</span>
</code></pre>
<p>مثال آخر:</p>
<pre><code class="language-go">
<span class="hljs-comment">// forrange2.go</span>
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> m = <span class="hljs-keyword">map</span>[*<span class="hljs-type">int</span>]<span class="hljs-type">uint32</span>{}
	<span class="hljs-keyword">for</span> i, n := <span class="hljs-keyword">range</span> []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>} {
		m[&amp;i]++
		m[&amp;n]++
	}
	fmt.Println(<span class="hljs-built_in">len</span>(m))
}
</code></pre>
<p>وباستخدام إصدارات مختلفة من سلسلة أدوات Go، سنحصل على المخرجات التالية:</p>
<pre><code class="language-go">
$ gotv <span class="hljs-number">1.21</span>. run forrange2.<span class="hljs-keyword">go</span>
[Run]: $HOME/.cache/gotv/tag_go1<span class="hljs-number">.21</span><span class="hljs-number">.8</span>/bin/<span class="hljs-keyword">go</span> run forrange2.<span class="hljs-keyword">go</span>
<span class="hljs-number">2</span>
$ gotv <span class="hljs-number">1.22</span>. run forrange2.<span class="hljs-keyword">go</span>
[Run]: $HOME/.cache/gotv/tag_go1<span class="hljs-number">.22</span><span class="hljs-number">.1</span>/bin/<span class="hljs-keyword">go</span> run forrange2.<span class="hljs-keyword">go</span>
<span class="hljs-number">6</span>
</code></pre>
<p>لذلك، هذا تغيير دلالي يكسر التوافق العكسي. لكن الدلالة الجديدة في الواقع أكثر انسجاماً مع توقعات الناس. ومن الناحية النظرية، لن تنكسر بهذا التغيير أي شيفرة قديمة ثبت أنها صحيحة منطقياً.</p>
<h2 id="استخدام-مؤشرات-المصفوفات-كمصفوفات">استخدام مؤشرات المصفوفات كمصفوفات</h2>
<p>في سيناريوهات كثيرة، يمكننا استخدام مؤشر إلى مصفوفة كما لو كان مصفوفة.</p>
<p>يمكننا استخدام range على مؤشر إلى مصفوفة للتكرار على عناصر المصفوفة. وبالنسبة للمصفوفات ذات الأطوال الكبيرة، هذه الطريقة أكثر كفاءة بكثير، لأن نسخ مؤشر أكثر كفاءة بكثير من نسخ مصفوفة كبيرة الحجم. وفي المثال التالي، كتلتا الحلقة متكافئتان وكلتاهما كفؤة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> a [<span class="hljs-number">100</span>]<span class="hljs-type">int</span>

	<span class="hljs-comment">// نسخ مؤشر غير مكلف.</span>
	<span class="hljs-keyword">for</span> i, n := <span class="hljs-keyword">range</span> &amp;a {
		fmt.Println(i, n)
	}

	<span class="hljs-comment">// نسخ شريحة غير مكلف.</span>
	<span class="hljs-keyword">for</span> i, n := <span class="hljs-keyword">range</span> a[:] {
		fmt.Println(i, n)
	}
}
</code></pre>
<p>إذا لم يُتجاهَل متغير التكرار الثاني في حلقة <code>for-range</code> ولم يُحذف، فإن استخدام range على مؤشر مصفوفة بقيمة <code>nil</code> سينتج panic. وفي المثال التالي، ستطبع كل من كتلتي الحلقة الأولى والثانية خمسة فهارس، أما الأخيرة فستنتج panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> p *[<span class="hljs-number">5</span>]<span class="hljs-type">int</span> <span class="hljs-comment">// nil</span>

	<span class="hljs-keyword">for</span> i, _ := <span class="hljs-keyword">range</span> p { <span class="hljs-comment">// لا مشكلة</span>
		fmt.Println(i)
	}

	<span class="hljs-keyword">for</span> i := <span class="hljs-keyword">range</span> p { <span class="hljs-comment">// لا مشكلة</span>
		fmt.Println(i)
	}

	<span class="hljs-keyword">for</span> i, n := <span class="hljs-keyword">range</span> p { <span class="hljs-comment">// panic</span>
		fmt.Println(i, n)
	}
}
</code></pre>
<p>ويمكن أيضاً استخدام مؤشرات المصفوفات لفهرسة عناصر المصفوفة. وفهرسة عناصر المصفوفة عبر مؤشر مصفوفة بقيمة <code>nil</code> تنتج panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	a := [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>}
	p := &amp;a
	p[<span class="hljs-number">0</span>], p[<span class="hljs-number">1</span>] = <span class="hljs-number">17</span>, <span class="hljs-number">19</span>
	fmt.Println(a) <span class="hljs-comment">// [17 19 5 7 11]</span>
	p = <span class="hljs-literal">nil</span>
	_ = p[<span class="hljs-number">0</span>] <span class="hljs-comment">// panic</span>
}
</code></pre>
<p>ويمكننا أيضاً اشتقاق شرائح من مؤشرات المصفوفات. واشتقاق الشرائح من مؤشر مصفوفة بقيمة <code>nil</code> ينتج panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	pa := &amp;[<span class="hljs-number">5</span>]<span class="hljs-type">int</span>{<span class="hljs-number">2</span>, <span class="hljs-number">3</span>, <span class="hljs-number">5</span>, <span class="hljs-number">7</span>, <span class="hljs-number">11</span>}
	s := pa[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>]
	fmt.Println(s) <span class="hljs-comment">// [3 5]</span>
	pa = <span class="hljs-literal">nil</span>
	s = pa[<span class="hljs-number">0</span>:<span class="hljs-number">0</span>] <span class="hljs-comment">// panic</span>
	<span class="hljs-comment">// لو نُفِّذ هذا السطر، فسينتج panic أيضاً.</span>
	_ = (*[<span class="hljs-number">0</span>]<span class="hljs-type">byte</span>)(<span class="hljs-literal">nil</span>)[:]
}
</code></pre>
<p>ويمكننا أيضاً تمرير مؤشرات المصفوفات كمعطيات للدالتين المدمجتين <code>len</code> و<code>cap</code>. ولن تنتج معطيات مؤشر المصفوفة بقيمة <code>nil</code> لهاتين الدالتين أي panic.</p>
<pre><code class="language-go">
<span class="hljs-keyword">var</span> pa *[<span class="hljs-number">5</span>]<span class="hljs-type">int</span> <span class="hljs-comment">// == nil</span>
fmt.Println(<span class="hljs-built_in">len</span>(pa), <span class="hljs-built_in">cap</span>(pa)) <span class="hljs-comment">// 5 5</span>
</code></pre>
<h2 id="استخدام-الدالة-المدمجة-clear-لمسح-مدخلات-الخريطة-وإعادة-ضبط-عناصر-الشريحة">استخدام الدالة المدمجة <code>clear</code> لمسح مُدخلات الخريطة وإعادة ضبط عناصر الشريحة</h2>
<p>قدّمت Go 1.21 الدالة المدمجة <code>clear</code>. وتُستخدم هذه الدالة لمسح مُدخلات الخريطة وإعادة ضبط عناصر الشريحة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
s := []<span class="hljs-type">int</span>{<span class="hljs-number">1</span>, <span class="hljs-number">2</span>, <span class="hljs-number">3</span>}
clear(s)
fmt.Println(s) <span class="hljs-comment">// [0 0 0]</span>

a := [<span class="hljs-number">4</span>]<span class="hljs-type">int</span>{<span class="hljs-number">5</span>, <span class="hljs-number">6</span>, <span class="hljs-number">7</span>, <span class="hljs-number">8</span>}
clear(a[<span class="hljs-number">1</span>:<span class="hljs-number">3</span>])
fmt.Println(a) <span class="hljs-comment">// [5 0 0 8]</span>

m := <span class="hljs-keyword">map</span>[<span class="hljs-type">float64</span>]<span class="hljs-type">float64</span>{}
x := <span class="hljs-number">0.0</span>
m[x] = x
x /= x <span class="hljs-comment">// x أصبح الآن NaN</span>
m[x] = x
fmt.Println(<span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// 2</span>
<span class="hljs-keyword">for</span> k := <span class="hljs-keyword">range</span> m {
	<span class="hljs-built_in">delete</span>(m, k)
}
fmt.Println(<span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// 1</span>
clear(m)
fmt.Println(<span class="hljs-built_in">len</span>(m)) <span class="hljs-comment">// 0</span>
}
</code></pre>
<p>ويمكننا أن نجد أن الدالة <code>clear</code> تستطيع حتى حذف مُدخلات الخريطة التي مفاتيحها <code>NaN</code>.</p>
<h2 id="تحسين-memclr">تحسين <code>memclr</code></h2>
<p>يُجري المصرِّف القياسي لـ Go عدة تحسينات بحيث يحوّل الحلقات ذات أنماط معينة إلى استدعاءات <code>memclr</code> داخلية. وقبل Go 1.21، يمكننا الاستفادة من هذه التحسينات لإعادة ضبط عناصر المصفوفات/الشرائح ومسح مُدخلات الخرائط.</p>
<p>وجُمعت هذه التحسينات (وكثير غيرها) في كتاب <a href="/category/optimizations">Go Optimizations 101</a>.</p>
<h2 id="قد-تقيم-استدعاءات-الدالتين-المدمجتين-len-وcap-في-وقت-التصريف">قد تُقيَّم استدعاءات الدالتين المدمجتين <code>len</code> و<code>cap</code> في وقت التصريف</h2>
<p>إذا كانت المعطاة الممرَّرة إلى استدعاء الدالة المدمجة <code>len</code> أو <code>cap</code> قيمة مصفوفة أو مؤشر مصفوفة، فيُقيَّم الاستدعاء في وقت التصريف وتكون نتيجة الاستدعاء ثابتاً مُنمّطاً نوعه النوع المدمج <code>int</code>. ويمكن ربط النتيجة بثوابت مسمّاة.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-keyword">var</span> a [<span class="hljs-number">5</span>]<span class="hljs-type">int</span>
<span class="hljs-keyword">var</span> p *[<span class="hljs-number">7</span>]<span class="hljs-type">string</span>

<span class="hljs-comment">// كلا N وM ثابتان مُنمّطان.</span>
<span class="hljs-keyword">const</span> N = <span class="hljs-built_in">len</span>(a)
<span class="hljs-keyword">const</span> M = <span class="hljs-built_in">cap</span>(p)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fmt.Println(N) <span class="hljs-comment">// 5</span>
	fmt.Println(M) <span class="hljs-comment">// 7</span>
}
</code></pre>
<p>وتوجد سيناريوهات أخرى تُقيَّم فيها استدعاءات الدالتين المدمجتين <code>len</code> و<code>cap</code> في وقت التصريف. اقرأ كتاب <a href="/category/details-and-tips">Go Details &amp; Tips 101</a> لمثل هذه الحالات.</p>
<h2 id="تعديل-خاصيتي-الطول-والسعة-لقيمة-شريحة-بشكل-فردي">تعديل خاصيتَي الطول والسعة لقيمة شريحة بشكل فردي</h2>
<p>ذُكر أعلاه أنه لا يمكن عموماً تعديل طول قيمة شريحة وسعتها بشكل فردي. ولا يمكن الكتابة فوق قيمة شريحة إلا ككل بإسناد قيمة شريحة أخرى إليها. لكن يمكننا تعديل طول شريحة وسعتها بشكل فردي باستخدام الانعكاس. وسيُشرح الانعكاس بالتفصيل في <a href="/article/fundamentals/reflection">مقال لاحق</a>.</p>
<p>مثال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;reflect&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	s := <span class="hljs-built_in">make</span>([]<span class="hljs-type">int</span>, <span class="hljs-number">2</span>, <span class="hljs-number">6</span>)
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 2 6</span>

	reflect.ValueOf(&amp;s).Elem().SetLen(<span class="hljs-number">3</span>)
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 3 6</span>

	reflect.ValueOf(&amp;s).Elem().SetCap(<span class="hljs-number">5</span>)
	fmt.Println(<span class="hljs-built_in">len</span>(s), <span class="hljs-built_in">cap</span>(s)) <span class="hljs-comment">// 3 5</span>
}
</code></pre>
<p>يجب ألا تكون المعطاة الثانية الممرَّرة إلى الدالة <code>reflect.SetLen</code> أكبر من السعة الحالية للشريحة المعطاة <code>s</code>. ويجب ألا تكون المعطاة الثانية الممرَّرة إلى الدالة <code>reflect.SetCap</code> أصغر من الطول الحالي للشريحة المعطاة <code>s</code> ولا أكبر من السعة الحالية للشريحة المعطاة <code>s</code>. وإلا فسيحدث panic.</p>
<p>وطريقة الانعكاس غير كفؤة جداً، فهي أبطأ من إسناد شريحة.</p>
<h2 id="مزيد-من-معالجات-الشرائح">مزيد من معالجات الشرائح</h2>
<p>لا تدعم Go مزيداً من عمليات الشرائح المدمجة، مثل استنساخ الشريحة وحذف العناصر وإدراجها. ويجب أن نركّب الطرق المدمجة لتحقيق تلك العمليات.</p>
<p>اقرأ فصل «Arrays and Slices» في كتاب <a href="/category/optimizations">Go Optimizations 101</a> لمعرفة كيفية تنفيذ مثل هذه العمليات بكفاءة.</p>
<h2 id="استخدام-الخرائط-لمحاكاة-المجموعات">استخدام الخرائط لمحاكاة المجموعات</h2>
<p>لا تدعم Go أنواع المجموعات المدمجة. لكن من السهل استخدام نوع خريطة لمحاكاة نوع مجموعة. وفي الممارسة العملية، غالباً ما نستخدم نوع الخريطة <code>map[K]struct{}</code> لمحاكاة نوع مجموعة نوع عنصره <code>K</code>. وحجم نوع عنصر الخريطة <code>struct{}</code> هو صفر، وعناصر قيم مثل أنواع الخرائط هذه لا تشغل مساحة ذاكرة.</p>
<h2 id="العمليات-المتعلقة-بالحاويات-ليست-متزامنة-داخليا">العمليات المتعلقة بالحاويات ليست متزامنة داخلياً</h2>
<p>لاحظ أن جميع عمليات الحاويات ليست متزامنة داخلياً. وبدون استخدام أي تقنية لمزامنة البيانات، لا مشكلة في أن تقرأ عدة goroutines حاوية بشكل متزامن، لكن لا يصح أن تتلاعب عدة goroutines بحاوية بشكل متزامن وكانت واحدة منها على الأقل تعدّل الحاوية. والحالة الأخيرة ستسبب تسابقات بيانات (data races)، بل قد تجعل الـ goroutines تنتج panic. ويجب أن نزامن عمليات الحاويات يدوياً. اقرأ المقالات عن <a href="/article/fundamentals/concurrent-synchronization-overview">مزامنات البيانات</a> للتفاصيل.</p>
`,e={slug:s,group:n,title:a,headings:p,html:l};export{e as default,n as group,p as headings,l as html,s as slug,a as title};
