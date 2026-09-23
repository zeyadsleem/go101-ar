const o="gotv",n="apps-and-libs",e="GoTV",t=[{depth:2,id:"التثبيت",text:"التثبيت"},{depth:2,id:"الاستخدام",text:"الاستخدام"},{depth:2,id:"تثبيت-إصدار-من-سلسلة-الأدوات",text:"تثبيت إصدار من سلسلة الأدوات"},{depth:2,id:"تعيين-إصدار-سلسلة-أدوات-للإقلاع-الذاتي",text:"تعيين إصدار سلسلة أدوات للإقلاع الذاتي"}],i=`<p>GoTV أداة تُستخدم لإدارة واستخدام تثبيتات متعددة متعايشة لإصدارات سلسلة أدوات Go الرسمية بتناغم ويُسر. والاسم اختصار لعبارة Go Toolchain Version.</p>
<p>صفحة المشروع: <a href="https://github.com/go101/gotv">https://github.com/go101/gotv</a></p>
<p>تابع <a href="https://x.com/zigo_101">@zigo_101</a> للحصول على آخر أخبار GoTV (وكل أنواع تفاصيل/حقائق/نصائح Go...).</p>
<h2 id="التثبيت">التثبيت</h2>
<p>نفّذ</p>
<pre><code>
go install go101.org/gotv@latest
</code></pre>
<p>لتثبيت GoTV.</p>
<p>تلزم نسخة سلسلة أدوات 1.17+ لإتمام التثبيت. ويمكن إلغاء تثبيت نسخة سلسلة الأدوات بعد تثبيت (pin) نسخة مناسبة من سلسلة الأدوات (انظر أدناه).</p>
<h2 id="الاستخدام">الاستخدام</h2>
<p>نفّذ <code>gotv</code> دون أي معطيات لعرض رسائل المساعدة.</p>
<p>معظم أوامر <code>gotv</code> بالصيغة التالية:</p>
<pre><code>
gotv ToolchainVersion [go-arguments...]
</code></pre>
<p>عند تنفيذ أول أمر من هذا القبيل، سيُستنسخ مستودع git الخاص بـ Go (ويستغرق إتمام ذلك عدة دقائق).</p>
<p>قد يكون <code>ToolchainVersion</code></p>
<ul>
<li>إصداراً رسمياً من Go، مثل <code>1.17.13</code> و<code>1.18</code> و<code>1.19rc1</code>، والتي تعني وسوم الإصدار <code>go1.17.13</code> و<code>go1.18</code> و<code>go1.19rc1</code> على التوالي في مستودع git الخاص بـ Go. ملاحظة: - <code>1.N.</code> تعني أحدث إصدار من <code>1.N</code> (منذ سلسلة أدوات Go 1.21، تعني <code>1.N</code> أيضاً أحدث إصدار من <code>1.N</code>).</li>
<li><code>1.</code> تعني أحدث إصدار رسمي من Go 1.</li>
<li><code>.</code> تعني أحدث إصدار رسمي من Go.</li>
<li><code>:1.N</code>، وتعني أحدث فرع محلي <code>release-branch.go1.N</code> في مستودع git الخاص بـ Go.</li>
<li><code>:tip</code>، وتعني أحدث فرع محلي <code>master</code> في مستودع git الخاص بـ Go.</li>
<li>إصدار تلحقه <code>!</code> يعني جلب الإصدارات البعيدة أولاً (بتنفيذ <code>gotv fetch-versions</code>).</li>
</ul>
<p>أمثلة:</p>
<pre><code>
$ gotv 1.17. version
[Run]: $HOME/.cache/gotv/tag_go1.17.13/bin/go version
go version go1.17.13 linux/amd64

$ gotv 1.18.3 version
[Run]: $HOME/.cache/gotv/tag_go1.18.3/bin/go version
go version go1.18.3 linux/amd64

$ cat search.go
package main

import &quot;fmt&quot;

func demoFilter(n int) bool {
	return n &amp; 1 == 0;
}

// ابحث عن القيم وأعدها دون إفساد الترتيب.
func search(start, end int)(r []int) {
	var count = 0
	for i, index := start, 0; i &lt;= end; i++ {
		if demoFilter(i) {
			count++
			defer func(value int) {
				r[index] = value
				index++
			}(i)
		}
	}

	r = make([]int, count) // خصّص مرة واحدة فقط
	return
}

func main() {
	fmt.Println(search(0, 9))
}

$ gotv 1.21 run search.go
[Run]: $HOME/.cache/gotv/tag_go1.21.7/bin/go run search.go
[8 6 4 2 0]
$ gotv 1.22 run search.go
[Run]: $HOME/.cache/gotv/tag_go1.22.1/bin/go run search.go
[0 0 0 0 0]
</code></pre>
<p>(شيفرة المثال مأخوذة من <a href="/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22">مقالة المدونة هذه</a>. وتُعرض استخدامات أخرى لـ GoTV <a href="/article/blog/2022-08-22-some-undocumented-changes-in-go-1.18-and-1.19">هنا</a>.)</p>
<p>جميع أوامر <code>gotv</code> الخاصة:</p>
<pre><code>
# زامن مستودع git المحلي لـ Go مع المستودع البعيد
gotv fetch-versions

# اسرد جميع الإصدارات الظاهرة محلياً
gotv list-versions

# ابنِ بعض إصدارات سلسلة الأدوات وخزّنها مؤقتاً
gotv cache-version ToolchainVersion [ToolchainVersion ...]

# أزل بعض إصدارات سلسلة الأدوات من الذاكرة المؤقتة لتوفير مساحة القرص
gotv uncache-version ToolchainVersion [ToolchainVersion ...]

# ثبّت (pin) إصداراً محدَّداً من سلسلة الأدوات عند مسار ثابت
gotv pin-version ToolchainVersion

# ألغِ تثبيت إصدار سلسلة الأدوات المثبَّت حالياً
gotv unpin-version

# عيّن إصدار سلسلة الأدوات الافتراضي (منذ v0.2.1)
gotv default-version ToolchainVersion

# افحص إصدار سلسلة الأدوات الافتراضي (منذ v0.2.1)
gotv default-version
</code></pre>
<h2 id="تثبيت-إصدار-من-سلسلة-الأدوات">تثبيت إصدار من سلسلة الأدوات</h2>
<p>يمكننا استخدام الأمر <code>gotv pin-version</code> لتثبيت (pin) إصدار محدَّد من سلسلة الأدوات عند مسار ثابت. وبعد إضافة المسار الثابت إلى متغير البيئة <code>PATH</code>، يمكننا استخدام أمر <code>go</code> الرسمي مباشرة. وبعد فعل ذلك، يمكن إلغاء تثبيت إصدارات سلسلة الأدوات المثبَّتة بطرق غير GoTV بأمان.</p>
<p>يُنصح الآن بتثبيت (pin) إصدار 1.17+ لأغراض <a href="https://github.com/golang/go/issues/44505">الإقلاع الذاتي (bootstrap)</a>. يوضّح المثال التالي كيفية تثبيت إصدار سلسلة أدوات Go 1.17.13:</p>
<pre><code>
$ gotv pin-version 1.17.
[Run]: cp -r $HOME/.cache/gotv/tag_go1.17.13 $HOME/.cache/gotv/pinned-toolchain

Please put the following shown pinned toolchain path in
your PATH environment variable to use go commands directly:

	/home/username/.cache/gotv/pinned-toolchain/bin
</code></pre>
<p>بعد إضافة المسار المطلوب إلى متغير البيئة PATH، افتح نافذة طرفية جديدة:</p>
<pre><code>
$ go version
go version go1.17.13 linux/amd64
</code></pre>
<p>سيقوم الأمر <code>gotv pin-version .!</code> بترقية سلسلة الأدوات المثبَّتة إلى أحدث إصدار رسمي (قد يكون إصدار beta أو rc).</p>
<h2 id="تعيين-إصدار-سلسلة-أدوات-للإقلاع-الذاتي">تعيين إصدار سلسلة أدوات للإقلاع الذاتي</h2>
<p>لبناء إصدار من سلسلة الأدوات، يلزم استخدام إصدار آخر مبني مسبقاً من سلسلة الأدوات في عملية البناء. ويُسمى إصدار سلسلة الأدوات الآخر إصدار الإقلاع الذاتي (bootstrap).</p>
<p>بعض الحقائق:</p>
<ul>
<li>إصدارات سلسلة الأدوات &lt;= 1.12.17 لا يمكن بناؤها بإصدارات سلسلة أدوات &gt;= 1.16؛</li>
<li>إصدارات سلسلة الأدوات &lt;= 1.5.4 لا يمكن بناؤها بإصدارات سلسلة أدوات &gt;= 1.6؛</li>
<li><a href="https://github.com/golang/go/issues/44505">يلزم إصدار سلسلة أدوات 1.17.13+ لبناء إصدارات سلسلة أدوات 1.20+</a>؛</li>
<li><a href="https://github.com/golang/go/issues/54265">يلزم إصدار سلسلة أدوات 1.20.14+ لبناء إصدارات سلسلة أدوات 1.22+</a>.</li>
<li><a href="https://github.com/golang/go/issues/64751">يلزم إصدار سلسلة أدوات 1.22.6+ لبناء إصدارات سلسلة أدوات 1.24+</a>.</li>
<li><a href="https://github.com/golang/go/issues/69315">يلزم إصدار سلسلة أدوات 1.24.0+ لبناء إصدارات سلسلة أدوات 1.26+</a>.</li>
</ul>
<p>حالياً، يستخدم GoTV افتراضياً سلسلة الأدوات المحدَّدة في متغير البيئة <code>PATH</code> كإصدار إقلاع ذاتي. وإذا كان متغير البيئة <code>GOROOT_BOOTSTRAP</code> معيَّناً، فستُستخدم قيمته.</p>
<p>في المستقبل، قد يزيل GoTV الحاجة إلى إصدار آخر مبني مسبقاً من سلسلة الأدوات.</p>
`,c={slug:o,group:n,title:e,headings:t,html:i};export{c as default,n as group,t as headings,i as html,o as slug,e as title};
