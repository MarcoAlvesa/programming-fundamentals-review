function regressive(i : number) {
  console.log(i);
  if (i <= 0 ) {
    return
  } else {
    regressive (i - 1)
  }
}

regressive(10)

function fat(i : number) : number {
  if (i == 1) {
    return 1;
  } else { 
    return (i * fat (i - 1)); 
  } 
}

console.log(fat(5))