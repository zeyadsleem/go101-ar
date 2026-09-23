const s="basic-types-and-value-literals",n="fundamentals",a="الأنواع الأساسية والقيم الحرفية الأساسية",e=[{depth:2,id:"الأنواع-الأساسية-المدمجة-في-go",text:"الأنواع الأساسية المدمجة في Go"},{depth:2,id:"القيم-الصفرية",text:"القيم الصفرية"},{depth:2,id:"القيم-الحرفية-الأساسية",text:"القيم الحرفية الأساسية"},{depth:3,id:"القيم-الحرفية-المنطقية",text:"القيم الحرفية المنطقية"},{depth:3,id:"القيم-الحرفية-للأعداد-الصحيحة",text:"القيم الحرفية للأعداد الصحيحة"},{depth:3,id:"القيم-الحرفية-للأعداد-العشرية",text:"القيم الحرفية للأعداد العشرية"},{depth:3,id:"القيم-الحرفية-التخيلية",text:"القيم الحرفية التخيلية"},{depth:3,id:"استخدام-في-القيم-الحرفية-العددية-لقراءة-أفضل",text:"استخدام _ في القيم الحرفية العددية لقراءة أفضل"},{depth:3,id:"القيم-الحرفية-لـ-rune",text:"القيم الحرفية لـ rune"},{depth:3,id:"القيم-الحرفية-النصية",text:"القيم الحرفية النصية"},{depth:2,id:"قابلية-تمثيل-القيم-الحرفية-العددية-الأساسية",text:"قابلية تمثيل القيم الحرفية العددية الأساسية"}],c=`<p>يمكن النظر إلى الأنواع على أنها قوالب للقيم، وإلى القيم على أنها نسخ من الأنواع. ستقدّم هذه المقالة الأنواع الأساسية المدمجة وقيمها الحرفية في Go. لن تُقدَّم الأنواع المركّبة في هذه المقالة.</p>
<h2 id="الأنواع-الأساسية-المدمجة-في-go">الأنواع الأساسية المدمجة في Go</h2>
<p>تدعم Go الأنواع الأساسية المدمجة التالية:</p>
<ul>
<li>نوع منطقي مدمج واحد: <code>bool</code>.</li>
<li>11 نوعًا عدديًا صحيحًا مدمجًا (أنواع الأعداد الصحيحة الأساسية): <code>int8</code>، <code>uint8</code>، <code>int16</code>، <code>uint16</code>، <code>int32</code>، <code>uint32</code>، <code>int64</code>، <code>uint64</code>، <code>int</code>، <code>uint</code>، و<code>uintptr</code>.</li>
<li>نوعان عدديان عشريان مدمجان: <code>float32</code> و<code>float64</code>.</li>
<li>نوعان عدديان مركّبان مدمجان: <code>complex64</code> و<code>complex128</code>.</li>
<li>نوع نصي مدمج واحد: <code>string</code>.</li>
</ul>
<p>ينتمي كل نوع من الأنواع الأساسية المدمجة السبعة عشر إلى صنف مختلف من الأنواع في Go. يمكنك استخدام الأنواع المدمجة أعلاه في الشيفرة دون استيراد أي حزم، مع أن جميع أسماء هذه الأنواع معرّفات غير مُصدَّرة.</p>
<p>خمسة عشر نوعًا من الأنواع الأساسية المدمجة السبعة عشر هي أنواع عددية. تشمل الأنواع العددية أنواع الأعداد الصحيحة والأنواع العشرية والأنواع المركّبة.</p>
<p>تدعم Go أيضًا اسمين مستعارين مدمجين للنوع،</p>
<ul>
<li><code>byte</code> اسم مستعار مدمج لـ <code>uint8</code>. يمكنك اعتبار <code>byte</code> و<code>uint8</code> النوع نفسه.</li>
<li><code>rune</code> اسم مستعار مدمج لـ <code>int32</code>. يمكنك اعتبار <code>rune</code> و<code>int32</code> النوع نفسه.</li>
</ul>
<p>أنواع الأعداد الصحيحة التي تبدأ أسماؤها بحرف <code>u</code> هي أنواع غير مُوقَّعة. قيم الأنواع غير المُوقَّعة غير سالبة دائمًا. الرقم في اسم النوع يعني عدد البتات الثنائية التي ستشغلها قيمة من هذا النوع في الذاكرة وقت التشغيل. مثلًا، تشغل كل قيمة من النوع <code>uint8</code> ثمانية بتات في الذاكرة. لذا فإن أكبر قيمة لـ <code>uint8</code> هي <code>255</code> (2<sup>8</sup>-1)، وأكبر قيمة لـ <code>int8</code> هي <code>127</code> (2<sup>7</sup>-1)، وأصغر قيمة لـ <code>int8</code> هي <code>-128</code> (-2<sup>7</sup>).</p>
<p>إذا شغلت قيمة ما N بت في الذاكرة، نقول إن حجم القيمة هو N بت. أحجام جميع قيم النوع الواحد متساوية دائمًا، لذا كثيرًا ما تُسمى أحجام القيم أحجام الأنواع.</p>
<p>نقيس عادةً حجم القيمة بعدد البايتات التي تشغلها في الذاكرة. يحتوي البايت الواحد على 8 بتات. لذا فإن حجم النوع <code>uint32</code> هو أربعة بايتات.</p>
<p>أحجام قيم <code>uintptr</code> و<code>int</code> و<code>uint</code> في الذاكرة تعتمد على التطبيق (implementation). عمومًا، حجم قيم <code>int</code> و<code>uint</code> هو 4 بايتات على معماريات 32 بت، و8 بايتات على معماريات 64 بت. ويجب أن يكون حجم قيمة <code>uintptr</code> كبيرًا بما يكفي لتخزين البتات غير المفسَّرة لأي عنوان ذاكرة.</p>
<p>الجزءان الحقيقي والتخيلي لقيمة <code>complex64</code> كلاهما من قيم <code>float32</code>، والجزءان الحقيقي والتخيلي لقيمة <code>complex128</code> كلاهما من قيم <code>float64</code>.</p>
<p>في الذاكرة، تُخزَّن جميع القيم العددية العشرية في Go بصيغة <a href="https://en.wikipedia.org/wiki/IEEE_754">IEEE-754</a>.</p>
<p>تمثّل القيمة المنطقية قيمة صدق. لا توجد في الذاكرة سوى قيمتين منطقيتين ممكنتين، ويُشار إليهما بالثابتين المُسمَّيين المُعرَّفين مسبقًا <code>false</code> و<code>true</code>. ستُقدَّم الثوابت المُسمَّاة في <a href="/article/fundamentals/constants-and-variables">المقالة التالية</a>.</p>
<p>منطقيًا، تدل القيمة النصية على قطعة من النص. وفي الذاكرة، تخزّن القيمة النصية تسلسلًا من البايتات، وهو تمثيل ترميز UTF-8 لقطعة النص التي تدل عليها القيمة النصية. يمكنك معرفة المزيد عن النصوص من مقالة <a href="/article/fundamentals/string">النصوص في Go</a> لاحقًا.</p>
<p>مع أنه لا يوجد سوى نوع مدمج واحد لكل من الأنواع المنطقية والأنواع النصية، يمكننا تعريف أنواع منطقية وأنواع نصية مخصّصة انطلاقًا من النوعين المنطقي والنصي المدمجين. لذا يمكن أن توجد أنواع منطقية وأنواع نصية كثيرة. والأمر نفسه ينطبق على أي صنف من الأنواع العددية. فيما يلي بعض أمثلة تعريف الأنواع. في هذه التعريفات، الكلمة <code>type</code> كلمة مفتاحية.</p>
<pre><code class="language-go">
<span class="hljs-comment">/* بعض تعريفات الأنواع */</span>

<span class="hljs-comment">// status و bool نوعان مختلفان.</span>
<span class="hljs-keyword">type</span> status <span class="hljs-type">bool</span>
<span class="hljs-comment">// MyString و string نوعان مختلفان.</span>
<span class="hljs-keyword">type</span> MyString <span class="hljs-type">string</span>
<span class="hljs-comment">// Id و uint64 نوعان مختلفان.</span>
<span class="hljs-keyword">type</span> Id <span class="hljs-type">uint64</span>
<span class="hljs-comment">// real و float32 نوعان مختلفان.</span>
<span class="hljs-keyword">type</span> <span class="hljs-built_in">real</span> <span class="hljs-type">float32</span>

<span class="hljs-comment">/* بعض تعريفات الأسماء المستعارة للأنواع */</span>

<span class="hljs-comment">// boolean و bool يدلان على النوع نفسه.</span>
<span class="hljs-keyword">type</span> boolean = <span class="hljs-type">bool</span>
<span class="hljs-comment">// Text و string يدلان على النوع نفسه.</span>
<span class="hljs-keyword">type</span> Text = <span class="hljs-type">string</span>
<span class="hljs-comment">// U8 و uint8 و byte تدل على النوع نفسه.</span>
<span class="hljs-keyword">type</span> U8 = <span class="hljs-type">uint8</span>
<span class="hljs-comment">// char و rune و int32 تدل على النوع نفسه.</span>
<span class="hljs-keyword">type</span> char = <span class="hljs-type">rune</span>
</code></pre>
<p>يمكننا تسمية النوع المخصّص <code>real</code> المعرَّف أعلاه والنوع المدمج <code>float32</code> كليهما نوعي float32. لاحظ أن كلمة float32 الثانية في الجملة السابقة إشارة عامة، في حين أن الأولى إشارة محدَّدة. وبالمثل، <code>MyString</code> و<code>string</code> نوعا نص، و<code>status</code> و<code>bool</code> نوعا bool، وهكذا.</p>
<p>يمكنك معرفة المزيد عن الأنواع المخصّصة في مقالة <a href="/article/fundamentals/type-system-overview">نظرة عامة على نظام الأنواع في Go</a> لاحقًا.</p>
<h2 id="القيم-الصفرية">القيم الصفرية</h2>
<p>لكل نوع قيمة صفرية. يمكن النظر إلى القيمة الصفرية للنوع على أنها القيمة الافتراضية له.</p>
<ul>
<li>القيمة الصفرية للنوع المنطقي هي false.</li>
<li>القيمة الصفرية للنوع العددي هي صفر، مع أن أصفار الأنواع العددية المختلفة قد تكون لها أحجام مختلفة في الذاكرة.</li>
<li>القيمة الصفرية للنوع النصي هي نص فارغ.</li>
</ul>
<h2 id="القيم-الحرفية-الأساسية">القيم الحرفية الأساسية</h2>
<p>القيمة الحرفية (literal) لأي قيمة هي تمثيل نصي لتلك القيمة في الشيفرة. وقد يكون للقيمة الواحدة العديد من القيم الحرفية. تُسمى القيم الحرفية التي تدل على قيم الأنواع الأساسية القيم الحرفية الأساسية.</p>
<h3 id="القيم-الحرفية-المنطقية">القيم الحرفية المنطقية</h3>
<p>لا تعرّف مواصفة Go قيمًا حرفية منطقية. لكن في البرمجة عمومًا، يمكننا اعتبار المعرّفين المُعرَّفين مسبقًا <code>false</code> و<code>true</code> قيمتين حرفيتين منطقيتين. غير أنه ينبغي أن تعلم أن الاثنين ليسا قيمتين حرفيتين بالمعنى الدقيق.</p>
<p>كما ذُكر أعلاه، يُشار إلى القيم الصفرية للأنواع المنطقية بالثابت <code>false</code> المُعرَّف مسبقًا.</p>
<h3 id="القيم-الحرفية-للأعداد-الصحيحة">القيم الحرفية للأعداد الصحيحة</h3>
<p>هناك أربع صيغ للقيم الحرفية للأعداد الصحيحة: الصيغة العشرية (الأساس 10)، والصيغة الثمانية (الأساس 8)، والصيغة الست عشرية (الأساس 16)، والصيغة الثنائية (الأساس 2). مثلًا، القيم الحرفية الأربع التالية للأعداد الصحيحة كلها تدل على <code>15</code> في النظام العشري.</p>
<pre><code class="language-go">
<span class="hljs-number">0xF</span> <span class="hljs-comment">// الصيغة الست عشرية (تبدأ بـ &quot;0x&quot; أو &quot;0X&quot;)</span>
<span class="hljs-number">0XF</span>

<span class="hljs-number">017</span> <span class="hljs-comment">// الصيغة الثمانية (تبدأ بـ &quot;0&quot; أو &quot;0o&quot; أو &quot;0O&quot;)</span>
<span class="hljs-number">0o17</span>
<span class="hljs-number">0O17</span>

<span class="hljs-number">0b1111</span> <span class="hljs-comment">// الصيغة الثنائية (تبدأ بـ &quot;0b&quot; أو &quot;0B&quot;)</span>
<span class="hljs-number">0B1111</span>

<span class="hljs-number">15</span> <span class="hljs-comment">// الصيغة العشرية (تبدأ بدون &quot;0&quot;)</span>
</code></pre>
<p>(ملاحظة: الصيغة الثنائية والصيغة الثمانية التي تبدأ بـ <code>0o</code> أو <code>0O</code> مدعومتان منذ Go 1.13.)</p>
<p>سيطبع البرنامج التالي نصين <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(<span class="hljs-number">15</span> == <span class="hljs-number">017</span>) <span class="hljs-comment">// true</span>
	<span class="hljs-built_in">println</span>(<span class="hljs-number">15</span> == <span class="hljs-number">0xF</span>) <span class="hljs-comment">// true</span>
}
</code></pre>
<p>لاحظ أن علامتي <code>==</code> هما معامل المقارنة «يساوي» (equal-to)، وسيُقدَّم في <a href="/article/fundamentals/operators">المعاملات الشائعة</a>.</p>
<p>عمومًا، يُشار إلى القيم الصفرية للأنواع الصحيحة بالقيمة الحرفية <code>0</code>، مع وجود قيم حرفية قانونية أخرى كثيرة للصفر الصحيح، مثل <code>00</code> و<code>0x0</code>. في الواقع، القيم الحرفية الصفرية التي ستُقدَّم في هذه المقالة لأنواع عددية أخرى يمكنها أيضًا تمثيل القيمة الصفرية لأي نوع صحيح.</p>
<h3 id="القيم-الحرفية-للأعداد-العشرية">القيم الحرفية للأعداد العشرية</h3>
<p>قد تحتوي القيمة الحرفية العشرية للعدد العشري على جزء صحيح عشري، وفاصلة عشرية، وجزء كسري عشري، وجزء أُسّي صحيح (أساسه 10). يبدأ هذا الجزء الأُسّي بالحرف <code>e</code> أو <code>E</code> ويُتبع بقيمة حرفية عشرية صحيحة (<code>xEn</code> تكافئ <code>x</code> مضروبًا في <code>10n</code>، و<code>xE-n</code> تكافئ <code>x</code> مقسومًا على <code>10n</code>). بعض الأمثلة:</p>
<pre><code class="language-go">
<span class="hljs-number">1.23</span>
<span class="hljs-number">01.23</span> <span class="hljs-comment">// == 1.23</span>
<span class="hljs-number">.23</span>
<span class="hljs-number">1.</span>
<span class="hljs-comment">// حرف &quot;e&quot; أو &quot;E&quot; يبدأ الجزء الأُسّي (أساسه 10).</span>
<span class="hljs-number">1.23e2</span>  <span class="hljs-comment">// == 123.0</span>
<span class="hljs-number">123E2</span>   <span class="hljs-comment">// == 12300.0</span>
<span class="hljs-number">123.E+2</span> <span class="hljs-comment">// == 12300.0</span>
<span class="hljs-number">1e-1</span>    <span class="hljs-comment">// == 0.1</span>
<span class="hljs-number">.1e0</span>    <span class="hljs-comment">// == 0.1</span>
<span class="hljs-number">0010e-2</span> <span class="hljs-comment">// == 0.1</span>
<span class="hljs-number">0e+5</span>    <span class="hljs-comment">// == 0.0</span>
</code></pre>
<p>منذ Go 1.13، تدعم Go أيضًا صيغة أخرى للقيم الحرفية العشرية: صيغة العدد العشري الست عشري (hexadecimal floating-point).</p>
<ul>
<li>يجب أن تنتهي القيمة الحرفية للعدد العشري الست عشري بجزء أُسّي أساسه 2، يبدأ بالحرف <code>p</code> أو <code>P</code> ويُتبع بقيمة حرفية عشرية صحيحة (<code>yPn</code> تكافئ <code>y</code> مضروبًا في <code>2n</code>، و<code>yP-n</code> تكافئ <code>y</code> مقسومًا على <code>2n</code>).</li>
<li>مثل القيم الحرفية الست عشرية للأعداد الصحيحة، يجب أن تبدأ القيمة الحرفية للعدد العشري الست عشري أيضًا بـ <code>0x</code> أو <code>0X</code>. وعلى خلاف القيم الحرفية الست عشرية للأعداد الصحيحة، قد تحتوي القيمة الحرفية للعدد العشري الست عشري على فاصلة جذرية وجزء كسري ست عشري.</li>
</ul>
<p>فيما يلي بعض القيم الحرفية القانونية للأعداد العشرية الست عشرية:</p>
<pre><code class="language-go">
<span class="hljs-number">0x1p-2</span>     <span class="hljs-comment">// == 1.0/4 = 0.25</span>
<span class="hljs-number">0x2.p10</span>    <span class="hljs-comment">// == 2.0 * 1024 == 2048.0</span>
<span class="hljs-number">0x1.Fp+0</span>   <span class="hljs-comment">// == 1+15.0/16 == 1.9375</span>
<span class="hljs-number">0X.8p1</span>     <span class="hljs-comment">// == 8.0/16 * 2 == 1.0</span>
<span class="hljs-number">0X1FFFP-16</span> <span class="hljs-comment">// == 0.1249847412109375</span>
</code></pre>
<p>غير أن ما يلي غير قانوني:</p>
<pre><code class="language-go">
<span class="hljs-number">0</span>x.p1    <span class="hljs-comment">// المانتيسا (mantissa) بلا أرقام</span>
<span class="hljs-number">1</span>p<span class="hljs-number">-2</span>     <span class="hljs-comment">// الأُس p يتطلب مانتيسا ست عشرية</span>
<span class="hljs-number">0x1</span><span class="hljs-number">.5e-2</span> <span class="hljs-comment">// المانتيسا الست عشرية تتطلب الأُس p</span>
</code></pre>
<p>ملاحظة: القيمة الحرفية التالية قانونية، لكنها ليست قيمة حرفية لعدد عشري. إنها في الواقع تعبير حسابي طرح. الحرف <code>e</code> فيها يعني <code>14</code> في النظام العشري. <code>0x15e</code> قيمة حرفية ست عشرية لعدد صحيح، و<code>-</code> معامل الطرح، و<code>2</code> قيمة حرفية عشرية لعدد صحيح. (ستُقدَّم المعاملات الحسابية في مقالة <a href="/article/fundamentals/operators">المعاملات الشائعة</a>.)</p>
<pre><code class="language-go">
<span class="hljs-number">0x15e</span><span class="hljs-number">-2</span> <span class="hljs-comment">// == 0x15e - 2 // تعبير طرح</span>
</code></pre>
<p>القيم الحرفية القياسية للقيمة الصفرية للأنواع العشرية هي <code>0.0</code>، مع وجود قيم حرفية قانونية أخرى كثيرة، مثل <code>0.</code> و<code>.0</code> و<code>0e0</code> و<code>0x0p0</code> وغيرها. في الواقع، القيم الحرفية الصفرية التي ستُقدَّم في هذه المقالة لأنواع عددية أخرى يمكنها أيضًا تمثيل القيمة الصفرية لأي نوع عشري.</p>
<h3 id="القيم-الحرفية-التخيلية">القيم الحرفية التخيلية</h3>
<p>تتكون القيمة الحرفية التخيلية من قيمة حرفية عشرية أو صحيحة والحرف الصغير <code>i</code>. أمثلة:</p>
<pre><code class="language-go">
<span class="hljs-number">1.23i</span>
<span class="hljs-number">1.i</span>
<span class="hljs-number">.23i</span>
<span class="hljs-number">123i</span>
<span class="hljs-number">0123i</span>   <span class="hljs-comment">// == 123i (للتوافق مع الإصدارات السابقة. انظر أدناه.)</span>
<span class="hljs-number">1.23E2i</span> <span class="hljs-comment">// == 123i</span>
<span class="hljs-number">1e-1i</span>
<span class="hljs-number">011i</span>   <span class="hljs-comment">// == 11i (للتوافق مع الإصدارات السابقة. انظر أدناه.)</span>
<span class="hljs-number">00011i</span> <span class="hljs-comment">// == 11i (للتوافق مع الإصدارات السابقة. انظر أدناه.)</span>
<span class="hljs-comment">// السطور التالية لا تُصرَّف بنجاح إلا منذ Go 1.13.</span>
<span class="hljs-number">0o11i</span>    <span class="hljs-comment">// == 9i</span>
<span class="hljs-number">0x11i</span>    <span class="hljs-comment">// == 17i</span>
<span class="hljs-number">0b11i</span>    <span class="hljs-comment">// == 3i</span>
<span class="hljs-number">0X.8p-0i</span> <span class="hljs-comment">// == 0.5i</span>
</code></pre>
<p>لاحظ أنه قبل Go 1.13، كان الحرف <code>i</code> في القيمة الحرفية التخيلية لا يُسبَق إلا بقيمة حرفية عشرية. وللتوافق مع الإصدارات الأقدم، منذ Go 1.13، ما زالت القيم الحرفية الصحيحة الظاهرة بصيغة الأعداد الصحيحة الثمانية التي لا تبدأ بـ <code>0o</code> و<code>0O</code> تُعتبر قيمًا حرفية عشرية، مثل <code>011i</code> و<code>0123i</code> و<code>00011i</code> في المثال أعلاه.</p>
<p>تُستخدم القيم الحرفية التخيلية لتمثيل الأجزاء التخيلية من القيم المركّبة. إليك بعض القيم الحرفية التي تدل على قيم مركّبة:</p>
<pre><code class="language-go">
<span class="hljs-number">1</span> + <span class="hljs-number">2i</span>       <span class="hljs-comment">// == 1.0 + 2.0i</span>
<span class="hljs-number">1.</span> - <span class="hljs-number">.1i</span>     <span class="hljs-comment">// == 1.0 + -0.1i</span>
<span class="hljs-number">1.23i</span> - <span class="hljs-number">7.89</span> <span class="hljs-comment">// == -7.89 + 1.23i</span>
<span class="hljs-number">1.23i</span>        <span class="hljs-comment">// == 0.0 + 1.23i</span>
</code></pre>
<p>القيم الحرفية القياسية للقيم الصفرية للأنواع المركّبة هي <code>0.0+0.0i</code>، مع وجود قيم حرفية قانونية أخرى كثيرة، مثل <code>0i</code> و<code>.0i</code> و<code>0+0i</code> وغيرها. في الواقع، القيم الحرفية الصفرية التي ستُقدَّم في هذه المقالة لأنواع عددية أخرى يمكنها أيضًا تمثيل القيمة الصفرية لأي نوع مركّب.</p>
<h3 id="استخدام-في-القيم-الحرفية-العددية-لقراءة-أفضل">استخدام <code>_</code> في القيم الحرفية العددية لقراءة أفضل</h3>
<p>منذ Go 1.13، يمكن أن تظهر الشرطات السفلية <code>_</code> في القيم الحرفية الصحيحة والعشرية والتخيلية كفواصل بين الأرقام لتعزيز قراءة الشيفرة. ولكن انتبه، في القيمة الحرفية العددية:</p>
<ul>
<li>لا يُسمح باستخدام أي <code>_</code> كأول أو آخر محرف في القيمة الحرفية،</li>
<li>يجب أن يكون طرفا أي <code>_</code> إما بادئات حرفية (مثل <code>0X</code>) أو محارف رقمية قانونية.</li>
</ul>
<p>بعض القيم الحرفية العددية القانونية وغير القانونية التي تحتوي شرطات سفلية:</p>
<pre><code class="language-go">
<span class="hljs-comment">// القانونية:</span>
<span class="hljs-number">6_9</span>          <span class="hljs-comment">// == 69</span>
<span class="hljs-number">0_33_77_22</span>   <span class="hljs-comment">// == 0337722</span>
<span class="hljs-number">0x_Bad_Face</span>  <span class="hljs-comment">// == 0xBadFace</span>
<span class="hljs-number">0X_1F_FFP-16</span> <span class="hljs-comment">// == 0X1FFFP-16</span>
<span class="hljs-number">0b1011_0111</span> + <span class="hljs-number">0xA_B.Fp2i</span>

<span class="hljs-comment">// غير القانونية:</span>
_69        <span class="hljs-comment">// لا يمكن أن يظهر _ كأول محرف</span>
<span class="hljs-number">69</span>_        <span class="hljs-comment">// لا يمكن أن يظهر _ كآخر محرف</span>
<span class="hljs-number">6</span>__9       <span class="hljs-comment">// أحد طرفي _ محرف غير قانوني</span>
<span class="hljs-number">0</span>_xBadFace <span class="hljs-comment">// الحرف &quot;x&quot; ليس رقمًا ثمانيًا قانونيًا</span>
<span class="hljs-number">1</span>_<span class="hljs-number">.5</span>       <span class="hljs-comment">// الفاصلة &quot;.&quot; ليست رقمًا ثمانيًا قانونيًا</span>
<span class="hljs-number">1.</span>_5       <span class="hljs-comment">// الفاصلة &quot;.&quot; ليست رقمًا ثمانيًا قانونيًا</span>
</code></pre>
<h3 id="القيم-الحرفية-لـ-rune">القيم الحرفية لـ rune</h3>
<p>أنواع rune، بما فيها أنواع rune المخصّصة المعرَّفة والنوع المدمج <code>rune</code> (المعروف أيضًا باسم النوع <code>int32</code>)، هي أنواع صحيحة خاصة، لذا يمكن الإشارة إلى جميع قيم rune بالقيم الحرفية الصحيحة المُقدَّمة أعلاه. ومن جهة أخرى، يمكن أيضًا تمثيل كثير من قيم جميع أنواع الأعداد الصحيحة بقيم rune الحرفية المُقدَّمة أدناه في هذا القسم الفرعي.</p>
<p>الغرض من قيمة rune تخزين نقطة رمز (code point) من Unicode. عمومًا، يمكننا اعتبار نقطة الرمز محرف Unicode، لكن ينبغي أن نعلم أن بعض محارف Unicode تتكون كل منها من أكثر من نقطة رمز واحدة.</p>
<p>تُكتب قيمة rune الحرفية بمحرف واحد أو أكثر محاطين بزوج من علامات الاقتباس. تدل المحارف المُحاطة على قيمة نقطة رمز Unicode واحدة. وهناك بعض الصيغ الفرعية الطفيفة لقيمة rune الحرفية. أكثر صيغ قيم rune الحرفية شيوعًا هي مجرد إحاطة المحارف التي تدل عليها قيم rune بعلامتي اقتباس مفردتين. مثلًا</p>
<pre><code class="language-go">
<span class="hljs-string">&#x27;a&#x27;</span> <span class="hljs-comment">// محرف إنجليزي</span>
<span class="hljs-string">&#x27;π&#x27;</span>
<span class="hljs-string">&#x27;众&#x27;</span> <span class="hljs-comment">// محرف صيني</span>
</code></pre>
<p>صيغ قيمة rune الحرفية التالية تكافئ <code>'a'</code> (قيمة Unicode للمحرف <code>a</code> هي 97).</p>
<pre><code class="language-go">
<span class="hljs-comment">// 141 هو التمثيل الثماني للعدد العشري 97.</span>
<span class="hljs-string">&#x27;\\141&#x27;</span>
<span class="hljs-comment">// 61 هو التمثيل الست عشري للعدد العشري 97.</span>
<span class="hljs-string">&#x27;\\x61&#x27;</span>
<span class="hljs-string">&#x27;\\u0061&#x27;</span>
<span class="hljs-string">&#x27;\\U00000061&#x27;</span>
</code></pre>
<p>انتبه: يجب أن يتبع <code>\\</code> بالضبط ثلاثة أرقام ثمانية لتمثيل قيمة بايت، ويجب أن يتبع <code>\\x</code> بالضبط رقمان ست عشريان لتمثيل قيمة بايت، ويجب أن يتبع <code>\\u</code> بالضبط أربعة أرقام ست عشرية لتمثيل قيمة rune، ويجب أن يتبع <code>\\U</code> بالضبط ثمانية أرقام ست عشرية لتمثيل قيمة rune. ويجب أن يمثل كل تسلسل أرقام ثمانية أو ست عشرية كهذا نقطة رمز Unicode قانونية، وإلا فشل التصريف.</p>
<p>سيطبع البرنامج التالي 7 نصوص <code>true</code>.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;a&#x27;</span> == <span class="hljs-number">97</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;a&#x27;</span> == <span class="hljs-string">&#x27;\\141&#x27;</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;a&#x27;</span> == <span class="hljs-string">&#x27;\\x61&#x27;</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;a&#x27;</span> == <span class="hljs-string">&#x27;\\u0061&#x27;</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;a&#x27;</span> == <span class="hljs-string">&#x27;\\U00000061&#x27;</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-number">0x61</span> == <span class="hljs-string">&#x27;\\x61&#x27;</span>)
	<span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\u4f17&#x27;</span> == <span class="hljs-string">&#x27;众&#x27;</span>)
}
</code></pre>
<p>في الواقع، نادرًا ما تُستخدم صيغ قيم rune الحرفية الأربع المذكورة للتو لقيم rune في الممارسة العملية. وتُستخدم أحيانًا في القيم الحرفية النصية المُفسَّرة (انظر القسم الفرعي التالي للتفاصيل).</p>
<p>إذا كانت قيمة rune الحرفية مكونة من محرفين (دون احتساب علامتي الاقتباس)، أولهما المحرف <code>\\</code> والثاني ليس محرفًا رقميًا ولا <code>x</code> ولا <code>u</code> ولا <code>U</code>، فسيُهرَّب المحرفان المتتاليان كمحرف خاص واحد. وأزواج المحارف الممكن هروبها هي:</p>
<pre><code class="language-go">
\\a   (قيمة Unicode <span class="hljs-number">0x07</span>) تنبيه أو جرس
\\b   (قيمة Unicode <span class="hljs-number">0x08</span>) مسافة خلفية
\\f   (قيمة Unicode <span class="hljs-number">0x0C</span>) تغذية نموذج
\\n   (قيمة Unicode <span class="hljs-number">0x0A</span>) تغذية سطر أو سطر جديد
\\r   (قيمة Unicode <span class="hljs-number">0x0D</span>) إرجاع عربة
\\t   (قيمة Unicode <span class="hljs-number">0x09</span>) جدولة أفقية
\\v   (قيمة Unicode <span class="hljs-number">0x0b</span>) جدولة رأسية
\\\\   (قيمة Unicode <span class="hljs-number">0x5c</span>) شرطة مائلة عكسية
\\<span class="hljs-string">&#x27;   (قيمة Unicode 0x27) علامة اقتباس مفردة
</span></code></pre>
<p><code>\\n</code> هو زوج محارف الهروب الأكثر استخدامًا.</p>
<p>مثال:</p>
<pre><code class="language-go">
    <span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\n&#x27;</span>) <span class="hljs-comment">// 10</span>
    <span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\r&#x27;</span>) <span class="hljs-comment">// 13</span>
    <span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\&#x27;&#x27;</span>) <span class="hljs-comment">// 39</span>

    <span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\n&#x27;</span> == <span class="hljs-number">10</span>)     <span class="hljs-comment">// true</span>
    <span class="hljs-built_in">println</span>(<span class="hljs-string">&#x27;\\n&#x27;</span> == <span class="hljs-string">&#x27;\\x0A&#x27;</span>) <span class="hljs-comment">// true</span>
</code></pre>
<p>هناك قيم حرفية كثيرة يمكنها الإشارة إلى القيم الصفرية لأنواع rune، مثل <code>'\\000'</code> و<code>'\\x00'</code> و<code>'\\u0000'</code> وغيرها. في الواقع، يمكننا أيضًا استخدام أي قيمة حرفية عددية قُدِّمت أعلاه لتمثيل قيم أنواع rune، مثل <code>0</code> و<code>0x0</code> و<code>0.0</code> و<code>0e0</code> و<code>0i</code> وغيرها.</p>
<h3 id="القيم-الحرفية-النصية">القيم الحرفية النصية</h3>
<p>القيم النصية في Go مُرمَّزة بترميز UTF-8. في الواقع، يجب أن تكون جميع ملفات مصدر Go متوافقة مع ترميز UTF-8.</p>
<p>هناك صيغتان للقيم الحرفية النصية: القيمة الحرفية النصية المُفسَّرة (صيغة علامتي الاقتباس المزدوجتين) والقيمة الحرفية النصية الخام (صيغة علامتي الاقتباس العكسيتين). مثلًا، القيمتان الحرفيتان النصيتان التاليتان متكافئتان:</p>
<pre><code class="language-go">
<span class="hljs-comment">// الصيغة المُفسَّرة.</span>
<span class="hljs-string">&quot;Hello\\nworld!\\n\\&quot;你好世界\\&quot;&quot;</span>

<span class="hljs-comment">// الصيغة الخام.</span>
<span class="hljs-string">\`Hello
world!
&quot;你好世界&quot;\`</span>
</code></pre>
<p>في القيمة الحرفية النصية المُفسَّرة أعلاه، يُهرَّب كل زوج محرفين <code>\\n</code> كمحرف سطر جديد واحد، ويُهرَّب كل زوج محرفين <code>\\&quot;</code> كمحرف اقتباس مزدوج واحد. معظم أزواج محارف الهروب هذه هي نفسها المستخدمة في قيم rune الحرفية المُقدَّمة أعلاه، باستثناء أن <code>\\&quot;</code> قانوني فقط في القيم الحرفية النصية المُفسَّرة و\`\`\` قانوني فقط في قيم rune الحرفية.</p>
<p>يمكن أيضًا استخدام تسلسل المحارف <code>\\</code> و<code>\\x</code> و<code>\\u</code> و<code>\\U</code> المتبوع بعدة أرقام ثمانية أو ست عشرية، كما قُدِّم في القسم السابق، في القيم الحرفية النصية المُفسَّرة.</p>
<pre><code class="language-go">
<span class="hljs-comment">// القيم الحرفية النصية المُفسَّرة التالية متكافئة.</span>
<span class="hljs-string">&quot;\\141\\142\\143&quot;</span>
<span class="hljs-string">&quot;\\x61\\x62\\x63&quot;</span>
<span class="hljs-string">&quot;\\x61b\\x63&quot;</span>
<span class="hljs-string">&quot;abc&quot;</span>

<span class="hljs-comment">// القيم الحرفية النصية المُفسَّرة التالية متكافئة.</span>
<span class="hljs-string">&quot;\\u4f17\\xe4\\xba\\xba&quot;</span>
      <span class="hljs-comment">// قيمة Unicode للمحرف 众 هي 4f17، وهي</span>
      <span class="hljs-comment">// مُرمَّزة بترميز UTF-8 بثلاثة بايتات: e4 bc 97.</span>
<span class="hljs-string">&quot;\\xe4\\xbc\\x97\\u4eba&quot;</span>
      <span class="hljs-comment">// قيمة Unicode للمحرف 人 هي 4eba، وهي</span>
      <span class="hljs-comment">// مُرمَّزة بترميز UTF-8 بثلاثة بايتات: e4 ba ba.</span>
<span class="hljs-string">&quot;\\xe4\\xbc\\x97\\xe4\\xba\\xba&quot;</span>
<span class="hljs-string">&quot;众人&quot;</span>
</code></pre>
<p>انتبه إلى أن كل محرف إنجليزي (نقطة رمز) يُمثَّل ببايت واحد، في حين أن كل محرف صيني (نقطة رمز) يُمثَّل بثلاثة بايتات.</p>
<p>في القيمة الحرفية النصية الخام، لا تُهرَّب أي تسلسلات محارف. ولا يُسمح بظهور محرف علامة الاقتباس العكسية في القيمة الحرفية النصية الخام. ولتحقيق توافق أفضل بين المنصات، تُهمَل محارف إرجاع العربة (نقطة رمز Unicode <code>0x0D</code>) داخل القيم الحرفية النصية الخام.</p>
<p>يمكن الإشارة إلى القيم الصفرية للأنواع النصية بالقيمة الحرفية <code>&quot;&quot;</code> أو \`\`\`\`.</p>
<h2 id="قابلية-تمثيل-القيم-الحرفية-العددية-الأساسية">قابلية تمثيل القيم الحرفية العددية الأساسية</h2>
<p>لا يمكن استخدام قيمة حرفية عددية لتمثيل قيمة صحيحة إلا إذا لم تكن بحاجة إلى تقريب. مثلًا، يمكن استخدام <code>1.23e2</code> لتمثيل قيم أي نوع صحيح أساسي، لكن لا يمكن استخدام <code>1.23</code> لتمثيل قيم أي نوع صحيح أساسي. ويُسمح بالتقريب عند استخدام قيمة حرفية عددية لتمثيل قيم عددية أساسية غير صحيحة.</p>
<p>لكل نوع عددي أساسي نطاق قيم قابل للتمثيل. لذا، إذا تجاوزت قيمة حرفية نطاق قيم نوع ما، فإنها لا تكون قابلة للتمثيل كقيم من ذلك النوع.</p>
<p>بعض الأمثلة:</p>
<table>
<thead>
<tr>
<th>القيمة الحرفية</th>
<th>الأنواع التي يمكن تمثيل قيمها بهذه القيمة الحرفية</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>256</code></td>
<td>جميع الأنواع العددية الأساسية باستثناء نوعي int8 و uint8.</td>
</tr>
<tr>
<td><code>255</code></td>
<td>جميع الأنواع العددية الأساسية باستثناء أنواع int8.</td>
</tr>
<tr>
<td><code>-123</code></td>
<td>جميع الأنواع العددية الأساسية باستثناء الأنواع غير المُوقَّعة.</td>
</tr>
<tr>
<td><code>123</code></td>
<td>جميع الأنواع العددية الأساسية.</td>
</tr>
<tr>
<td><code>123.000</code></td>
<td></td>
</tr>
<tr>
<td><code>1.23e2</code></td>
<td></td>
</tr>
<tr>
<td><code>'a'</code></td>
<td></td>
</tr>
<tr>
<td><code>1.0+0i</code></td>
<td></td>
</tr>
<tr>
<td><code>1.23</code></td>
<td>جميع الأنواع العددية العشرية والمركّبة الأساسية.</td>
</tr>
<tr>
<td><code>0x10000000000000000</code></td>
<td></td>
</tr>
<tr>
<td>(16 صفرًا)</td>
<td></td>
</tr>
<tr>
<td><code>3.5e38</code></td>
<td>جميع الأنواع العددية العشرية والمركّبة الأساسية باستثناء نوعي float32 و complex64.</td>
</tr>
<tr>
<td><code>1+2i</code></td>
<td>جميع الأنواع العددية المركّبة الأساسية.</td>
</tr>
<tr>
<td><code>2e+308</code></td>
<td>لا شيء من الأنواع الأساسية.</td>
</tr>
</tbody>
</table>
<p>ملاحظات:</p>
<ul>
<li>بما أنه لا يمكن لأي قيمة من الأنواع الصحيحة الأساسية التي توفرها Go أن تستوعب <code>0x10000000000000000</code>، فإن هذه القيمة الحرفية غير قابلة للتمثيل كقيم لأي نوع صحيح أساسي.</li>
<li>أكبر قيمة IEEE-754 float32 يمكن تمثيلها بدقة هي <code>3.40282346638528859811704183484516925440e+38</code>، لذا فإن <code>3.5e38</code> غير قابلة للتمثيل كقيم لأي من نوعي float32 و complex64.</li>
<li>أكبر قيمة IEEE-754 float64 يمكن تمثيلها بدقة هي <code>1.797693134862315708145274237317043567981e+308</code>، لذا فإن <code>2e+308</code> غير قابلة للتمثيل كقيم لأي من النوعين <code>float64</code> و<code>complex128</code>.</li>
<li>أخيرًا، انتبه: مع أن <code>0x10000000000000000</code> يمكن أن تمثّل قيمًا من أنواع float32، إلا أنها لا تستطيع تمثيل أي قيم float32 بدقة في الذاكرة. بعبارة أخرى، ستُقرَّب إلى أقرب قيمة float32 يمكن تمثيلها بدقة في الذاكرة عندما تُستخدم كقيم من أنواع float32.</li>
</ul>
`,p={slug:s,group:n,title:a,headings:e,html:c};export{p as default,n as group,e as headings,c as html,s as slug,a as title};
