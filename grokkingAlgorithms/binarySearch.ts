function binarySearch(array: Array<number>, item: number) : number {
  var low: number = 0;
  var high: number = array.length - 1;

  while (low <= high) {
    var middle: number = Math.trunc(((low + high) / 2));
    var guess: number = array[middle];

    if (guess == item) {
      return middle;
    }

    if (guess > item) {
      high = middle - 1;
    } else {
      low = middle + 1;
    }
  }

  return -1;
}

var ArrayInt: Array<number> = [];

for (let i = 0; i < 100; i++) {
  ArrayInt.push(i);
}

var search: number = Math.floor(Math.random() * (100) - 1);

var find: number = binarySearch(ArrayInt, 42) 
console.log(find)