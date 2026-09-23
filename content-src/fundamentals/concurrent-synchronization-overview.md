---
title: "Concurrency Synchronization Overview"
slug: concurrent-synchronization-overview
group: fundamentals
lang: en
---
This article will explain what are synchronizations and list the synchronization techniques supported by Go.

## What Are Concurrency Synchronizations?

Concurrency synchronizations means how to control concurrent computations (a.k.a., goroutines in Go)

- to avoid data races between them,
- to avoid them consuming CPU resources when they have nothing to do.

## What Synchronization Techniques Does Go Support?

The article [channels in Go](/article/fundamentals/channel) has shown that we can use channels to do synchronizations. Besides using channels, Go also supports several other common synchronization techniques, such as mutex and atomic operations. Please read the following articles to get how to do synchronizations with all kinds of techniques in Go:

- [Channel Use Cases](/article/fundamentals/channel-use-cases)
- [How to Gracefully Close Channels](/article/fundamentals/channel-closing)
- [Concurrency Synchronization Techniques Provided in the `sync` Standard Package](/article/fundamentals/concurrent-synchronization-more)
- [Atomic Operations Provided in the `sync/atomic` Standard Package](/article/fundamentals/concurrent-atomic-operation)

We can also do synchronizations by making use of network and file IO. But such techniques are very inefficient within a single program process. Generally, they are used for inter-process and distributed synchronizations. Go 101 will not cover such techniques.

To understand these synchronization techniques better, it is recommended to know the [memory order guarantees in Go](/article/fundamentals/memory-model).

The data synchronization techniques in Go will not prevent programmers from writing [improper concurrent code](/article/fundamentals/concurrent-common-mistakes). However these techniques can help programmers write correct concurrent code easily. And the unique channel related features make concurrent programming flexible and enjoyable.
