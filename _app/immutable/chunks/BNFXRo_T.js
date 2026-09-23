const o="more",g="fundamentals",e="مواضيع أخرى متعلقة بـ Go",t=[{depth:2,id:"التنميط-profiling-وقياسات-الأداء-benchmarks-واختبارات-الوحدةالضبابية-fuzzing",text:"التنميط (Profiling) وقياسات الأداء (Benchmarks) واختبارات الوحدة/الضبابية (Fuzzing)"},{depth:2,id:"gccgo",text:"gccgo"},{depth:2,id:"حزم-go-القياسية",text:"حزم go/* القياسية"},{depth:2,id:"استدعاءات-النظام",text:"استدعاءات النظام"},{depth:2,id:"لغة-تجميع-go",text:"لغة تجميع Go"},{depth:2,id:"cgo",text:"cgo"},{depth:2,id:"التصريف-عبر-المنصات",text:"التصريف عبر المنصّات"},{depth:2,id:"توجيهات-المصرف",text:"توجيهات المصرِّف"},{depth:2,id:"قيود-البناء-الوسوم",text:"قيود البناء (الوسوم)"},{depth:2,id:"أنماط-بناء-إضافية",text:"أنماط بناء إضافية"}],c=`<p>تركّز مقالات Go 101 بشكل أساسي على الصياغة (syntax) والدلالات (semantics) في Go. وهناك بعض المواضيع الأخرى المتعلقة بـ Go التي لا تغطيها Go 101. سيقدّم باقي هذا المقال تعريفات بسيطة بهذه المواضيع ويوفّر بعض روابط الويب للقرّاء للتعمّق فيها أكثر.</p>
<h2 id="التنميط-profiling-وقياسات-الأداء-benchmarks-واختبارات-الوحدةالضبابية-fuzzing">التنميط (Profiling) وقياسات الأداء (Benchmarks) واختبارات الوحدة/الضبابية (Fuzzing)</h2>
<p>يمكننا استخدام الأمر <code>go test</code> في سلسلة أدوات Go لتشغيل الاختبارات وقياسات الأداء. يجب أن تنتهي أسماء ملفات شيفرة الاختبار بـ <code>_test.go</code>. تدعم سلسلة أدوات Go أيضًا تنميط برامج Go. يُرجى قراءة المقالات التالية لمزيد من التفاصيل.</p>
<ul>
<li><a href="https://go.dev/wiki/Performance">تنميط برامج Go</a>.</li>
<li><a href="https://golang.org/pkg/testing/">حزمة testing القياسية</a>.</li>
<li><a href="https://blog.golang.org/examples">كتابة أمثلة قابلة للاختبار</a>.</li>
<li><a href="https://blog.golang.org/subtests">استخدام الاختبارات الفرعية وقياسات الأداء الفرعية</a>.</li>
<li><a href="https://golang.org/cmd/go/#hdr-Test_packages">خيارات الأمر <code>go test</code></a>.</li>
<li><a href="https://go.dev/doc/fuzz/">الاختبار الضبابي في Go</a>.</li>
</ul>
<h2 id="gccgo">gccgo</h2>
<p><a href="https://github.com/golang/gofrontend">gccgo</a> هو مصرِّف Go آخر يتولّاه الفريق الأساسي لـ Go. يُستخدم بشكل أساسي للتحقّق من صحة مصرِّف Go القياسي (gc). يمكننا استخدام خيار البناء <code>-compiler=gccgo</code> في عدة أوامر من سلسلة أدوات Go لاستخدام مصرِّف gccgo بدلًا من المصرِّف gc. على سبيل المثال، <code>go run -compiler=gccgo main.go</code>. يتطلّب هذا الخيار أن يكون برنامج gccgo مثبَّتًا. وبمجرد تثبيت برنامج gccgo، يمكننا أيضًا <a href="https://golang.org/doc/install/gccgo#Using_gccgo">استخدام الأمر <code>gccgo</code> مباشرةً لتصريف شيفرة Go</a>.</p>
<h2 id="حزم-go-القياسية">حزم <code>go/*</code> القياسية</h2>
<p>توفّر حزم <code>go/*</code> القياسية وظائف تحليل ملفات Go المصدرية، وهي مفيدة جدًا لكتابة أدوات Go مخصّصة. يُرجى قراءة <a href="https://github.com/golang/example/tree/master/gotypes"><code>go/types</code>: مدقّق أنواع Go</a> و<a href="https://golang.org/pkg/go/">توثيق الحزمة</a> لمعرفة كيفية استخدام هذه الحزم.</p>
<h2 id="استدعاءات-النظام">استدعاءات النظام</h2>
<p>يمكننا إجراء استدعاءات النظام عبر استدعاء الدوال المصدَّرة من الحزمة القياسية <code>syscall</code>. يُرجى الانتباه إلى أنه، بخلاف الحزم القياسية الأخرى، تعتمد الدوال في الحزمة القياسية <code>syscall</code> على نظام التشغيل.</p>
<h2 id="لغة-تجميع-go">لغة تجميع Go</h2>
<p>يمكن تنفيذ دوال Go بلغة تجميع Go. لغة تجميع Go هي لغة تجميع متعددة المعماريات (وإن لم تكن بنسبة 100%). غالبًا ما تُستخدم لغة تجميع Go لتنفيذ بعض الدوال الحاسمة لأداء تنفيذ برامج Go.</p>
<p>لمزيد من التفاصيل، يُرجى متابعة الروابط التالية.</p>
<ul>
<li><a href="https://golang.org/doc/asm">دليل سريع لمُجمِّع Go</a></li>
<li><a href="https://talks.golang.org/2016/asm.slide">تصميم مُجمِّع Go</a></li>
</ul>
<h2 id="cgo">cgo</h2>
<p>يمكننا استدعاء شيفرة C من شيفرة Go، والعكس صحيح، عبر آلية cgo. يُرجى متابعة الروابط التالية للتفاصيل.</p>
<ul>
<li><a href="https://golang.org/cmd/cgo/">توثيق cgo الرسمي</a></li>
<li><a href="https://blog.golang.org/c-go-cgo">C? Go? Cgo!</a></li>
<li><a href="https://go.dev/wiki/cgo">cgo على ويكي Go</a></li>
</ul>
<p>من الممكن استخدام مكتبات C++ عبر cgo بتغليف مكتبات C++ كدوال C.</p>
<p>يُرجى ملاحظة أن استخدام cgo في الشيفرة قد يجعل الحفاظ على التوافقية عبر المنصّات لبرامج Go أمرًا صعبًا، وأن الاستدعاءات بين شيفرة Go وشيفرة C أقل كفاءة إلى حد ما من الاستدعاءات بين Go-Go وبين C-C.</p>
<h2 id="التصريف-عبر-المنصات">التصريف عبر المنصّات</h2>
<p>يدعم مصرِّف Go القياسي التصريف عبر المنصّات. فبضبط متغيّري البيئة <code>GOOS</code> و<code>GOARCH</code> قبل تشغيل الأمر <code>go build</code>، يمكننا بناء ملف تنفيذي لـ Windows على جهاز Linux، والعكس صحيح. يُرجى قراءة المقالات التالية للتفاصيل.</p>
<ul>
<li><a href="https://go.dev/wiki/WindowsCrossCompiling">بناء برامج Go الخاصة بـ Windows على Linux</a>.</li>
<li><a href="https://golang.org/doc/install/source#environment">أنظمة التشغيل الهدف ومعماريات التصريف المدعومة حاليًا</a>.</li>
</ul>
<p>على وجه الخصوص، بدأت سلسلة أدوات Go منذ Go 1.11 في دعم WebAssembly كنوع جديد من GOARCH. يُرجى قراءة <a href="https://go.dev/wiki/WebAssembly">مقال الويكي هذا</a> للتفاصيل.</p>
<h2 id="توجيهات-المصرف">توجيهات المصرِّف</h2>
<p>يدعم مصرِّف Go القياسي عدة <a href="https://golang.org/cmd/compile/#hdr-Compiler_Directives">توجيهات للمصرِّف</a>. يظهر التوجيه كسطر تعليق مثل <code>//go:DirectiveName args</code>. على سبيل المثال، يمكننا استخدام توجيه <a href="https://blog.golang.org/generate">go:generate</a> لتوليد الشيفرة، واستخدام توجيه <a href="https://golang.org/pkg/embed/">go:embed</a> (المُقدَّم في Go 1.16) لتضمين بعض ملفات البيانات في الشيفرة.</p>
<h2 id="قيود-البناء-الوسوم">قيود البناء (الوسوم)</h2>
<p>يمكننا استخدام <a href="https://golang.org/pkg/go/build/">قيود البناء</a> لجعل المصرِّفات تبني ملفات مصدرية بشكل انتقائي (أي تتجاهل بعض الملفات المصدرية). يُسمّى قيد البناء أيضًا وسم بناء. يمكن أن يظهر قيد البناء كسطر تعليق مثل <code>// +build constraints</code> أو أن يظهر كلاحقة في الاسم الأساسي لملف مصدري. يُرجى ملاحظة: التوجيه الجديد <a href="https://go.googlesource.com/proposal/+/master/design/draft-gobuild.md"><code>//go:build</code></a> <a href="https://github.com/golang/go/issues/41184">المُقدَّم في Go 1.17</a> سيتخلّص في النهاية من أسطر القيود القديمة <code>// +build</code>.</p>
<h2 id="أنماط-بناء-إضافية">أنماط بناء إضافية</h2>
<p>يدعم الأمر <code>go build</code> في سلسلة أدوات Go عدة أنماط بناء. يُرجى تشغيل <code>go help buildmode</code> لعرض أنماط البناء المتاحة أو قراءة الشروح الخاصة بـ <a href="https://golang.org/cmd/go/#hdr-Build_modes">خيار -buildmode</a> بدلًا من ذلك. باستثناء نمط البناء الافتراضي، قد يكون نمط بناء الإضافة (plugin) هو الأكثر استخدامًا. يمكننا استخدام الدوال في <a href="https://golang.org/pkg/plugin/">الحزمة القياسية <code>plugin</code></a> لتحميل ملفات إضافات Go الناتجة عن استخدام نمط بناء الإضافة واستخدامها.</p>
`,n={slug:o,group:g,title:e,headings:t,html:c};export{n as default,g as group,t as headings,c as html,o as slug,e as title};
