const s="basic-code-elements-introduction",n="fundamentals",a="مقدمة إلى عناصر الشيفرة المصدرية",e=[{depth:2,id:"البرمجة-وعناصر-الشيفرة-المصدرية",text:"البرمجة وعناصر الشيفرة المصدرية"},{depth:2,id:"برنامج-go-تجريبي-بسيط",text:"برنامج Go تجريبي بسيط"},{depth:2,id:"حول-فواصل-الأسطر",text:"حول فواصل الأسطر"}],o=`<p>تشتهر Go ببساطتها ونظافة صياغتها. تقدّم هذه المقالة عناصر الشيفرة المصدرية الشائعة في البرمجة من خلال مثال بسيط. سيساعد ذلك المبرمجين الجدد في Go (gophers) على تكوين فكرة أساسية عن استخدام عناصر Go.</p>
<h2 id="البرمجة-وعناصر-الشيفرة-المصدرية">البرمجة وعناصر الشيفرة المصدرية</h2>
<p>يمكن النظر إلى البرمجة على أنها التلاعب بالعمليات بكل الطرق الممكنة لتحقيق أهداف معيّنة. تكتب العمليات البيانات وتقرؤها من أجهزة العتاد لإنجاز المهام. وفي الحواسيب الحديثة، العمليات الأولية هي تعليمات CPU وGPU منخفضة المستوى. وتشمل أجهزة العتاد الشائعة الذاكرة، والقرص، وبطاقة الشبكة، وبطاقة الرسوميات، والشاشة، ولوحة المفاتيح، والفأرة، وما إلى ذلك.</p>
<p>البرمجة عبر التلاعب بالتعليمات منخفضة المستوى مباشرةً أمرٌ مضنٍ وعُرضة للخطأ. لذلك تُغلّف لغات البرمجة عالية المستوى بعض العمليات منخفضة المستوى، وتُجرّد البيانات، لجعل البرمجة أكثر بديهية وملاءمةً للبشر.</p>
<p>في لغات البرمجة عالية المستوى الشائعة، تتحقق العمليات أساساً عبر استدعاء الدوال واستخدام المعاملات. وتدعم معظم لغات البرمجة عالية المستوى الشائعة عدة أنواع من مسارات التحكم الشرطية والحلقية، ويمكننا اعتبارها عمليات خاصة. وصياغة مسارات التحكم هذه قريبة من لغة البشر، بحيث تكون الشيفرة التي يكتبها المبرمجون سهلة الفهم.</p>
<p>تُجرَّد البيانات في معظم لغات البرمجة عالية المستوى إلى أنواع وقيم. ويمكن النظر إلى الأنواع على أنها قوالب للقيم، وإلى القيم على أنها تجسيدات للأنواع. وتدعم معظم اللغات عدة أنواع مدمجة، كما تدعم الأنواع المخصّصة. ونظام الأنواع في لغة برمجة هو روح تلك اللغة.</p>
<p>قد يُستخدم عدد كبير من القيم في البرمجة. ويمكن تمثيل بعضها بقيمها الحرفية (تمثيلاتها النصية) مباشرةً، لكن لا يمكن ذلك لبعضها الآخر. ولجعل البرمجة مرنة وأقل عرضة للخطأ، تُسمّى قيم كثيرة. وتشمل هذه القيم المتغيرات والثوابت المسمّاة.</p>
<p>تُسمّى الدوال المسمّاة والقيم المسمّاة (بما فيها المتغيرات والثوابت المسمّاة) والأنواع المعرّفة واسم النوع المستعار (type alias) عناصر الشيفرة. ويجب أن تكون أسماء عناصر الشيفرة <a href="/article/fundamentals/keywords-and-identifiers#identifier">معرّفات</a>. ويجب أيضاً أن تكون أسماء الحزم وأسماء استيراد الحزم معرّفات.</p>
<p>تُترجم شيفرة البرمجة عالية المستوى إلى تعليمات CPU منخفضة المستوى بواسطة المصرّفات كي تُنفَّذ. ولمساعدة المصرّفات على تحليل شيفرة البرمجة عالية المستوى، تُحجز كلمات كثيرة لمنع استخدامها كمعرّفات. وتُسمّى هذه الكلمات <a href="/article/fundamentals/keywords-and-identifiers#keyword">كلمات مفتاحية</a>.</p>
<p>تستخدم كثير من لغات البرمجة عالية المستوى الحديثة الحزم لتنظيم الشيفرة. ويجب أن تستورد حزمةٌ حزمةً أخرى لتستخدم عناصر الشيفرة المصدَّرة (العامة) في تلك الحزمة. ويجب أيضاً أن تكون أسماء الحزم وأسماء استيراد الحزم معرّفات.</p>
<p>رغم أن الشيفرة المكتوبة بلغات البرمجة عالية المستوى أسهل فهماً من لغات الآلة منخفضة المستوى، فإننا ما زلنا نحتاج إلى بعض التعليقات لشرح منطق بعض الشيفرة. ويحتوي البرنامج المثال في القسم التالي على تعليقات كثيرة.</p>
<h2 id="برنامج-go-تجريبي-بسيط">برنامج Go تجريبي بسيط</h2>
<p>لنطّلع على برنامج Go تجريبي قصير للتعرّف على جميع أنواع عناصر الشيفرة في Go. وكما في بعض اللغات الأخرى، تبدأ تعليقات السطر في Go بـ <code>//</code>، ويُحاط كل تعليق كتلة بزوج من <code>/*</code> و<code>*/</code>.</p>
<p>في ما يلي برنامج Go التجريبي. يُرجى قراءة التعليقات للاطلاع على الشروح. وتأتي شروح إضافية بعد البرنامج.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main <span class="hljs-comment">// تحديد حزمة الملف المصدر</span>

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;math/rand&quot;</span> <span class="hljs-comment">// استيراد حزمة قياسية</span>

<span class="hljs-keyword">const</span> MaxRnd = <span class="hljs-number">16</span> <span class="hljs-comment">// تعريف ثابت مسمّى</span>

<span class="hljs-comment">// تعريف دالة</span>
<span class="hljs-comment">/*
 StatRandomNumbers تولّد عدداً معيّناً من الأعداد
 الصحيحة العشوائية غير السالبة التي تقل عن
 MaxRnd، ثم تحصي وتُرجع عددي الأعداد الصغيرة
 والكبيرة بين الأعداد العشوائية المولَّدة.
 يحدّد n عدد الأعداد العشوائية المطلوب توليدها.
*/</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">StatRandomNumbers</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>) {
	<span class="hljs-comment">// تعريف متغيرين (كلاهما 0).</span>
	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span>
	<span class="hljs-comment">// مسار تحكم بحلقة for.</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; n; i++ {
		<span class="hljs-comment">// مسار تحكم if-else.</span>
		<span class="hljs-keyword">if</span> rand.Intn(MaxRnd) &lt; MaxRnd/<span class="hljs-number">2</span> {
			a = a + <span class="hljs-number">1</span>
		} <span class="hljs-keyword">else</span> {
			b++ <span class="hljs-comment">// مثل: b = b + 1</span>
		}
	}
	<span class="hljs-keyword">return</span> a, b <span class="hljs-comment">// تُرجع هذه الدالة نتيجتين</span>
}

<span class="hljs-comment">// الدالة &quot;main&quot; هي دالة الدخول للبرنامج.</span>
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">main</span><span class="hljs-params">()</span></span> {
	<span class="hljs-keyword">var</span> num = <span class="hljs-number">100</span>
	<span class="hljs-comment">// استدعاء الدالة StatRandomNumbers المعرّفة.</span>
	x, y := StatRandomNumbers(num)
	<span class="hljs-comment">// استدعاء دالتين مدمجتين (print و println).</span>
	<span class="hljs-built_in">print</span>(<span class="hljs-string">&quot;Result: &quot;</span>, x, <span class="hljs-string">&quot; + &quot;</span>, y, <span class="hljs-string">&quot; = &quot;</span>, num, <span class="hljs-string">&quot;? &quot;</span>)
	<span class="hljs-built_in">println</span>(x+y == num)
}
</code></pre>
<p>احفظ الشيفرة المصدرية أعلاه في ملف باسم <code>basic-code-element-demo.go</code> وشغّل هذا البرنامج. ستحصل على ناتج مشابه لما يلي:</p>
<pre><code>
$ go run basic-code-element-demo.go
Result: 46 + 54 = 100? true
</code></pre>
<p>في البرنامج أعلاه، تُعدّ <code>package</code> و<code>import</code> و<code>const</code> و<code>func</code> و<code>var</code> و<code>for</code> و<code>if</code> و<code>else</code> و<code>return</code> كلها كلمات مفتاحية. ومعظم الكلمات الأخرى في البرنامج معرّفات. يُرجى قراءة <a href="/article/fundamentals/keywords-and-identifiers">الكلمات المفتاحية والمعرّفات</a> لمزيد من المعلومات عن الكلمات المفتاحية والمعرّفات.</p>
<p>تشير كلمات <code>int</code> الأربع في السطرين 15 و17 إلى النوع <code>int</code> المدمج، وهو أحد أنواع كثيرة من الأعداد الصحيحة في Go. وتُعدّ <code>16</code> في السطر 5، و<code>0</code> في السطر 19، و<code>2</code> في السطر 21، و<code>1</code> في السطر 22، و<code>100</code> في السطر 32 بعض القيم الحرفية للأعداد الصحيحة. و<code>&quot;Result: &quot;</code> في السطر 36 قيمة حرفية نصية. يُرجى قراءة <a href="/article/fundamentals/basic-types-and-value-literals">الأنواع الأساسية وقيمها الحرفية</a> لمزيد من المعلومات عن الأنواع الأساسية المدمجة أعلاه وقيمها الحرفية. وستُقدَّم أنواع أخرى (الأنواع المركّبة) لاحقاً في مقالات أخرى.</p>
<p>السطر 22 إسناد. ويعرّف السطر 5 ثابتاً مسمّى هو <code>MaxRnd</code>. ويعرّف السطران 17 و32 ثلاثة متغيرات بصيغة تعريف المتغيرات القياسية. أما المتغير <code>i</code> في السطر 19 والمتغيران <code>x</code> و<code>y</code> في السطر 34 فمعرّفة بصيغة تعريف المتغيرات القصيرة. وقد حدّدنا النوع <code>int</code> للمتغيرين <code>a</code> و<code>b</code>. وسيستنتج مصرّف Go أن أنواع <code>i</code> و<code>num</code> و<code>x</code> و<code>y</code> كلها <code>int</code>، لأنها مهيّأة بقيم حرفية للأعداد الصحيحة. يُرجى قراءة <a href="/article/fundamentals/constants-and-variables">الثوابت والمتغيرات</a> لمزيد من المعلومات عن القيم غير المُنمَّطة، واستنتاج الأنواع، وإسناد القيم، وكيفية تعريف المتغيرات والثوابت المسمّاة.</p>
<p>تُستخدم في البرنامج معاملات كثيرة، مثل معامل المقارنة «أصغر من» <code>&lt;</code> في السطرين 19 و21، ومعامل «يساوي» <code>==</code> في السطر 37، ومعامل الجمع <code>+</code> في السطرين 22 و37. نعم، <code>+</code> في السطر 36 ليس معاملاً، بل محرف ضمن قيمة حرفية نصية. وتُسمّى القيم الداخلة في عملية معامل ما معامَلات به (operands). يُرجى قراءة <a href="/article/fundamentals/operators">المعاملات الشائعة</a> لمزيد من المعلومات. وستُقدَّم معاملات أخرى في مقالات أخرى لاحقاً.</p>
<p>في السطرين 36 و37 تُستدعى دالتان مدمجتان هما <code>print</code> و<code>println</code>. وتُعرَّف دالة مخصّصة هي <code>StatRandomNumbers</code> من السطر 15 إلى السطر 28، وتُستدعى في السطر 34. ويستدعي السطر 21 أيضاً دالة هي <code>Intn</code>، وهي دالة معرّفة في الحزمة القياسية <code>math/rand</code>. واستدعاء الدالة عملية دالية. وتُسمّى قيم الإدخال المستخدمة في استدعاء دالة معطيات (arguments). يُرجى قراءة <a href="/article/fundamentals/function-declarations-and-calls">تعريف الدوال واستدعاؤها</a> لمزيد من المعلومات.</p>
<p>(ملاحظة: لا يُنصح باستخدام الدالتين المدمجتين <code>print</code> و<code>println</code> في برمجة Go الرسمية. وينبغي بدلاً منهما استخدام الدالتين المقابلتين في الحزمة القياسية <code>fmt</code> في مشاريع Go الرسمية. وفي Go 101، تُستخدم الدالتان فقط في المقالات الأولى القليلة.)</p>
<p>يحدّد السطر 1 اسم حزمة الملف المصدر الحالي. ويجب تعريف دالة الدخول <code>main</code> في حزمة تُسمّى هي أيضاً <code>main</code>. ويستورد السطر 3 حزمة، هي حزمة الشيفرة القياسية <code>math/rand</code>. واسم استيرادها <code>rand</code>. وتُستدعى الدالة <code>Intn</code> المعرّفة في هذه الحزمة القياسية في السطر 21. يُرجى قراءة <a href="/article/fundamentals/packages-and-imports">حزم الشيفرة واستيراد الحزم</a> لمزيد من المعلومات عن كيفية تنظيم حزم الشيفرة واستيراد الحزم.</p>
<p>ستقدّم مقالة <a href="/article/fundamentals/expressions-and-statements">التعبيرات والجمل والجمل البسيطة</a> ماهية التعبيرات والجمل. وبوجه خاص، تُدرَج فيها جميع أنواع الجمل البسيطة، وهي جمل خاصة. ويجب أن تكون بعض أجزاء جميع أنواع مسارات التحكم جملًا بسيطة، ويجب أن تكون أجزاء أخرى تعبيرات.</p>
<p>في جسم الدالة <code>StatRandomNumbers</code> يُستخدم مسارا تحكم. أحدهما مسار تحكم بحلقة <code>for</code>، وهو يضمّ الآخر، وهو مسار تحكم شرطي <code>if-else</code>. يُرجى قراءة <a href="/article/fundamentals/control-flows">مسارات التحكم الأساسية</a> لمزيد من المعلومات عن جميع أنواع مسارات التحكم الأساسية. وستُقدَّم بعض مسارات التحكم الخاصة الأخرى في مقالات أخرى لاحقاً.</p>
<p>استُخدمت أسطر فارغة في البرنامج أعلاه لتحسين قابلية قراءة الشيفرة. ولأن هذا البرنامج غرضه تقديم عناصر الشيفرة، فإن فيه تعليقات كثيرة. وباستثناء تعليق التوثيق الخاص بالدالة <code>StatRandomNumbers</code>، فإن التعليقات الأخرى لأغراض العرض فقط. وينبغي أن نحاول جعل الشيفرة واضحة بذاتها وأن نستخدم التعليقات الضرورية فقط في المشاريع الرسمية.</p>
<h2 id="حول-فواصل-الأسطر">حول فواصل الأسطر</h2>
<p>كما في لغات أخرى كثيرة، تستخدم Go أيضاً زوجاً من الأقواس (<code>{</code> و<code>}</code>) لتشكيل كتلة شيفرة صريحة. غير أن أسلوب كتابة الشيفرة في برمجة Go لا يمكن أن يكون اعتباطياً. فمثلاً، لا يمكن وضع كثير من الأقواس المعقوفة الافتتاحية (<code>{</code>) في السطر التالي. وإذا عدّلنا تعريف الدالة <code>StatRandomNumbers</code> في البرنامج أعلاه كما يلي، فسيفشل البرنامج في التصريف.</p>
<pre><code class="language-go">
<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">StatRandomNumbers</span><span class="hljs-params">(n <span class="hljs-type">int</span>)</span></span> (<span class="hljs-type">int</span>, <span class="hljs-type">int</span>)
{ <span class="hljs-comment">// خطأ صياغي</span>
	<span class="hljs-keyword">var</span> a, b <span class="hljs-type">int</span>
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; n; i++
	{ <span class="hljs-comment">// خطأ صياغي</span>
		<span class="hljs-keyword">if</span> rand.Intn(MaxRnd) &lt; MaxRnd/<span class="hljs-number">2</span>
		{ <span class="hljs-comment">// خطأ صياغي</span>
			a = a + <span class="hljs-number">1</span>
		} <span class="hljs-keyword">else</span> {
			b++
		}
	}
	<span class="hljs-keyword">return</span> a, b
}
</code></pre>
<p>قد لا يحب بعض المبرمجين قيود فواصل الأسطر. لكن لهذه القيود فائدتين:</p>
<ol>
<li>تجعل تصريف الشيفرة أسرع.</li>
<li>تجعل أساليب كتابة الشيفرة لدى مختلف مبرمجي Go متشابهة، فيسهل عليهم قراءة وفهم الشيفرة التي يكتبها غيرهم.</li>
</ol>
<p>يمكننا معرفة المزيد عن قواعد فواصل الأسطر في <a href="/article/fundamentals/line-break-rules">مقالة لاحقة</a>. وفي الوقت الحاضر، ينبغي أن نتجنّب وضع قوس معقوف افتتاحي في سطر جديد. وبعبارة أخرى، بشكل عام، لا ينبغي أن يكون أول محرف غير فارغ في سطر الشيفرة هو محرف القوس المعقوف الافتتاحي. (لكن تذكّر، من فضلك، أن هذه ليست قاعدة شاملة.)</p>
`,c={slug:s,group:n,title:a,headings:e,html:o};export{c as default,n as group,e as headings,o as html,s as slug,a as title};
