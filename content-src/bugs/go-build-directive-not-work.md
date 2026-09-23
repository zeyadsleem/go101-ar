---
title: "The //go:build go1.mn comment directives don't work with Go toolchain v1.22.x versions when no go.mod files are involved"
slug: go-build-directive-not-work
group: bugs
lang: en
---
Go 1.22 changed the semantics of `for-range` and traditional `for;;` loops. Because the semantic changes alter the behavior of existing code written according to the previous semantics, they break backward compatibility.

While the behaviors of old `for-range` loops are almost unaffected, some old traditional `for;;` loops [exhibit unexpected behaviors due to the breakage](/article/blog/2024-03-01-for-loop-semantic-changes-in-go-1.22).

To keep using the old semantics prior to Go 1.22 in Go 1.22+ age, we must specify a Go version for each Go source file. One way to achieve this is adding a `//go:build go1.21` comment directive at the beginning of the Go source file containing the old code.

While officially documented, due to [a known bug](https://github.com/golang/go/issues/66092), this way is currently non-functional with Go toolchain 1.22.x versions.

Here, I simply describe this bug: for a Go source file which Go version is not specified in a `go.mod` file, the `//go:build go1.mn` comment directive in it fails to specify the Go version for it.

Here is an example:

main.go

```go

//go:build go1.21
package main

import "fmt"

func filter(n int) bool {
	return n&0xF == 0
}

// Search values and return them without perversing order.
func search(start, end int) (r []int) {
	var count = 0
	for i, index := start, 0; i <= end; i++ {
		if filter(i) {
			count++
			defer func(value int) {
				r[index] = value
				index++
			}(i)
		}
	}

	r = make([]int, count)
	return
}

func main() {
    fmt.Println(search(10, 36))
}
```

When run the Go file as a script with the `go run` command (without a `go.mod` file involved), the example program prints `[16 0]` with Go toolchain 1.22.x versions, due to Go 1.22+ semantics are used, which is wrongly. It should prints `[32 16]`, as with older (1.21-) and newer (1.23+) toolchain versions. <sup>[[1]](#fn:gotv)</sup>

```

$ gotv 1.21 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.21.13/bin/go run main.go
[32 16]
$ gotv 1.22 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.22.12/bin/go run main.go
[16 0]
$ gotv 1.23 run main.go
[Run]: $HOME/.cache/gotv/tag_go1.23.9/bin/go run main.go
[32 16]
```

The Go core team deliberately [refused to fix the bug for 1.22.x versions](https://github.com/golang/go/issues/66092#issuecomment-2192570381). So you should be aware of the fact that the bug will be always in 1.22.x versions when you are using them to develop Go projects.

There is another way to specify Go versions for Go source files. [That way also doesn't work with some Go toolchain versions](/article/bugs/go-version-in-mod-file-not-work).

1. GoTV ([https://go101.org/apps-and-libs/gotv.html](/article/apps-and-libs/gotv)) is a tool used to install and use coexisting installations of Go toolchain versions harmoniously. ↩︎
