const n="value-copy-cost",s="fundamentals",t="تكاليف نسخ القيم في Go",a=[{depth:2,id:"أحجام-القيم",text:"أحجام القيم"},{depth:2,id:"تكاليف-نسخ-القيم",text:"تكاليف نسخ القيم"}],p=`<p>يحدث نسخ القيم بشكل متكرر في برمجة Go. فإسنادات القيم وتمرير المعطيات وعمليات إرسال القيم عبر القنوات كلها تتضمن نسخاً للقيم. وستتناول هذه المقالة تكاليف نسخ قيم جميع أصناف الأنواع.</p>
<h2 id="أحجام-القيم">أحجام القيم</h2>
<p>يعني حجم القيمة عدد البايتات التي سيشغلها <a href="/article/fundamentals/value-part">الجزء المباشر</a> من القيمة في الذاكرة. ولا تساهم الأجزاء الكامنة غير المباشرة للقيمة في حجم القيمة.</p>
<p>في Go، إذا كان نوعا قيمتين ينتميان إلى <a href="/article/fundamentals/type-system-overview#type-kinds">الصنف</a> نفسه، ولم يكن صنف النوع هو صنف النص ولا صنف الواجهة ولا صنف المصفوفة ولا صنف البنية، فإن حجمي القيمتين متساويان دائماً.</p>
<p>في الواقع، وبالنسبة للمصرِّف/وقت التشغيل القياسي لـ Go، فإن حجمي أي قيمتين نصيتين متساويان دائماً أيضاً. وتنطبق العلاقة نفسها على حجمي أي قيمتين من نوع الواجهة.</p>
<p>حتى الآن (Go Toolchain 1.25.n)، بالنسبة للمصرِّف القياسي لـ Go (وgccgo)، فإن قيم نوع محدَّد لها دائماً حجم القيمة نفسه. لذا غالباً ما نسمّي حجم القيمة حجم نوع القيمة.</p>
<p>يعتمد حجم نوع المصفوفة على حجم نوع العنصر وطول نوع المصفوفة. وحجم نوع المصفوفة هو حاصل ضرب حجم نوع عنصر المصفوفة في طول المصفوفة.</p>
<p>يعتمد حجم نوع البنية على جميع أحجام حقوله وترتيبها. ولأنه قد تُدرَج بعض <a href="/article/fundamentals/memory-layout#size-and-padding">بايتات الحشو</a> بين حقلين متجاورين من حقول البنية لضمان متطلبات محاذاة معيّنة لعناوين ذاكرة هذه الحقول، وجب ألا يكون حجم نوع البنية أصغر من مجموع أحجام الأنواع المقابلة لحقوله (وغالباً ما يكون أكبر منه).</p>
<p>يسرد الجدول التالي أحجام قيم جميع أصناف الأنواع (بالنسبة للمصرِّف القياسي لـ Go الإصدار 1.25.n). وفي الجدول، تعني الكلمة الواحدة كلمة أصلية واحدة، وهي 4 بايتات على معماريات 32 بت و8 بايتات على معماريات 64 بت.</p>
<table>
<thead>
<tr>
<th>أصناف الأنواع</th>
<th>حجم القيمة</th>
<th><a href="https://golang.org/ref/spec#Size_and_alignment_guarantees">ما تتطلبه</a> <a href="https://golang.org/ref/spec#Numeric_types">مواصفة Go</a></th>
</tr>
</thead>
<tbody>
<tr>
<td>bool</td>
<td>بايت واحد</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>int8, uint8 (byte)</td>
<td>بايت واحد</td>
<td>بايت واحد</td>
</tr>
<tr>
<td>int16, uint16</td>
<td>بايتان</td>
<td>بايتان</td>
</tr>
<tr>
<td>int32 (rune), uint32, float32</td>
<td>4 بايتات</td>
<td>4 بايتات</td>
</tr>
<tr>
<td>int64, uint64, float64, complex64</td>
<td>8 بايتات</td>
<td>8 بايتات</td>
</tr>
<tr>
<td>complex128</td>
<td>16 بايتاً</td>
<td>16 بايتاً</td>
</tr>
<tr>
<td>int, uint</td>
<td>كلمة واحدة</td>
<td>يعتمد على المعمارية، 4 بايتات على معماريات 32 بت و8 بايتات على معماريات 64 بت</td>
</tr>
<tr>
<td>uintptr</td>
<td>كلمة واحدة</td>
<td>كبيرة بما يكفي لتخزين البتات غير المفسَّرة لقيمة مؤشر</td>
</tr>
<tr>
<td>string</td>
<td>كلمتان</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>pointer (safe or unsafe)</td>
<td>كلمة واحدة</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>slice</td>
<td>3 كلمات</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>map</td>
<td>كلمة واحدة</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>channel</td>
<td>كلمة واحدة</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>function</td>
<td>كلمة واحدة</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>interface</td>
<td>كلمتان</td>
<td>غير محدَّد</td>
</tr>
<tr>
<td>struct</td>
<td>(مجموع أحجام جميع الحقول) + (عدد <a href="/article/fundamentals/memory-layout#size-and-padding">بايتات الحشو</a>)</td>
<td>حجم نوع البنية صفر إذا لم يحتوِ على أي حقول حجمها أكبر من صفر</td>
</tr>
<tr>
<td>array</td>
<td>(حجم قيمة العنصر) * (طول المصفوفة)</td>
<td>حجم نوع المصفوفة صفر إذا كان نوع عنصره صفر الحجم</td>
</tr>
</tbody>
</table>
<h2 id="تكاليف-نسخ-القيم">تكاليف نسخ القيم</h2>
<p>بشكل عام، تتناسب تكلفة نسخ قيمة طردياً مع حجم القيمة. لكن أحجام القيم ليست العامل الوحيد المحدِّد لتكاليف نسخ القيم. فقد تُجري نماذج معالجات (CPU) مختلفة وإصدارات مصرِّفات مختلفة تحسينات خاصة على نسخ القيم ذات أحجام معيّنة.</p>
<p>عملياً، يمكننا اعتبار قيم البنى التي لها أقل من 5 حقول وأحجام لا تتجاوز أربع كلمات أصلية قيماً صغيرة الحجم. وتكاليف نسخ القيم صغيرة الحجم ضئيلة.</p>
<p>وبالنسبة للمصرِّف القياسي لـ Go، فباستثناء قيم أنواع البنى والمصفوفات كبيرة الحجم، فإن الأنواع الأخرى في Go كلها أنواع صغيرة الحجم.</p>
<p>لتجنّب تكاليف نسخ القيم الكبيرة في تمرير المعطيات وعمليات إرسال القيم إلى القنوات واستقبالها، ينبغي أن نحاول تجنّب استخدام أنواع البنى والمصفوفات كبيرة الحجم كأنواع وسائط للدوال والطرائق (بما في ذلك أنواع مستقبِلات الطرائق) وكأنواع عناصر للقنوات. ويمكننا في مثل هذه الحالات استخدام أنواع المؤشرات التي تكون أنواعها الأساسية أنواعاً كبيرة الحجم بدلاً منها.</p>
<p>ومن ناحية أخرى، ينبغي أن نأخذ في الحسبان أيضاً أن كثرة المؤشرات ستزيد الضغط على جامعات النفايات في وقت التشغيل. لذا فإن ما إذا كان ينبغي استخدام أنواع البنى والمصفوفات كبيرة الحجم أم أنواع المؤشرات المقابلة لها يتوقف على ظروف محدَّدة.</p>
<p>عموماً، نادراً ما نستخدم عملياً أنواع المؤشرات التي تكون أنواعها الأساسية أنواع شرائح أو أنواع خرائط أو أنواع قنوات أو أنواع دوال أو أنواع نصوص أو أنواع واجهات. فتكاليف نسخ قيم هذه الأنواع الأساسية المفترضة ضئيلة جداً.</p>
<p>ينبغي أيضاً أن نحاول تجنّب استخدام الصيغ ذات متغيري التكرار لتكرار عناصر المصفوفات والشرائح إذا كانت أنواع العناصر كبيرة الحجم، لأن قيمة كل عنصر ستُنسخ إلى متغير التكرار الثاني أثناء عملية التكرار.</p>
<p>في ما يلي مثال يقيس أداء طرق مختلفة لتكرار عناصر شريحة.</p>
<pre><code class="language-go">
<span class="hljs-keyword">package</span> main

<span class="hljs-keyword">import</span> <span class="hljs-string">&quot;testing&quot;</span>

<span class="hljs-keyword">type</span> S [<span class="hljs-number">12</span>]<span class="hljs-type">int64</span>
<span class="hljs-keyword">var</span> sX = <span class="hljs-built_in">make</span>([]S, <span class="hljs-number">1000</span>)
<span class="hljs-keyword">var</span> sY = <span class="hljs-built_in">make</span>([]S, <span class="hljs-number">1000</span>)
<span class="hljs-keyword">var</span> sZ = <span class="hljs-built_in">make</span>([]S, <span class="hljs-number">1000</span>)
<span class="hljs-keyword">var</span> sumX, sumY, sumZ <span class="hljs-type">int64</span>

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_Loop</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		sumX = <span class="hljs-number">0</span>
		<span class="hljs-keyword">for</span> j := <span class="hljs-number">0</span>; j &lt; <span class="hljs-built_in">len</span>(sX); j++ {
			sumX += sX[j][<span class="hljs-number">0</span>]
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_Range_OneIterVar</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		sumY = <span class="hljs-number">0</span>
		<span class="hljs-keyword">for</span> j := <span class="hljs-keyword">range</span> sY {
			sumY += sY[j][<span class="hljs-number">0</span>]
		}
	}
}

<span class="hljs-function"><span class="hljs-keyword">func</span> <span class="hljs-title">Benchmark_Range_TwoIterVar</span><span class="hljs-params">(b *testing.B)</span></span> {
	<span class="hljs-keyword">for</span> i := <span class="hljs-number">0</span>; i &lt; b.N; i++ {
		sumZ = <span class="hljs-number">0</span>
		<span class="hljs-keyword">for</span> _, v := <span class="hljs-keyword">range</span> sZ {
			sumZ += v[<span class="hljs-number">0</span>]
		}
	}
}
</code></pre>
<p>عند تشغيل قياسات الأداء في دليل ملف الاختبار، سنحصل على نتيجة مشابهة لما يلي:</p>
<pre><code>
Benchmark_Loop-4             424342 2708 ns/op
Benchmark_Range_OneIterVar-4 407905 2808 ns/op
Benchmark_Range_TwoIterVar-4 214860 3915 ns/op
</code></pre>
<p>يمكننا أن نجد أن كفاءة الصيغة ذات متغيري التكرار أقل بكثير من الصيغتين الأخريين. لكن لاحظ أن بعض المصرِّفات قد تُجري تحسينات خاصة لإزالة فروق الأداء بين هذه الصيغ. وتستند نتيجة قياس الأداء أعلاه إلى المصرِّف القياسي لـ Go الإصدار 1.25.n.</p>
`,d={slug:n,group:s,title:t,headings:a,html:p};export{d as default,s as group,a as headings,p as html,n as slug,t as title};
