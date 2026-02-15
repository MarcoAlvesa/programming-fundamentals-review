function quickSort(array: Array<number>) : Array<number> {
  if (array.length < 2) {
    return array;
  } else {
    var pivot = array[0];
    var smaller = array.filter(arr => arr < pivot);
    var equal = array.filter(arr => arr == pivot)
    var higher = array.filter(arr => arr > pivot);
    return quickSort(smaller).concat(equal, quickSort(higher));
    }
}
var ArrayInt: Array<number> = [
   7, 93, 43, 22,  7,
  87,  9, 86, 65, 51
]

// for (let i = 0; i < 10; i++) {
//   ArrayInt.push(Math.floor(Math.random() * (100) - 1));
// }
console.log(ArrayInt)
console.log(quickSort(ArrayInt));
