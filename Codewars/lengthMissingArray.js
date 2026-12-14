function getLengthOfMissingArray(arrayOfArrays) {
  if (arrayOfArrays.length===0)return 0;

  let lengths = []
  for(let arr of arrayOfArrays){
    lengths.push(arr.length)
  }
  if(lengths.includes(0)){
    return 0;
  }

  let arrLength = arrayOfArrays.sort((a,b)=>a.length-b.length)
  for (let i = arrLength[0].length;i<=arrLength[arrLength.length-1].length;i++){

    if(lengths.includes(i)){
      continue;
    }else{
      return i;
    }
  }
  // for(let lengths of arrayOfArrays){
  //   arrLength.push(lengths.length);
  // }
  // return arrLength.sort((a,b)=>b-a);
}
console.log(getLengthOfMissingArray([[1, 0, 2, 2],
[2, 2, 4],
[1, 2, 3, 4, 2],
[4, 0, 1, 3, 2, 4, 1, 2, 1, 3],
[2, 3, 4, 3, 4, 0, 2],
[0, 2, 4, 4, 1, 0],
[2, 3, 0, 1, 4, 4, 3, 1, 1]] ))