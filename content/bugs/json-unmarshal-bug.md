---
title: "دالة json.Unmarshal لا تطابق مفاتيح الكائنات بدقة عندما ينبغي لها ذلك"
slug: json-unmarshal-bug
group: bugs
lang: ar
---
يرجى قراءة [التفاصيل](/article/details-and-tips/json-unmarshal-is-case-insensitive) المجمّعة في [Go Details & Tips 101](/category/details-and-tips).

إلى جانب هذا الخطأ، توجد عدة مزالق في التنفيذ الحالي (v1) لحزمة `encoding/json`. وقد يُزال هذا الخطأ وتلك المزالق في [التنفيذ v2](https://github.com/golang/go/discussions/63397).
