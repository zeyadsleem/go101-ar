---
title: "Go (Fundamentals) 101 Update History"
slug: 100-updates
group: fundamentals
lang: en
---
## v1.23.a (2024/Oct/16)

- add a [Range Over Functions](/article/fundamentals/function) section.

## v1.22.a (2024/Mar/18)

- Go 1.22 introduced `for range Integer` loops and changed the semantics of for-loop code blocks. Related articles are modified accordingly:
- [Basic Control Flows](/article/fundamentals/control-flows)
- [Goroutines, Deferred Function Calls and Panic/Recover](/article/fundamentals/control-flows-more)
- [Arrays, Slices and Maps in Go](/article/fundamentals/container)

## v1.21.a (2023/Oct/11)

- Go 1.21 [added a `clear` builtin function](/article/fundamentals/container).
- Since Go 1.21, [the call `panic(nil)` will produce a new non-nil runtime panic](/article/fundamentals/panic-and-recover-use-cases).

## v1.20.a (2023/Feb/01)

- Go 1.20 [started to support slice to array conversions](/article/fundamentals/container).
- Go 1.20 [added three new functions in the "unsafe" package](/article/fundamentals/unsafe): `SliceData`, `String`, and `StringData`.
- Since Go 1.20, the global random generator in the `math/rand` package will be auto seeded.
- mention that `-gcflags="-d=ssa/check_bce"` doesn't work for some generic functions in the [Bounds Check Elimination](/article/optimizations/5-bce) chapter.

## v1.19.a (2022/Aug/29)

- Go 1.19 [added some atomic types](/article/fundamentals/concurrent-atomic-operation).
- Go 1.19 [updated memory order guarantees](/article/fundamentals/memory-model).

## v1.18.a (2022/Apr/06)

- Go 1.18 added custom generics support. Several articles in Go 101 are adjusted accordingly, mainly including
- [Interfaces in Go](/article/fundamentals/interface)
- [Go Type System Overview](/article/fundamentals/type-system-overview) (note that the "named type" terminology was added back).

## v1.17.b (2021/Sep/10)

- improve implicit method value evaluation explanations. Read [this](/article/fundamentals/method) and [this](/article/fundamentals/type-embedding) for details.

## 1.16.b (2021/May/18)

- add Go 1.17 contents

## 1.16.a (2021/Feb/18)

- support Go 1.16 embedding feature.

## 1.15.b (2020/Oct/09)

- describe more about [reflect.DeepEqual](/article/fundamentals/details) related details.
- add [a new syntax exception](/article/fundamentals/exceptions).

## 1.15.a (2020/Aug/07)

- point out that, since Go Toolchain 1.15, using make+copy to clone slices is always more efficient than using append to clone.

## 1.14.g (2020/Jun/12)

