function searchLower(array: Array<number>) : number {
  var small = array[0];
  var smallerIndex = 0;
  for (var i = 0; i < array.length; i++){
    if (array[i] < small) {
      small = array[i];
      smallerIndex = i;
    }
  }
  return smallerIndex;
}

function selectionSort(array: Array<number>) : Array<number> {
  var newArray: Array<number> = [];
  var arrayLength = array.length;
  for (var i = 0; i < arrayLength; i++) {
    var smaller = searchLower(array);
    newArray.push(array[smaller]);
    array.splice(smaller, 1);
  }
  return newArray;
}


var ArrayInt: Array<number> = [];

for (let i = 0; i < 10; i++) {
  ArrayInt.push(Math.floor(Math.random() * (100) - 1));
}

console.log(ArrayInt)

var newArrayInt: Array<number> = selectionSort(ArrayInt);

console.log(newArrayInt);