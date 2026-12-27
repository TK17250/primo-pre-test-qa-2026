# PRIMO Pre-Test — Software Tester Intern

TypeScript solution for question 10 of the PRIMO Pre-Test.

## Function

```ts
merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[]
```

- collection_1 and collection_2 are already sorted in ascending order.
- collection_3 is already sorted in descending order.
- Returns one array containing all values in ascending order.
- Does not use a sort function.

Requirements

Developed with Bun v1.3.14.

Install

```bash
git clone https://github.com/TK17250/primo-pre-test-qa-2026 primo-pre-test
cd primo-pre-test
bun install
```

<!-- Run the program -->
<!---->
<!-- ```bash -->
<!-- bun start -->
<!-- ``` -->

Run tests

```bash
bun run test
```

This command runs Vitest in watch mode. Press q to quit.

The tests cover normal input, duplicate values, empty input arrays, and a larger input set.

**Author:** Techin Pongmukda
