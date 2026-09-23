const o="go-version-in-mod-file-not-work",n="bugs",e="سطر التوجيه go 1.mn في ملف go.mod لا يعمل مع بعض إصدارات سلسلة أدوات Go لبعض ملفات مصدر Go التي تحتوي توجيهات التعليق //line ...",c=[],d=`<p>غيّر Go 1.22 دلالات حلقات <code>for-range</code> وحلقات <code>for;;</code> التقليدية. ولأن التغييرات الدلالية تُبدّل سلوك الشيفرة الموجودة المكتوبة وفق الدلالات السابقة، فإنها تكسر التوافق العكسي.</p>
<p>وفي حين أن سلوك حلقات <code>for-range</code> القديمة لا يكاد يتأثر، فإن بعض حلقات <code>for;;</code> التقليدية القديمة <a href="/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22">تُظهر سلوكيات غير متوقعة بسبب هذا الكسر</a>.</p>
<p>لمنع الشيفرة القديمة من سوء العمل، تشترط Go 1.22 وما بعدها أن يكون كل ملف مصدر Go محدَّدًا بإصدار Go. وهناك طريقتان شائعتان للقيام بذلك.</p>
<p>الطريقة الأولى هي إضافة تعليق <code>//go:build go1.mn</code> في بداية ملف مصدر Go تمامًا. غير أن <a href="/article/bugs/go-build-directive-not-work">إصدارات معيّنة من سلسلة أدوات Go معروف عنها وجود أخطاء عند التعامل مع هذا التوجيه</a>.</p>
<p>والطريقة الأخرى هي إضافة توجيه <code>go 1.mn</code> في ملف <code>go.mod</code> الخاص بالوحدة الحاوية لملف مصدر Go. وللأسف، تحتوي بعض إصدارات سلسلة أدوات Go أيضًا على أخطاء في طريقة معالجتها لهذا.</p>
<p>على سبيل المثال، اعتبر وحدة يحدد ملف <code>go.mod</code> فيها الإصدار 1.21. إذا صُرّفت تلك الوحدة باستخدام سلسلة أدوات Go 1.22.x أو 1.23.y، فسيطبع البرنامج <code>210</code> (السلوك الجديد) بدلًا من المتوقع <code>333</code> (السلوك القديم). وهذا يبيّن أن سلسلة الأدوات تفشل في احترام الإصدار المحدد في ملف go.mod.</p>
<p>go.mod</p>
<pre><code>
module main

go 1.21
</code></pre>
<p>main.go</p>
<pre><code class="language-zig">
//line main.go:1
package main

func main() {
	for i := 0; i &lt; 3; i++ {
	    defer func() {
	        print(i)
	    }()
	}
}
</code></pre>
<p>تم تحديد الخطأ، المتتبَّع في <a href="https://github.com/golang/go/issues/77248">https://github.com/golang/go/issues/77248</a>، مع اقتراب إصدار Go 1.26. وبالتالي، فإن إصدارات سلسلة أدوات Go التالية متأثرة بهذا الخطأ بشكل دائم:</p>
<ul>
<li>جميع إصدارات 1.22 و1.23.</li>
<li>جميع إصدارات 1.24 السابقة لـ 1.24.13.</li>
<li>جميع إصدارات 1.25 السابقة لـ 1.25.7.</li>
</ul>
`,i={slug:o,group:n,title:e,headings:c,html:d};export{i as default,n as group,c as headings,d as html,o as slug,e as title};
