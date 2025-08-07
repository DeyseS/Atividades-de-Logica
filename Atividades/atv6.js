function firstLast(arr){
    if (arr.length === 0){
        return [];
    }
    return [arr[0], arr[arr.length - 1]];
}
console.log(firstLast ([1, 2, 3])); 