- remove the new detail added in 1.14.e: The behavior of comparing struct values with both comparable and incomparable fields or array values with both comparable and incomparable elements is unspecified. The reason is [the behavior will be specified](https://github.com/golang/go/issues/8606).
- add [a new detail](/article/fundamentals/details): About the impossible to-interface assertions which can be detected at compile time.

## 1.14.f (2020/Jun/02)

- All "Go SDK" uses are changed to "Go Toolchain".

## 1.14.e (2020/May/06)

- add [a new detail](/article/fundamentals/details): The behavior of comparing struct values with both comparable and incomparable fields or array values with both comparable and incomparable elements is unspecified.
- add [a new detail](/article/fundamentals/details): In struct value comparisons, blank fields will be ignored.

## 1.14.d (2020/Apr/25)

- `runtime.KeepAlive` related concents are removed from [Unsafe Pointers](/article/fundamentals/unsafe) article. I'm sorry for spreading some wrong information in this article before.

## 1.13.i (2019/Oct/31)

- fix a bug in the example code in the [Delete a segment of slice elements](/article/fundamentals/container) section of the "Arrays, Slices and Maps in Go" article.
- correct explanations in [The Evaluation Moment of Deferred Function Values](/article/fundamentals/function).
- the article "The Right Places to Call the Built-in `recover` Function" is [renamed to](/article/fundamentals/panic-and-recover-more) "Explain Panic/Recover Mechanism in Detail". It was almost wholly re-written.

## 1.13.h (2019/Oct/18)

- correct the explanations for the [Evaluation and Assignment Orders in Assignment Statements](/article/fundamentals/evaluation-orders) section in the "Expression Evaluation Orders" article.
- add [two new summaries](/category/fundamentals).

## 1.13.e (2019/Oct/07)

- I decided to withdraw the last erratum in 1.13.d. (Re-added in 1.14.d)

## 1.13.d (2019/Sep/30)

- add [a new fact](/article/fundamentals/unsafe) to the "type-unsafe pointers" article and pointed out [a serious mistake](/article/fundamentals/unsafe) was made in this article.

## 1.13.c (2019/Sep/25)

- remove the section containing a stupid code mistake from the "The Right Places to Call the recover Function" article.

## 1.13.b (2019/Sep/19)

- remove the inaccurate description "the address of a variable will never change"

## 1.13.a (2019/Sep/05)

- Go 1.13 ready.
- add two situations in the article [How to Gracefully Close Channels](/article/fundamentals/channel-closing).
- [the "named type" and "unnamed type" terminologies](/article/fundamentals/type-system-overview) are added back, but they are equivalent to "defined type" and "non-defined type" now.

## 1.12.d (2019/May/18)

- enrich the [Package-level Variables Initialization Order](/article/fundamentals/evaluation-orders) section.

## 1.12.c (2019/April/09)

- remove the "named type" and "unnamed type" terminology.
- adjust some descriptions in [Type Embedding](/article/fundamentals/type-embedding).

## 1.12.b (2019/April/06)

- add a [Package-level Variables Initialization Order](/article/fundamentals/evaluation-orders) section.

## 1.12.a (2019/March/02)

- Go 1.12 ready.

## 1.11.f (2019/Jan/02)

- remove "Unused Variables" from [Syntax/Semantics Exceptions In Go](/article/fundamentals/exceptions).

## 1.11.g (2018/Dec/27)

- a serious mistake was just fixed in this book. Before, the book said the starting index in a subslice syntax can't be larger than the length of the base slice. This is wrong. Please read [the corrected section](/article/fundamentals/container) again for details.

## 1.11.f (2018/Nov/09)

- rearrange [Go Details 101](/article/fundamentals/details), more details are added.

## 1.11.e (2018/Oct/26)

- published [Evaluation Orders](/article/fundamentals/evaluation-orders).
- modify some descriptions for [program resource initialization order](/article/fundamentals/packages-and-imports)

## 1.11.d (2018/Oct/18)

- remove "Comparing Interface Values" from [Syntax/Semantics Exceptions In Go](/article/fundamentals/exceptions).
- add "Comparisons 2" to [Syntax/Semantics Exceptions In Go](/article/fundamentals/exceptions).
- modify some descriptions for
- [comparison rules](/article/fundamentals/value-conversions-assignments-and-comparisons)
- [package hierarchy](/article/fundamentals/packages-and-imports)

## 1.11.c (2018/Sep/22)

- add a new tip [How to make a struct type incomparable?](/article/fundamentals/tips).
- add a new tip [Try to reset pointers in freed-up slice elements](/article/fundamentals/tips).
- add a new tip [Make optimizations by using BCE](/article/fundamentals/tips).
- remove "Precedences Of Unary Operators" from [Syntax/Semantics Exceptions In Go](/article/fundamentals/exceptions).

## 1.11.b (2018/Sep/09)

- published [Go Tips 101](/article/fundamentals/tips).

## 1.11.a (2018/Sep/01)

- mention 1.11 new `wasm` GOARCH in [More Go Related Knowledges](/article/fundamentals/more).
- mention 1.11 new `go mod` command in [The Go Toolchain](/article/fundamentals/go-toolchain).

## 1.10.g (2018/Jun/02)

- published [About Go 101](/article/fundamentals/101-about).
- published [Acknowledgments](/article/fundamentals/acknowledgements).

## 1.10.f (2018/May/15)

- published [Reflections in Go](/article/fundamentals/reflection).
- added a channel use case: [rate limiting](/article/fundamentals/channel-use-cases).

## 1.10.e (2018/Apr/28)

- added a new detail: [Exit a program with a `os.Exit` function call and exit a goroutine with a `runtime.Goexit` function call.](/article/fundamentals/details).

## 1.10.d (2018/Apr/18)

- added a new detail: [Non-exported method names and struct field names from different packages are viewed as different names.](/article/fundamentals/details).
- added a FAQ question: [What does the compiler error message `declared and not used` mean?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [What is the difference between the function call `time.Sleep(d)` and the channel receive operation `<-time.After(d)`?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [What is the difference between the random numbers produced by the `math/rand` standard package and the `crypto/rand` standard package?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [What are the differences between the `fmt.Print` and `fmt.Println` functions?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [What are the differences between the built-in `print`/`println` functions and the corresponding print functions in the `fmt` and `log` standard packages?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [Why isn't there a `math.Round` function?](/article/fundamentals/unofficial-faq)
- added a FAQ question: [What does the word gopher mean in Go community?](/article/fundamentals/unofficial-faq)

## 1.10.c (2018/Apr/14)

- finished the article [some common concurrent programming mistakes](/article/fundamentals/concurrent-common-mistakes).
- published [Go details 101](/article/fundamentals/details).
- unhid [Go FAQ 101](/article/fundamentals/unofficial-faq).

## 1.10.b (2018/Apr/06)

- added [an interesting type embedding example](/article/fundamentals/type-embedding)
- mentioned [receive-only channels can't be closed](/article/fundamentals/channel)
- mentioned [indexes in array and slice composite literals must be constants](/article/fundamentals/container)

## 1.10.a (2018/Mar/31)

First release, though some articles are still not finished.
