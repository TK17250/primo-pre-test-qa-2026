// function newSort(collection: number[], type: string): number[] {
//   let newCollection: number[]
//   for (let n = 0; n < collection.length; n++) {
//     for (let i = 0; i < collection.length - 1; i++) {
//       let left: number | undefined = collection[i]
//       let right: number | undefined = collection[i+1]
//       // console.log("In loop")
//
//       if (left == undefined || right == undefined) continue;
//
//       if (left > right && type == "min") {
//         let temp: number = left
//         collection[i] = right
//         collection[i+1] = temp
//       }
//
//       else if (left < right && type == "max") {
//         let temp: number = left
//         collection[i] = right
//         collection[i+1] = temp
//       }
//
//
//     }
//   }
//   newCollection = collection
//
//   return newCollection
// }

export function merge(
  collection_1: number[], 
  collection_2: number[], 
  collection_3: number[]
) : number[] {
  
  // collection_1 = newSort(collection_1, "min")
  // collection_2 = newSort(collection_2, "min")
  // collection_3 = newSort(collection_3, "max")

  let p1 = 0
  let p2 = 0
  let p3 = collection_3.length - 1

  let result: number[] = []
  for (let i: number = 0; i < collection_1.length + collection_2.length + collection_3.length; i++) {
    const v1 = collection_1[p1] ?? Infinity
    const v2 = collection_2[p2] ?? Infinity
    const v3 = collection_3[p3] ?? Infinity

    // if (v1 == undefined || v2 == undefined || v3 == undefined) continue

    const next = Math.min(v1, v2, v3)
    result.push(next)

    if (next === v1) p1++
    else if (next === v2) p2++
    else p3--
  }

  return result;
}

// console.log(merge(
//   [1,2 ,3,45, 4, 122, 5, 6, 11, 9, 123], 
//   [1,2 ,3,45, 4, 122, 5, 6, 11, 9, 123], 
//   [1,2 ,3,45, 4, 122, 5, 6, 11, 9, 123])
// )

// console.log(merge([], [2, 4], [5, 3, 1]))

// console.log("Hello via Bun!");
