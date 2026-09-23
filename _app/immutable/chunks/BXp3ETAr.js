const n="channel",s="fundamentals",a="القنوات في Go",e=[{depth:2,id:"مقدمة-عن-القنوات",text:"مقدمة عن القنوات"},{depth:2,id:"أنواع-القنوات-وقيمها",text:"أنواع القنوات وقيمها"},{depth:2,id:"مقارنات-قيم-القنوات",text:"مقارنات قيم القنوات"},{depth:2,id:"عمليات-القنوات",text:"عمليات القنوات"},{depth:2,id:"تنقل-قيم-عناصر-القناة-بالنسخ",text:"تُنقل قيم عناصر القناة بالنسخ"},{depth:2,id:"عن-جمع-النفايات-للقنوات-والـgoroutines",text:"عن جمع النفايات للقنوات والـgoroutines"},{depth:2,id:"عمليات-إرسال-القناة-واستقبالها-جمل-بسيطة",text:"عمليات إرسال القناة واستقبالها جمل بسيطة"},{depth:2,id:"for-range-على-القنوات",text:"for-range على القنوات"},{depth:2,id:"كتل-شيفرة-تدفق-التحكم-select-case",text:"كتل شيفرة تدفّق التحكم select-case"},{depth:2,id:"تنفيذ-آلية-select",text:"تنفيذ آلية select"},{depth:2,id:"المزيد",text:"المزيد"}],t=`<p>القناة ميزة مدمجة مهمة في Go. وهي إحدى الميزات التي تجعل Go فريدة. وإلى جانب ميزة فريدة أخرى، <a href="/article/fundamentals/control-flows-more#goroutine">goroutine</a>، تجعل القناة البرمجة المتزامنة مريحة وممتعة وتخفض صعوبات البرمجة المتزامنة.</p>
<p>تعمل القناة أساساً كأسلوب <a href="/article/fundamentals/control-flows-more#synchronization">مزامنة تزامن</a>. سيسرد هذا المقال جميع المفاهيم والصيغ والقواعد المتعلقة بالقنوات. ولفهم القنوات بشكل أفضل، يُوصف أيضاً باختصار البنية الداخلية للقنوات وبعض تفاصيل التنفيذ لدى مصرِّف/وقت تشغيل Go القياسي.</p>
<p>قد تكون المعلومات في هذا المقال صعبة بعض الشيء على المبرمجين الجدد على Go. وقد تحتاج بعض أجزاء هذا المقال إلى قراءتها عدة مرات لفهمها فهماً كاملاً.</p>
<h2 id="مقدمة-عن-القنوات">مقدمة عن القنوات</h2>
<p>من التوصيات (التي قدّمها Rob Pike) في البرمجة المتزامنة: لا تجعل (الحسابات) تتواصل عبر مشاركة الذاكرة، بل (اجعلها) تتشارك الذاكرة عبر التواصل (عبر القنوات). (يمكننا اعتبار كل حساب بمثابة goroutine في برمجة Go.)</p>
<p>التواصل عبر مشاركة الذاكرة ومشاركة الذاكرة عبر التواصل أسلوبان للبرمجة في البرمجة المتزامنة. عندما تتواصل الـgoroutines عبر مشاركة الذاكرة، نستخدم أساليب مزامنة التزامن التقليدية، مثل أقفال mutex، لحماية الذاكرة المشتركة ومنع تسابقات البيانات. ويمكننا استخدام القنوات لتحقيق مشاركة الذاكرة عبر التواصل.</p>
<p>توفّر Go أسلوباً فريداً لمزامنة التزامن هو القناة. تجعل القنوات الـgoroutines تتشارك الذاكرة عبر التواصل. يمكننا اعتبار القناة طابور FIFO (الوارد أولاً يُخدم أولاً) داخلياً في البرنامج. ترسل بعض الـgoroutines قيماً إلى الطابور (القناة) وتستقبل goroutines أخرى قيماً منه.</p>
<p>إلى جانب نقل القيم (عبر القنوات)، قد تنتقل أيضاً ملكية بعض القيم بين الـgoroutines. عندما ترسل goroutine قيمة إلى قناة، يمكننا اعتبار أن الـgoroutine تتخلى عن ملكية بعض القيم (التي يمكن الوصول إليها عبر القيمة المُرسَلة). وعندما تستقبل goroutine قيمة من قناة، يمكننا اعتبار أنها تكتسب ملكية بعض القيم (التي يمكن الوصول إليها عبر القيمة المُستقبَلة).</p>
<p>بالطبع، قد لا تنتقل أي ملكية أيضاً مع اتصالات القنوات.</p>
<p>غالباً ما يُشار إلى القيم (التي تنتقل ملكيتها) عبر القيمة المنقولة (لكن لا يُشترط ذلك). يُرجى ملاحظة أننا حين نتحدث هنا عن الملكية فإننا نعني الملكية من منظور منطقي. يمكن للقنوات في Go أن تساعد المبرمجين على كتابة شيفرة خالية من تسابقات البيانات بسهولة، لكنها لا تستطيع منعهم من كتابة شيفرة متزامنة سيئة على مستوى الصيغة.</p>
<p>رغم أن Go تدعم أيضاً أساليب مزامنة التزامن التقليدية، فإن القناة وحدها مواطن من الدرجة الأولى في Go. القناة نوع من الأنواع في Go، لذا يمكننا استخدام القنوات دون استيراد أي حزم. في المقابل، تُقدَّم أساليب مزامنة التزامن التقليدية تلك في الحزمتين القياسيتين <code>sync</code> و<code>sync/atomic</code>.</p>
<p>بصراحة، لكل أسلوب من أساليب مزامنة التزامن أفضل سيناريوهات استخدامه. لكن القناة لها <a href="/article/fundamentals/channel-use-cases">نطاق تطبيق أوسع وتنوّع أكبر في الاستخدام</a>. ومن مشكلات القنوات أن تجربة البرمجة بها ممتعة ومبهجة لدرجة أن المبرمجين كثيراً ما يفضّلون استخدامها حتى في السيناريوهات التي لا تكون فيها الأفضل.</p>
<h2 id="أنواع-القنوات-وقيمها">أنواع القنوات وقيمها</h2>
<p>مثل المصفوفة والشريحة والخريطة، لكل نوع قناة نوع عنصر. ولا يمكن للقناة نقل إلا قيم نوع عنصرها.</p>
<p>يمكن أن تكون أنواع القنوات ثنائية الاتجاه أو أحادية الاتجاه. لنفترض أن <code>T</code> نوع اعتباطي،</p>
<ol>
<li><code>chan T</code> يدل على نوع قناة ثنائية الاتجاه. تسمح المصرِّفات باستقبال قيم من القنوات ثنائية الاتجاه وإرسال قيم إليها معاً.</li>
<li><code>chan&lt;- T</code> يدل على نوع قناة للإرسال فقط. لا تسمح المصرِّفات باستقبال قيم من قنوات الإرسال فقط.</li>
<li><code>&lt;-chan T</code> يدل على نوع قناة للاستقبال فقط. لا تسمح المصرِّفات بإرسال قيم إلى قنوات الاستقبال فقط.</li>
</ol>
<p>يُسمّى <code>T</code> نوع العنصر لهذه الأنواع من القنوات.</p>
<p>يمكن تحويل قيم نوع القناة ثنائية الاتجاه <code>chan T</code> ضمنياً إلى النوعين <code>chan&lt;- T</code> (الإرسال فقط) و<code>&lt;-chan T</code> (الاستقبال فقط)، لكن ليس العكس (حتى لو صراحةً). ولا يمكن تحويل قيم نوع الإرسال فقط <code>chan&lt;- T</code> إلى نوع الاستقبال فقط <code>&lt;-chan T</code>، والعكس صحيح. لاحظ أن علامتي <code>&lt;-</code> في القيم الحرفية لأنواع القنوات مُعدِّلتان.</p>
<p>لكل قيمة قناة سعة، ستُشرح في القسم الذي يلي القسم التالي. تُسمّى قيمة القناة ذات السعة الصفرية قناة غير مخزّنة، وتُسمّى قيمة القناة ذات السعة غير الصفرية قناة مخزّنة.</p>
<p>تُمثَّل القيم الصفرية لأنواع القنوات بالمعرّف المعلن مسبقاً <code>nil</code>. ويجب إنشاء قيمة قناة غير nil باستخدام الدالة المدمجة <code>make</code>. على سبيل المثال، <code>make(chan int, 10)</code> تنشئ قناة نوع عنصرها <code>int</code>. ويحدّد المعطى الثاني في استدعاء الدالة <code>make</code> سعة القناة المُنشأة حديثاً. والمعطى الثاني اختياري وقيمته الافتراضية صفر.</p>
<h2 id="مقارنات-قيم-القنوات">مقارنات قيم القنوات</h2>
<p>جميع أنواع القنوات أنواع قابلة للمقارنة.</p>
<p>من مقالة <a href="/article/fundamentals/value-part">أجزاء القيمة</a>، نعلم أن قيم القنوات غير nil قيم متعددة الأجزاء. وإذا أُسندت قيمة قناة إلى أخرى، تشارك القناتان الجزء (الأجزاء) الأساسي نفسه. وبعبارة أخرى، تمثّل القناتان الكائن القناة الداخلي نفسه. وتكون نتيجة مقارنتهما <code>true</code>.</p>
<h2 id="عمليات-القنوات">عمليات القنوات</h2>
<p>هناك خمس عمليات مخصّصة للقنوات. لنفترض أن القناة هي <code>ch</code>، تُدرج هنا صيغتها واستدعاءات الدوال الخاصة بها.</p>
<ol>
<li>أغلق القناة باستخدام استدعاء الدالة التالي \`\`\`go</li>
</ol>
<p>close(ch)
<code>حيث \`close\` دالة مدمجة. يجب أن يكون معطى استدعاء الدالة \`close\` قيمة قناة، ويجب ألا تكون القناة \`ch\` قناة استقبال فقط. 2. أرسل قيمة، \`v\`، إلى القناة باستخدام الصيغة التالية</code>go</p>
<p>ch &lt;- v
<code>حيث يجب أن تكون \`v\` قيمة قابلة للإسناد إلى نوع عنصر القناة \`ch\`، ويجب ألا تكون القناة \`ch\` قناة استقبال فقط. لاحظ أن \`&lt;-\` هنا معامل إرسال إلى قناة. 3. استقبل قيمة من القناة باستخدام الصيغة التالية</code>go</p>
<p>&lt;-ch
<code>تُرجع عملية استقبال من قناة دائماً نتيجة واحدة على الأقل، وهي قيمة من نوع عنصر القناة، ويجب ألا تكون القناة \`ch\` قناة إرسال فقط. لاحظ أن \`&lt;-\` هنا معامل استقبال من قناة. نعم، تمثيله هو نفسه تمثيل معامل الإرسال إلى قناة. وفي معظم السيناريوهات، تُعدّ عملية الاستقبال من قناة تعبيراً أحادي القيمة. لكن عندما تُستخدم عملية قناة كتعبير المصدر الوحيد في إسناد، يمكن أن تُنتج قيمة منطقية ثانية اختيارية غير محدّدة النوع وتصبح تعبيراً متعدد القيم. وتشير القيمة المنطقية غير محدّدة النوع إلى ما إذا كانت النتيجة الأولى قد أُرسلت قبل إغلاق القناة. (سنعلم أدناه أنه يمكننا استقبال عدد غير محدود من القيم من قناة مغلقة.) عمليتا استقبال من قناة تُستخدمان كقيم مصدر في إسنادات:</code>go</p>
<p>v = &lt;-ch
v, sentBeforeClosed = &lt;-ch</p>
<pre><code>4. استعلم عن سعة مخزن القيم للقناة باستخدام استدعاء الدالة التالي \`\`\`go

cap(ch)
\`\`\` حيث \`cap\` دالة مدمجة قُدّمت في [الحاويات في Go](/article/fundamentals/container#cap-len). ونتيجة استدعاء الدالة \`cap\` قيمة من نوع \`int\`.
5. استعلم عن العدد الحالي للقيم في مخزن القيم (أو الطول) للقناة باستخدام استدعاء الدالة التالي \`\`\`go

len(ch)
\`\`\` حيث \`len\` دالة مدمجة قُدّمت سابقاً أيضاً. وقيمة إرجاع استدعاء الدالة \`len\` قيمة من نوع \`int\`. والطول الناتج هو عدد العناصر التي أُرسلت بنجاح إلى القناة المستعلَم عنها لكنها لم تُستقبل (لم تُؤخذ) بعد.

معظم العمليات الأساسية في Go غير متزامنة. بعبارة أخرى، ليست آمنة من التزامن. وتشمل هذه العمليات إسنادات القيم وتمرير المعطيات والتلاعب بعناصر الحاويات، إلخ. ومع ذلك، فإن جميع عمليات القنوات التي قُدّمت للتو متزامنة بالفعل، لذا لا حاجة إلى مزامنات إضافية لتنفيذها بأمان.

مثل معظم العمليات الأخرى في Go، إسنادات قيم القنوات غير متزامنة. وبالمثل، إسناد القيمة المُستقبَلة إلى قيمة أخرى غير متزامن أيضاً، رغم أن أي عملية استقبال من قناة متزامنة.

إذا كانت القناة المستعلَم عنها قناة nil، تُرجع كلتا الدالتين المدمجتين \`cap\` و\`len\` صفراً. وعمليتا الاستعلام بسيطتان لدرجة أنه لن تُقدَّم لهما شروح إضافية لاحقاً. وفي الواقع، نادراً ما تُستخدم العمليتان في الممارسة.

ستُشرح عمليات إرسال القناة واستقبالها وإغلاقها بالتفصيل في القسم التالي.

## شروح مفصّلة لعمليات القنوات

لجعل شروح عمليات القنوات بسيطة وواضحة، ستُصنَّف القنوات في ما تبقّى من هذا المقال إلى ثلاث فئات:

1. قنوات nil.
2. قنوات غير nil لكن مغلقة.
3. قنوات غير nil وغير مغلقة.

يلخّص الجدول التالي ببساطة سلوكيات جميع أنواع العمليات المطبَّقة على القنوات nil والمغلقة وغير المغلقة غير nil.

| العملية | قناة nil | قناة مغلقة | قناة غير مغلقة وغير nil |
| --- | --- | --- | --- |
| الإغلاق | panic | panic | نجاح الإغلاق &lt;sup&gt;(C)&lt;/sup&gt; |
| إرسال قيمة إلى | الحجب إلى الأبد | panic | الحجب أو نجاح الإرسال &lt;sup&gt;(B)&lt;/sup&gt; |
| استقبال قيمة من | الحجب إلى الأبد | عدم الحجب أبداً &lt;sup&gt;(D)&lt;/sup&gt; | الحجب أو نجاح الاستقبال &lt;sup&gt;(A)&lt;/sup&gt; |

بالنسبة إلى الحالات الخمس المعروضة دون أحرف علوية، فإن السلوكيات واضحة جداً.

1. إغلاق قناة nil أو قناة مغلقة بالفعل ينتج panic في الـgoroutine الحالية.
2. إرسال قيمة إلى قناة مغلقة ينتج أيضاً panic في الـgoroutine الحالية.
3. إرسال قيمة إلى قناة nil أو استقبال قيمة منها يجعل الـgoroutine الحالية تدخل حالة الحجب وتبقى فيها إلى الأبد.

وفي ما يلي شروح إضافية للحالات الأربع المعروضة بأحرف علوية (A وB وC وD).

لفهم أنواع القنوات وقيمها بشكل أفضل، ولتسهيل بعض الشروح، من المفيد جداً النظر في البنى الداخلية الخام لكائنات القنوات الداخلية.

يمكننا تصوّر أن كل قناة تتكوّن داخلياً من ثلاثة طوابير (كلها يمكن اعتبارها طوابير FIFO):

1. طابور الـgoroutines المستقبِلة (FIFO عموماً). الطابور قائمة مترابطة بلا حد للحجم. جميع الـgoroutines في هذا الطابور في حالة الحجب وتنتظر استقبال قيم من تلك القناة.
2. طابور الـgoroutines المرسِلة (FIFO عموماً). الطابور أيضاً قائمة مترابطة بلا حد للحجم. جميع الـgoroutines في هذا الطابور في حالة الحجب وتنتظر إرسال قيم إلى تلك القناة. وتُخزَّن أيضاً القيمة (أو عنوان القيمة، حسب تنفيذ المصرِّف) التي تحاول كل goroutine إرسالها في الطابور مع تلك الـgoroutine.
3. طابور مخزن القيم (FIFO قطعاً). هذا طابور دائري. وحجمه يساوي سعة القناة. وأنواع القيم المخزّنة في طابور المخزن هذا كلها نوع عنصر تلك القناة. وإذا بلغ العدد الحالي للقيم المخزّنة في طابور مخزن القيم للقناة سعة القناة، تُسمّى القناة في حالة الامتلاء. وإذا لم تُخزَّن أي قيم في طابور مخزن القيم للقناة حالياً، تُسمّى القناة في حالة الفراغ. وبالنسبة إلى قناة ذات سعة صفرية (غير مخزّنة)، فهي دائماً في حالتي الامتلاء والفراغ معاً.

تحمل كل قناة داخلياً قفل mutex يُستخدم لتجنّب تسابقات البيانات في جميع أنواع العمليات.

حالة عملية القناة A: عندما تحاول goroutine \`R\` استقبال قيمة من قناة غير nil وغير مغلقة، تكتسب الـgoroutine \`R\` أولاً القفل المرتبط بالقناة، ثم تنفّذ الخطوات التالية حتى يتحقق شرط واحد.

1. إذا لم يكن طابور مخزن القيم للقناة فارغاً، وفي هذه الحالة يجب أن يكون طابور الـgoroutines المستقبِلة للقناة فارغاً، تستقبل الـgoroutine \`R\` (بالسحب) قيمة من طابور مخزن القيم. وإذا لم يكن طابور الـgoroutines المرسِلة للقناة فارغاً أيضاً، تُسحب goroutine مرسِلة من طابور الـgoroutines المرسِلة وتُستأنف إلى حالة التشغيل مجدداً. وتُدفع القيمة التي تحاول الـgoroutine المرسِلة المسحوبة للتو إرسالها إلى طابور مخزن القيم للقناة. وتواصل الـgoroutine المستقبِلة \`R\` التشغيل. ولهذا السيناريو، تُسمّى عملية استقبال القناة عملية غير حاجبة.
2. وإلا (أي إذا كان طابور مخزن القيم للقناة فارغاً)، إذا لم يكن طابور الـgoroutines المرسِلة للقناة فارغاً، وفي هذه الحالة يجب أن تكون القناة غير مخزّنة، تسحب الـgoroutine المستقبِلة \`R\` goroutine مرسِلة من طابور الـgoroutines المرسِلة للقناة وتستقبل القيمة التي تحاول الـgoroutine المرسِلة المسحوبة للتو إرسالها. وتُفكّ حجب الـgoroutine المرسِلة المسحوبة للتو وتُستأنف إلى حالة التشغيل مجدداً. وتواصل الـgoroutine المستقبِلة \`R\` التشغيل. ولهذا السيناريو، تُسمّى عملية استقبال القناة عملية غير حاجبة.
3. إذا كان طابور مخزن القيم وطابور الـgoroutines المرسِلة للقناة فارغين معاً، تُدفع الـgoroutine \`R\` إلى طابور الـgoroutines المستقبِلة للقناة وتدخل حالة الحجب (وتبقى فيها). وقد تُستأنف إلى حالة التشغيل عندما ترسل goroutine أخرى قيمة إلى القناة لاحقاً. ولهذا السيناريو، تُسمّى عملية استقبال القناة عملية حاجبة.

حالة قاعدة القناة B: عندما تحاول goroutine \`S\` إرسال قيمة إلى قناة غير nil وغير مغلقة، تكتسب الـgoroutine \`S\` أولاً القفل المرتبط بالقناة، ثم تنفّذ الخطوات التالية حتى يتحقق شرط خطوة واحدة.

1. إذا لم يكن طابور الـgoroutines المستقبِلة للقناة فارغاً، وفي هذه الحالة يجب أن يكون طابور مخزن القيم للقناة فارغاً، تسحب الـgoroutine المرسِلة \`S\` goroutine مستقبِلة من طابور الـgoroutines المستقبِلة للقناة وترسل القيمة إلى الـgoroutine المستقبِلة المسحوبة للتو. وتُفكّ حجب الـgoroutine المستقبِلة المسحوبة للتو وتُستأنف إلى حالة التشغيل مجدداً. وتواصل الـgoroutine المرسِلة \`S\` التشغيل. ولهذا السيناريو، تُسمّى عملية إرسال القناة عملية غير حاجبة.
2. وإلا (أي إذا كان طابور الـgoroutines المستقبِلة فارغاً)، إذا لم يكن طابور مخزن القيم للقناة ممتلئاً، وفي هذه الحالة يجب أن يكون طابور الـgoroutines المرسِلة فارغاً أيضاً، تُدفع القيمة التي تحاول الـgoroutine المرسِلة \`S\` إرسالها إلى طابور مخزن القيم، وتواصل الـgoroutine المرسِلة \`S\` التشغيل. ولهذا السيناريو، تُسمّى عملية إرسال القناة عملية غير حاجبة.
3. إذا كان طابور الـgoroutines المستقبِلة فارغاً وطابور مخزن القيم للقناة ممتلئاً بالفعل، تُدفع الـgoroutine المرسِلة \`S\` إلى طابور الـgoroutines المرسِلة للقناة وتدخل حالة الحجب (وتبقى فيها). وقد تُستأنف إلى حالة التشغيل عندما تستقبل goroutine أخرى قيمة من القناة لاحقاً. ولهذا السيناريو، تُسمّى عملية إرسال القناة عملية حاجبة.

ذُكر أعلاه أنه بمجرد إغلاق قناة غير nil، سيُنتج إرسال قيمة إلى القناة panic في وقت التشغيل في الـgoroutine الحالية. لاحظ أن إرسال بيانات إلى قناة مغلقة يُعدّ عملية غير حاجبة.

حالة عملية القناة C: عندما تحاول goroutine إغلاق قناة غير nil وغير مغلقة، وبمجرد أن تكتسب الـgoroutine قفل القناة، تُنفَّذ الخطوتان التاليتان بالترتيب التالي.

1. إذا لم يكن طابور الـgoroutines المستقبِلة للقناة فارغاً، وفي هذه الحالة يجب أن يكون مخزن القيم للقناة فارغاً، تُسحب جميع الـgoroutines في طابور الـgoroutines المستقبِلة للقناة واحدة تلو الأخرى، وتستقبل كل منها قيمة صفرية من نوع عنصر القناة وتُستأنف إلى حالة التشغيل.
2. إذا لم يكن طابور الـgoroutines المرسِلة للقناة فارغاً، تُسحب جميع الـgoroutines في طابور الـgoroutines المرسِلة للقناة واحدة تلو الأخرى وتُنتج كل منها panic بسبب الإرسال إلى قناة مغلقة. وهذا هو سبب وجوب تجنّب عمليتي الإرسال والإغلاق المتزامنتين على القناة نفسها. في الواقع، عند تمكين [خيار كاشف تسابق البيانات في أمر go](https://golang.org/doc/articles/race_detector.html) (\`-race\`)، قد تُكتشف حالات الإرسال والإغلاق المتزامنين في وقت التشغيل ويُطرح panic في وقت التشغيل.

ملاحظة: بعد إغلاق قناة، تبقى القيم التي دُفعت بالفعل إلى مخزن قيم القناة موجودة. يُرجى قراءة الشروح التالية القريبة للحالة D للتفاصيل.

حالة عملية القناة D: بعد إغلاق قناة غير nil، لن تحجب عمليات استقبال القناة على القناة أبداً. ويمكن استقبال القيم الموجودة في مخزن قيم القناة رغم ذلك. وتبقى قيم الإرجاع المنطقية الثانية الاختيارية المصاحبة \`true\`. وبمجرد أخذ جميع القيم في مخزن القيم واستقبالها، ستُستقبل قيم صفرية لا نهائية من نوع عنصر القناة عبر أي من عمليات الاستقبال التالية على القناة. وكما ذُكر أعلاه، نتيجة الإرجاع الثانية الاختيارية لعملية استقبال من قناة قيمة منطقية غير محدّدة النوع تشير إلى ما إذا كانت النتيجة الأولى (القيمة المُستقبَلة) قد أُرسلت قبل إغلاق القناة. وإذا كانت نتيجة الإرجاع الثانية \`false\`، فيجب أن تكون نتيجة الإرجاع الأولى (القيمة المُستقبَلة) قيمة صفرية من نوع عنصر القناة.

معرفة ما هي عمليات إرسال أو استقبال القناة الحاجبة وغير الحاجبة مهمة لفهم آلية كتل تدفّق التحكم \`select\` التي ستُقدَّم في قسم لاحق.

في الشروح أعلاه، إذا سُحبت goroutine من طابور (سواء طابور الـgoroutines المرسِلة أو المستقبِلة) لقناة، وكانت الـgoroutine قد حُجبت بسبب دفعها إلى الطابور عند [كتلة شيفرة تدفّق التحكم \`select\`](#select)، فستُستأنف الـgoroutine إلى حالة التشغيل عند الخطوة 9 من [تنفيذ كتلة شيفرة تدفّق التحكم \`select\`](#select-implementation). وقد تُخرَج من طابور الـgoroutines المقابل لعدة قنوات مشاركة في كتلة شيفرة تدفّق التحكم \`select\`.

وفقاً للشروح المذكورة أعلاه، يمكننا استنتاج بعض الحقائق عن الطوابير الداخلية للقناة.

1. إذا كانت القناة مغلقة، فيجب أن يكون طابورا الـgoroutines المرسِلة والمستقبِلة فيها فارغين، لكن طابور مخزن القيم قد لا يكون فارغاً.
2. في أي وقت، إذا لم يكن مخزن القيم فارغاً، فيجب أن يكون طابور الـgoroutines المستقبِلة فارغاً.
3. في أي وقت، إذا لم يكن مخزن القيم ممتلئاً، فيجب أن يكون طابور الـgoroutines المرسِلة فارغاً.
4. إذا كانت القناة مخزّنة، ففي أي وقت يجب أن يكون أحد طابوري الـgoroutines للقناة على الأقل فارغاً (المرسِلة أو المستقبِلة أو كلاهما).
5. إذا كانت القناة غير مخزّنة، فيجب في معظم الأوقات أن يكون أحد طابورَي الـgoroutines المرسِلة والمستقبِلة فارغاً، باستثناء واحد. الاستثناء هو أن goroutine قد تُدفع إلى الطابورين معاً عند تنفيذ [كتلة شيفرة تدفّق التحكم \`select\`](#select).

## بعض أمثلة استخدام القنوات

الآن بعد أن قرأت القسم أعلاه، لنطّلع على بعض الأمثلة التي تستخدم القنوات لتعزيز فهمك.

مثال بسيط لطلب/استجابة. تتحدث الـgoroutines في هذا المثال إحداهما إلى الأخرى عبر قناة غير مخزّنة.

\`\`\`go

package main

import (
	&quot;fmt&quot;
	&quot;time&quot;
)

func main() {
	c := make(chan int) // قناة غير مخزّنة
	go func(ch chan&lt;- int, x int) {
		time.Sleep(time.Second)
		// &lt;-ch    // يفشل التصريف
		// أرسل القيمة واحجب حتى يُستقبل الناتج.
		ch &lt;- x*x // يُرسل 9
	}(c, 3)
	done := make(chan struct{})
	go func(ch &lt;-chan int) {
		// احجب حتى يُستقبل 9.
		n := &lt;-ch
		fmt.Println(n) // 9
		// ch &lt;- 123   // يفشل التصريف
		time.Sleep(time.Second)
		done &lt;- struct{}{}
	}(c)
	// احجب هنا حتى تستقبل القناة &quot;done&quot;
	// قيمة.
	&lt;-done
	fmt.Println(&quot;bye&quot;)
}
</code></pre>
<p>الناتج:</p>
<pre><code>
9
bye
</code></pre>
<p>عرض توضيحي لاستخدام قناة مخزّنة. هذا البرنامج ليس متزامناً، بل يوضّح فقط كيفية استخدام القنوات المخزّنة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">int</span>, <span class="hljs-number">2</span>) <span class="hljs-comment">// قناة مخزّنة</span>
	c &lt;- <span class="hljs-number">3</span>
	c &lt;- <span class="hljs-number">5</span>
	<span class="hljs-built_in">close</span>(c)
	fmt.Println(<span class="hljs-built_in">len</span>(c), <span class="hljs-built_in">cap</span>(c)) <span class="hljs-comment">// 2 2</span>
	x, ok := &lt;-c
	fmt.Println(x, ok) <span class="hljs-comment">// 3 true</span>
	fmt.Println(<span class="hljs-built_in">len</span>(c), <span class="hljs-built_in">cap</span>(c)) <span class="hljs-comment">// 1 2</span>
	x, ok = &lt;-c
	fmt.Println(x, ok) <span class="hljs-comment">// 5 true</span>
	fmt.Println(<span class="hljs-built_in">len</span>(c), <span class="hljs-built_in">cap</span>(c)) <span class="hljs-comment">// 0 2</span>
	x, ok = &lt;-c
	fmt.Println(x, ok) <span class="hljs-comment">// 0 false</span>
	x, ok = &lt;-c
	fmt.Println(x, ok) <span class="hljs-comment">// 0 false</span>
	fmt.Println(<span class="hljs-built_in">len</span>(c), <span class="hljs-built_in">cap</span>(c)) <span class="hljs-comment">// 0 2</span>
	<span class="hljs-built_in">close</span>(c) <span class="hljs-comment">// panic!</span>
	<span class="hljs-comment">// سيتسبب الإرسال أيضاً في panic إذا</span>
	<span class="hljs-comment">// أُزيل استدعاء close أعلاه.</span>
	c &lt;- <span class="hljs-number">7</span>
}
</code></pre>
<p>مباراة كرة قدم لا تنتهي أبداً.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> ball = <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>)
	kickBall := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(playerName <span class="hljs-type">string</span>)</span></span> {
		<span class="hljs-keyword">for</span> {
			fmt.Println(&lt;-ball, <span class="hljs-string">&quot;kicked the ball.&quot;</span>)
			time.Sleep(time.Second)
			ball &lt;- playerName
		}
	}
	<span class="hljs-keyword">go</span> kickBall(<span class="hljs-string">&quot;John&quot;</span>)
	<span class="hljs-keyword">go</span> kickBall(<span class="hljs-string">&quot;Alice&quot;</span>)
	<span class="hljs-keyword">go</span> kickBall(<span class="hljs-string">&quot;Bob&quot;</span>)
	<span class="hljs-keyword">go</span> kickBall(<span class="hljs-string">&quot;Emily&quot;</span>)
	ball &lt;- <span class="hljs-string">&quot;referee&quot;</span> <span class="hljs-comment">// ضربة البداية</span>
	<span class="hljs-keyword">var</span> c <span class="hljs-keyword">chan</span> <span class="hljs-type">bool</span>   <span class="hljs-comment">// nil</span>
	&lt;-c               <span class="hljs-comment">// الحجب هنا إلى الأبد</span>
}
</code></pre>
<p>يُرجى قراءة <a href="/article/fundamentals/channel-use-cases">حالات استخدام القنوات</a> لمزيد من أمثلة استخدام القنوات.</p>
<h2 id="تنقل-قيم-عناصر-القناة-بالنسخ">تُنقل قيم عناصر القناة بالنسخ</h2>
<p>عندما تُنقل قيمة من goroutine إلى أخرى، تُنسخ القيمة مرة واحدة على الأقل. وإذا مكثت القيمة المنقولة في مخزن قيم قناة، فستحدث نسختان في عملية النقل. تحدث نسخة عندما تُنسخ القيمة من الـgoroutine المرسِلة إلى مخزن القيم، وتحدث الأخرى عندما تُنسخ القيمة من مخزن القيم إلى الـgoroutine المستقبِلة. ومثل إسنادات القيم وتمرير معطيات الدوال، عندما تُنقل قيمة، <a href="/article/fundamentals/value-part#about-value-copy">يُنسخ جزءها المباشر فقط</a>.</p>
<p>بالنسبة إلى مصرِّف Go القياسي، يجب أن يكون حجم أنواع عناصر القناة أصغر من <code>65536</code>. ومع ذلك، عموماً، لا ينبغي إنشاء قنوات بأنواع عناصر كبيرة الحجم، لتجنّب كلفة نسخ كبيرة جداً في عملية نقل القيم بين الـgoroutines. لذا إذا كان حجم القيمة المنقولة كبيراً جداً، فمن الأفضل استخدام نوع عنصر مؤشري بدلاً من ذلك، لتجنّب كلفة نسخ قيمة كبيرة.</p>
<h2 id="عن-جمع-النفايات-للقنوات-والـgoroutines">عن جمع النفايات للقنوات والـgoroutines</h2>
<p>لاحظ أن القناة مُشار إليها من جميع الـgoroutines في طابور الـgoroutines المرسِلة أو المستقبِلة للقناة، لذا إذا لم يكن أي من طابوري القناة فارغاً، فلا يمكن جمع القناة كنفايات. وفي المقابل، إذا كانت goroutine محجوبة وباقية في طابور الـgoroutines المرسِلة أو المستقبِلة لقناة، فلا يمكن جمع الـgoroutine كنفايات أيضاً، حتى لو كانت القناة مُشاراً إليها من هذه الـgoroutine وحدها. في الواقع، لا يمكن جمع goroutine كنفايات إلا بعد خروجها بالفعل.</p>
<h2 id="عمليات-إرسال-القناة-واستقبالها-جمل-بسيطة">عمليات إرسال القناة واستقبالها جمل بسيطة</h2>
<p>عمليات إرسال القناة وعمليات استقبالها <a href="/article/fundamentals/expressions-and-statements#simple-statements">جمل بسيطة</a>. ويمكن دائماً استخدام عملية استقبال من قناة كتعبير أحادي القيمة. ويمكن استخدام الجمل البسيطة والتعبيرات في مواضع معينة من <a href="/article/fundamentals/control-flows">كتل تدفّق التحكم الأساسية</a>.</p>
<p>مثال تظهر فيه عمليتا إرسال القناة واستقبالها كجمل بسيطة في كتلتي تدفّق تحكم <code>for</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> (
	<span class="hljs-string">&quot;fmt&quot;</span>
	<span class="hljs-string">&quot;time&quot;</span>
)

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	fibonacci := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span> {
		c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">uint64</span>)
		<span class="hljs-keyword">go</span> <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> {
			<span class="hljs-keyword">var</span> x, y <span class="hljs-type">uint64</span> = <span class="hljs-number">0</span>, <span class="hljs-number">1</span>
			<span class="hljs-keyword">for</span> ; y &lt; (<span class="hljs-number">1</span> &lt;&lt; <span class="hljs-number">63</span>); c &lt;- y { <span class="hljs-comment">// هنا</span>
				x, y = y, x+y
			}
			<span class="hljs-built_in">close</span>(c)
		}()
		<span class="hljs-keyword">return</span> c
	}
	c := fibonacci()
	<span class="hljs-keyword">for</span> x, ok := &lt;-c; ok; x, ok = &lt;-c { <span class="hljs-comment">// هنا</span>
		time.Sleep(time.Second)
		fmt.Println(x)
	}
}
</code></pre>
<h2 id="for-range-على-القنوات"><code>for-range</code> على القنوات</h2>
<p>تنطبق كتلة شيفرة تدفّق التحكم <code>for-range</code> على القنوات. وستحاول الحلقة استقبال القيم المُرسَلة إلى قناة تكرارياً، حتى تُغلق القناة ويصبح طابور مخزن قيمها خالياً. ومع صيغة <code>for-range</code> على المصفوفات والشرائح والخرائط، يُسمح بعدة متغيرات تكرار. لكن بالنسبة إلى كتل <code>for-range</code> المطبَّقة على القنوات، يمكنك استخدام متغير تكرار واحد على الأكثر، يُستخدم لتخزين القيم المُستقبَلة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> v := <span class="hljs-keyword">range</span> aChannel {
	<span class="hljs-comment">// استخدم v</span>
}
</code></pre>
<p>يكافئ</p>
<pre><code class="language-go">
<span class="hljs-keyword">for</span> {
	v, ok = &lt;-aChannel
	<span class="hljs-keyword">if</span> !ok {
		<span class="hljs-keyword">break</span>
	}
	<span class="hljs-comment">// استخدم v</span>
}
</code></pre>
<p>بالطبع، يجب هنا ألا تكون قيمة <code>aChannel</code> قناة إرسال فقط. وإذا كانت قناة nil، فستحجب الحلقة هناك إلى الأبد.</p>
<p>على سبيل المثال، يمكن تبسيط كتلة الحلقة <code>for</code> الثانية في المثال المعروض في القسم الأخير إلى</p>
<pre><code class="language-go">
	<span class="hljs-keyword">for</span> x := <span class="hljs-keyword">range</span> c {
		time.Sleep(time.Second)
		fmt.Println(x)
	}
</code></pre>
<h2 id="كتل-شيفرة-تدفق-التحكم-select-case">كتل شيفرة تدفّق التحكم <code>select-case</code></h2>
<p>توجد صيغة كتلة شيفرة <code>select-case</code> مصمّمة خصيصاً للقنوات. والصيغة تشبه كثيراً صيغة كتلة <code>switch-case</code>. على سبيل المثال، يمكن أن توجد عدة فروع <code>case</code> وفرع <code>default</code> واحد على الأكثر في كتلة شيفرة <code>select-case</code>. لكن توجد أيضاً بعض الاختلافات الواضحة بينهما.</p>
<ul>
<li>لا يُسمح بأي تعبيرات أو جمل بعد الكلمة المفتاحية <code>select</code> (قبل <code>{</code>).</li>
<li>لا يُسمح باستخدام جمل <code>fallthrough</code> في فروع <code>case</code>.</li>
<li>يجب أن تكون كل جملة تلي الكلمة المفتاحية <code>case</code> في كتلة شيفرة <code>select-case</code> إما عملية استقبال من قناة أو جملة عملية إرسال إلى قناة. ويمكن أن تظهر عملية استقبال من قناة كقيمة مصدر في جملة إسناد بسيطة. ولاحقاً، ستُسمّى عملية القناة التي تلي الكلمة المفتاحية <code>case</code> عملية <code>case</code>.</li>
<li>إذا وُجدت عملية <code>case</code> واحدة غير حاجبة أو أكثر، سيختار وقت تشغيل Go عشوائياً إحدى هذه العمليات غير الحاجبة لتنفيذها، ثم يواصل تنفيذ فرع <code>case</code> المقابل.</li>
<li>إذا كانت جميع عمليات <code>case</code> في كتلة شيفرة <code>select-case</code> عمليات حاجبة، سيُختار فرع <code>default</code> للتنفيذ إذا كان فرع <code>default</code> موجوداً. وإذا كان فرع <code>default</code> غائباً، تُدفع الـgoroutine الحالية إلى طابور الـgoroutines المرسِلة أو المستقبِلة المقابل لكل قناة مشاركة في جميع عمليات <code>case</code>، ثم تدخل حالة الحجب.</li>
</ul>
<p>بحسب القواعد، كتلة شيفرة <code>select-case</code> بلا أي فروع، <code>select{}</code>، ستجعل الـgoroutine الحالية تبقى في حالة الحجب إلى الأبد.</p>
<p>سيدخل البرنامج التالي فرع <code>default</code> بالتأكيد.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> c <span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{} <span class="hljs-comment">// nil</span>
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> &lt;-c:             <span class="hljs-comment">// عملية حاجبة</span>
	<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-keyword">struct</span>{}{}: <span class="hljs-comment">// عملية حاجبة</span>
	<span class="hljs-keyword">default</span>:
		fmt.Println(<span class="hljs-string">&quot;Go here.&quot;</span>)
	}
}
</code></pre>
<p>مثال يوضّح كيفية استخدام محاولة الإرسال ومحاولة الاستقبال:</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;fmt&quot;</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-type">string</span>, <span class="hljs-number">2</span>)
	trySend := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">(v <span class="hljs-type">string</span>)</span></span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> c &lt;- v:
		<span class="hljs-keyword">default</span>: <span class="hljs-comment">// اذهب هنا إذا امتلأت c.</span>
		}
	}
	tryReceive := <span class="hljs-function"><span class="hljs-keyword">func</span><span class="hljs-params">()</span></span> <span class="hljs-type">string</span> {
		<span class="hljs-keyword">select</span> {
		<span class="hljs-keyword">case</span> v := &lt;-c: <span class="hljs-keyword">return</span> v
		<span class="hljs-keyword">default</span>: <span class="hljs-keyword">return</span> <span class="hljs-string">&quot;-&quot;</span> <span class="hljs-comment">// اذهب هنا إذا كانت c فارغة</span>
		}
	}
	trySend(<span class="hljs-string">&quot;Hello!&quot;</span>) <span class="hljs-comment">// نجح الإرسال</span>
	trySend(<span class="hljs-string">&quot;Hi!&quot;</span>)    <span class="hljs-comment">// نجح الإرسال</span>
	<span class="hljs-comment">// يفشل الإرسال، لكنه لن يحجب.</span>
	trySend(<span class="hljs-string">&quot;Bye!&quot;</span>)
	<span class="hljs-comment">// سينجح السطران التاليان</span>
	<span class="hljs-comment">// في الاستقبال.</span>
	fmt.Println(tryReceive()) <span class="hljs-comment">// Hello!</span>
	fmt.Println(tryReceive()) <span class="hljs-comment">// Hi!</span>
	<span class="hljs-comment">// يفشل السطر التالي في الاستقبال.</span>
	fmt.Println(tryReceive()) <span class="hljs-comment">// -</span>
}
</code></pre>
<p>المثال التالي فيه احتمال 50% لحدوث panic. وعمليتا <code>case</code> كلتاهما غير حاجبة في هذا المثال.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	c := <span class="hljs-built_in">make</span>(<span class="hljs-keyword">chan</span> <span class="hljs-keyword">struct</span>{})
	<span class="hljs-built_in">close</span>(c)
	<span class="hljs-keyword">select</span> {
	<span class="hljs-keyword">case</span> c &lt;- <span class="hljs-keyword">struct</span>{}{}:
		<span class="hljs-comment">// يحدث panic إذا اختيرت الحالة الأولى.</span>
	<span class="hljs-keyword">case</span> &lt;-c:
	}
}
</code></pre>
<h2 id="تنفيذ-آلية-select">تنفيذ آلية select</h2>
<p>آلية select في Go ميزة مهمة وفريدة. وتُدرج هنا خطوات <a href="https://github.com/golang/go/blob/master/src/runtime/select.go">تنفيذ آلية select في وقت تشغيل Go الرسمي</a>.</p>
<p>هناك عدة خطوات لتنفيذ كتلة <code>select-case</code>:</p>
<ol>
<li>تقييم جميع تعبيرات القنوات وتعبيرات القيم المشاركة التي قد تُرسَل في عمليات <code>case</code>، من الأعلى إلى الأسفل ومن اليسار إلى اليمين. ولا حاجة إلى تقييم قيم الوجهة لعمليات الاستقبال (كقيم مصدر) في الإسنادات في هذه اللحظة.</li>
<li>عشوائية ترتيب الفروع للاستطلاع في الخطوة 5. ويُوضع فرع <code>default</code> دائماً في الموضع الأخير في الترتيب الناتج. وقد تتكرر القنوات في عمليات <code>case</code>.</li>
<li>ترتيب جميع القنوات المشاركة في عمليات <code>case</code> لتجنّب الجمود (مع goroutines أخرى) في الخطوة التالية. ولا تبقى قنوات مكرّرة في أول <code>N</code> قناة من الترتيب الناتج، حيث <code>N</code> هو عدد القنوات المشاركة في عمليات <code>case</code>. وفي ما يلي، ترتيب أقفال القنوات مفهوم يشير إلى أول <code>N</code> قناة في الترتيب الناتج.</li>
<li>قفل (أي اكتساب أقفال) جميع القنوات المشاركة بترتيب أقفال القنوات الناتج في الخطوة الأخيرة.</li>
<li>استطلاع كل فرع في كتلة select بالترتيب العشوائي الناتج في الخطوة 2: 1. إذا كان هذا فرع <code>case</code> وكانت عملية القناة المقابلة عملية إرسال قيمة إلى قناة مغلقة، فاكشف أقفال جميع القنوات بترتيب أقفال القنوات العكسي واجعل الـgoroutine الحالية تحدث panic. انتقل إلى الخطوة 12.</li>
<li>إذا كان هذا فرع <code>case</code> وكانت عملية القناة المقابلة غير حاجبة، فنفّذ عملية القناة واكشف أقفال جميع القنوات بترتيب أقفال القنوات العكسي، ثم نفّذ جسم فرع <code>case</code> المقابل. وقد توقظ عملية القناة goroutine أخرى في حالة الحجب. انتقل إلى الخطوة 12.</li>
<li>إذا كان هذا فرع <code>default</code>، فاكشف أقفال جميع القنوات بترتيب أقفال القنوات العكسي ونفّذ جسم فرع <code>default</code>. انتقل إلى الخطوة 12. (حتى هنا، يكون فرع <code>default</code> غائباً وجميع عمليات <code>case</code> عمليات حاجبة.)</li>
<li>دفع (إدخال) الـgoroutine الحالية (مع معلومات فرع <code>case</code> المقابل) إلى طابور الـgoroutines المستقبِلة أو المرسِلة للقناة المشاركة في كل عملية <code>case</code>. وقد تُدفع الـgoroutine الحالية إلى طوابير قناة عدة مرات، لأن القنوات المشاركة في حالات متعددة قد تكون القناة نفسها.</li>
<li>جعل الـgoroutine الحالية تدخل حالة الحجب وكشف أقفال جميع القنوات بترتيب أقفال القنوات العكسي.</li>
<li>الانتظار في حالة الحجب حتى توقظ عمليات قنوات أخرى الـgoroutine الحالية، ...</li>
<li>تُوقظ الـgoroutine الحالية بعملية قناة أخرى في goroutine أخرى. وقد تكون العملية الأخرى عملية إغلاق قناة أو عملية إرسال/استقبال قناة. وإذا كانت عملية إرسال/استقبال قناة، فلا بد من وجود عملية استقبال/إرسال <code>case</code> للقناة (في كتلة <code>select-case</code> الجاري شرحها) تتعاون معها (بنقل قيمة). وفي التعاون، تُخرَج الـgoroutine الحالية من طابور الـgoroutines المستقبِلة/المرسِلة للقناة.</li>
<li>قفل جميع القنوات المشاركة بترتيب أقفال القنوات.</li>
<li>إخراج الـgoroutine الحالية من طابور الـgoroutines المستقبِلة أو المرسِلة للقناة المشاركة في كل عملية <code>case</code>، 1. إذا أُوقظت الـgoroutine الحالية بعملية إغلاق قناة، فانتقل إلى الخطوة 5.</li>
<li>إذا أُوقظت الـgoroutine الحالية بعملية إرسال/استقبال قناة، فقد وُجد فرع <code>case</code> المقابل لعملية الاستقبال/الإرسال المتعاونة بالفعل في عملية الإخراج، لذا اكتشف فقط أقفال جميع القنوات بترتيب أقفال القنوات العكسي ونفّذ فرع <code>case</code> المقابل.</li>
<li>انتهى.</li>
</ol>
<p>من التنفيذ، نعلم أن</p>
<ol>
<li>قد تبقى goroutine في طوابير الـgoroutines المرسِلة وطوابير الـgoroutines المستقبِلة لعدة قنوات في الوقت نفسه. بل يمكنها أن تبقى في طابور الـgoroutines المرسِلة وطابور الـgoroutines المستقبِلة للقناة نفسها في الوقت نفسه.</li>
<li>عندما تُستأنف goroutine محجوبة حالياً عند كتلة شيفرة <code>select-case</code> لاحقاً، ستُزال من جميع طوابير الـgoroutines المرسِلة وطوابير الـgoroutines المستقبِلة لجميع القنوات المشاركة في عمليات القنوات التي تلي الكلمات المفتاحية <code>case</code> في كتلة شيفرة <code>select-case</code>.</li>
</ol>
<h2 id="المزيد">المزيد</h2>
<p>يمكننا إيجاد المزيد من حالات استخدام القنوات في <a href="/article/fundamentals/channel-use-cases">هذا المقال</a>.</p>
<p>رغم أن القنوات يمكن أن تساعدنا على كتابة <a href="/article/fundamentals/channel-closing">شيفرة متزامنة صحيحة بسهولة</a>، فإنها، مثل أساليب مزامنة البيانات الأخرى، لن تمنعنا من <a href="/article/fundamentals/concurrent-common-mistakes">كتابة شيفرة متزامنة غير سليمة</a>.</p>
<p>قد لا تكون القناة دائماً أفضل حل لجميع حالات استخدام مزامنة البيانات. يُرجى قراءة <a href="/article/fundamentals/concurrent-synchronization-more">هذا المقال</a> و<a href="/article/fundamentals/concurrent-atomic-operation">هذا المقال</a> لمزيد من أساليب المزامنة في Go.</p>
`,o={slug:n,group:s,title:a,headings:e,html:t};export{o as default,s as group,e as headings,t as html,n as slug,a as title};
