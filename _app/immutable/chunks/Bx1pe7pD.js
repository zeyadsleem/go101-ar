const e="100-updates",i="optimizations",n="سجل تحديثات Go Optimizations 101",t=[{depth:2,id:"v124a-2024dec16",text:"v1.24.a (2024/Dec/16)"},{depth:2,id:"v123a-2024oct16",text:"v1.23.a (2024/Oct/16)"},{depth:2,id:"v122a-2024mar18",text:"v1.22.a (2024/Mar/18)"},{depth:2,id:"v121a-2023oct11",text:"v1.21.a (2023/OCT/11)"},{depth:2,id:"v120a-2023feb01",text:"v1.20.a (2023/Feb/01)"},{depth:2,id:"v119-2022aug28",text:"v1.19 (2022/Aug/28)"},{depth:2,id:"v117-2021dec22",text:"v1.17 (2021/Dec/22)"}],o=`<h2 id="v124a-2024dec16">v1.24.a (2024/Dec/16)</h2>
<ul>
<li>عُدّل فصل «إزالة فحص الحدود (Bound Check Elimination)» وفق سلسلة أدوات Go الإصدار go1.24rc1.</li>
<li>في فصل «المكدس وتحليل الهروب (Stack and Escape Analysis)»، عُدّلت بعض العتبات وفق سلسلة أدوات Go الإصدار go1.24rc1.</li>
</ul>
<h2 id="v123a-2024oct16">v1.23.a (2024/Oct/16)</h2>
<ul>
<li>عُدّل فصل «إزالة فحص الحدود» وفق <a href="https://github.com/golang/go/issues/40704">https://github.com/golang/go/issues/40704</a></li>
</ul>
<h2 id="v122a-2024mar18">v1.22.a (2024/Mar/18)</h2>
<ul>
<li>غيّرت Go 1.22 دلالات كتل شيفرة حلقات for. وقد عُدّلت المقالات ذات الصلة وفقاً لذلك.</li>
</ul>
<h2 id="v121a-2023oct11">v1.21.a (2023/OCT/11)</h2>
<ul>
<li>في فصل «المكدس وتحليل الهروب»، أُشير إلى أن استدعاءات الدالة <code>reflect.ValueOf</code> لن تخصّص دائماً القيم المشار إليها بمعطياتها ولن تُهربها.</li>
<li>في قسم «حذف مدخلات الخريطة» (Clear map entries) من فصل «الخرائط» (Maps)، أُشير إلى أن Go 1.21 أضافت دالة مدمجة جديدة <code>clear</code>.</li>
</ul>
<h2 id="v120a-2023feb01">v1.20.a (2023/Feb/01)</h2>
<ul>
<li>في قسم «التصريف الضمني للدوال» (Function inlining) من فصل «الدوال» (Functions)، أُشير إلى أن احتواء الدالة على تعريفات أنواع لن يمنع تصريفها ضمنياً منذ سلسلة أدوات Go 1.20. وقد عُدّلت أمثلة كثيرة تستخدم تعريف النوع المحلي <code>type _ int</code> وفقاً لذلك، بما فيها المثال الوارد في القسم الأخير «نمو المكدس بعدد أقل من المرات» (Grow stack in less times) من فصل «المكدس وتحليل الهروب».</li>
<li>في فصل «المصفوفات والشرائح» (Arrays and Slices)، أُشير إلى أن <code>copy(s, s)</code> عملية لا أثر لها (no-op)، لكن <code>append(s[:0], s...)</code> ليست كذلك.</li>
<li>في فصل «إزالة فحص الحدود»، أُشير إلى أن <code>-gcflags=&quot;-d=ssa/check_bce&quot;</code> لا يعمل مع بعض الدوال العامة (generic functions).</li>
</ul>
<h2 id="v119-2022aug28">v1.19 (2022/Aug/28)</h2>
<ul>
<li>حُدّث فصل «جمع النفايات» (Garbage Collection) تحديثاً كبيراً. توجد محتويات التحديث أساساً في الأقسام الأربعة الأخيرة (بدءاً من قسم «استخدام استراتيجية النسبة المئوية الجديدة لذاكرة الكومة للتحكم في تكرار GC التلقائي» (Use new heap memory percentage strategy to control automatic GC frequency)). كما عُدّلت بعض الأوصاف في القسم الأول «منظّم GC» (GC pacer) قليلاً.</li>
<li>في فصل «المكدس وتحليل الهروب»، عُدّلت الأوصاف المتعلقة بأحجام المكدس الأولية في قسم «نمو المكدس وتقلّصه» (Stacks growth and shrinkage).</li>
<li>في فصل «إزالة فحص الحدود»، أُضيف قسم جديد «المثال 4» (Example 4). كان المثال موجوداً في قسم «أحياناً، يحتاج المصرِّف إلى بعض التلميحات لإزالة بعض فحوص الحدود» (Sometimes, the compiler needs some hints to remove some bound checks).</li>
<li>في فصل «الدوال»، يذكر قسم «ما الدوال القابلة للتصريف الضمني؟» (Which functions are inline-able?) أن الدوال التي تحتوي كتل شيفرة <code>select</code> قد تُصرَّف ضمنياً منذ سلسلة أدوات Go 1.19.</li>
</ul>
<h2 id="v117-2021dec22">v1.17 (2021/Dec/22)</h2>
<ul>
<li>نُشر</li>
</ul>
`,a={slug:e,group:i,title:n,headings:t,html:o};export{a as default,i as group,t as headings,o as html,e as slug,n as title};
