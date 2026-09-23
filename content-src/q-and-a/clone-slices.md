---
title: "How to clone slices?"
slug: clone-slices
group: q-and-a
lang: en
---
## The approaches

There are several ways to do the task.

## Way 1: use `make` and `copy`

```go

	cloned := make(SliceType, len(aSlice))
	copy(cloned, aSlice)
```

Note:

- since Go toolchain v1.15, this way is optimized specifically so that the elements of the cloned slice will not get zeroed in the `make` call.
- the capacity of the cloned slice is not aligned to a memory class size. (Memory class sizes are mentioned in [Go Optimizations 101](/article/optimizations/0.3-memory-allocations).)

For the two reasons, this way is the fastest approach.

The drawbacks of this approach:

1. If the source slice `aSlice` is nil, the cloned slice is not nil. Sometimes, this matters.
2. It is a little verbose (it needs two lines).
3. It can't be used as a sub-expression in statements.
4. It needs to import the containing package of type `SliceType` if `SliceType` is declared in another package.

## Way 2: the more verbose form of way 1

```go

	var cloned SliceType
	if aSlice != nil {
		cloned = make(SliceType, len(aSlice))
		copy(cloned, aSlice)
	}
```

Except for the first drawback of the way 1, the verbose way offers similar benefits and drawbacks to way 1.

## Way 3: use `make` and `append`

```go

	append(make(SliceType, 0, len(aSlice)), aSlice...)
```

The approach can be used as a sub-expression in statements.

Note:

- the `make` call will [unnecessarily zeros the elements of the cloned slice](https://github.com/golang/go/issues/46079),
- with the official toolchain, the capacity of the cloned slice is aligned to a memory class size. This might make it even slower. (Memory class sizes are mentioned in [Go Optimizations 101](/article/optimizations/0.3-memory-allocations).)

The drawbacks of this approach:

1. For the two reasons, currently, this way is the slowest way.
2. If the source slice `aSlice` is nil, the cloned slice is not nil. Sometimes, this matters.
3. It needs to import the containing package of type `SliceType` if `SliceType` is declared in another package.

## Way 4: use `append`

```go

	append(SliceType(nil), aSlice...) // manner 1
	// or
	append(SliceType{}, aSlice...) // manner 2
```

Similar to the last one, the approach can be used as a sub-expression in statements.

Note:

- this approach doesn't unnecessarily zeros elements, so it is performant.
- with the official toolchain, the capacity of the cloned slice is aligned to a memory class size. This makes it not always as fast as the way 1 approach. (Memory class sizes are mentioned in [Go Optimizations 101](/article/optimizations/0.3-memory-allocations).)

The drawbacks of this approach:

1. For the two reasons, this way is slower than other ones. - for manner 1, if the source slice `aSlice` is a non-nil blank slice, the cloned slice is nil.
- for manner 2, if the source slice `aSlice` is a nil slice, the cloned slice is not nil.
2. It needs to import the containing package of type `SliceType` if `SliceType` is declared in another package.

## Way 5: use `append` cleverly

```go

	append(aSlice[:0:0], aSlice...)
```

This approach improves on the last one by avoiding the two drawbacks listed above, which means:

- If the source slice `aSlice` is a non-nil blank slice, the cloned slice is also a non-nil blank slice.
- If the source slice `aSlice` is a nil slice, the cloned slice is also nil.
- It never needs to import the containing package of type `SliceType`.

This might be the cleanest implementation while still maintaining great performance. It is almost perfect. But it has one (potential tiny) drawback: if the source slice `aSlice` is a non-nil blank slice, then the cloned slice (also a non-nil blank slice) references the same underlying element memory block as the source slice. This might prevent (or delay) the collection of the element memory block when the source slice become unused.

The tiny drawback can be removed by [improving the official Go runtime implementation](https://github.com/golang/go/issues/68488#issuecomment-2267179883). But up to now, the improvement has not been made.

## Way 6: use `slices.Clone` (since Go 1.21)

```go

import "slices"

	slices.Clone(aSlice)
```

The current implementation of `slices.Clone` simply uses the way 5 approach. So it offers similar benefits and drawbacks to way 5. And it has one more drawback: it needs to import the "slices" stdandard package.

## So?

There's no single perfect way to clone slices in Go. Just choose the way that best suits your situation.
