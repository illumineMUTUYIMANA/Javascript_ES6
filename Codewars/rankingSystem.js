function rankings(numbers) {

  let sorted = [...numbers].sort((a,b)=>b-a);
  // return sorted;
  let results = [];
  for (let n = 0; n<numbers.length;n++){
    for (let p = 0;p<sorted.length;p++){
      if(numbers[n]===sorted[p]){
        results.push(p+1);
      }
    }
  }
  

  return results;
}
console.log(rankings([1,3,2]));