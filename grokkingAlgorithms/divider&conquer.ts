function sumDCRecursion(array: Array<number>) : number {
  var sum: number = 0
  if(array.length == 1){
    return array[0];
  } else {
    return (sum + array.shift() + sumDCRecursion(array));
  }
}

function countDCRecursion(array: Array<number>) : number {
  var count: number = 0
  if(array.length == 1){
    return 1;
  } else {
    array.shift()
    return (count + 1 + countDCRecursion(array));
  }
}

function findHigherDCRecursion(array: Array<number>) : number {
  if (array.length == 1) {
    return array[0];
  }
  var value = array.shift()
  var aux = findHigherDCRecursion(array);
  if (value < aux) {
    return aux;
  } else {
    return value;
  }
}