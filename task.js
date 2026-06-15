// Removing consecutive dupicate charecters 1
function consduplicate(){
        let str="aaabbccdaa"
        let result=""
for(let i=0;i< str.length;i++){
    if(str[i]!==str[i+1]){
        result+=str[i]
    }
}
console.log(result)
}
consduplicate()
// 2

function largestword(){
    let str="Javascript makes you think everytime"
    let word="";
    let words=[];
    let max="";
for(let i=0;i<str.length;i++){
    if(str[i]!==" "){
        word+=str[i]
    }
    else {
        words[words.length]=word;
        word="";
    }
    
}
words[words.length]=word;

for(let i=0;i<words.length;i++){
    if(words[i].length>max.length){
        max=words[i]
    }
}
console.log(max);
}
largestword()   

// 3
function  arrayintersection(){
let arr1=[1,2,3,4]
let arr2=[2,4,6]
let arr3=[]
let index=0;
for(let i=0;i<arr1.length;i++){
    for(let j=0;j<arr2.length;j++){
        if(arr1[i]==arr2[j]){
             arr3[index++]=arr1[i]
        }
    }
}
return console.log(arr3);
}
arrayintersection()


//   4
function numbertodigitsArray() {
    let arr=[];
let number=49213;
let temp=number;
let count=0;
while(temp!=0){
    let rem1= temp % 10;
temp=(temp-rem1)/10;
count++;
}
for(let i=count-1;i>=0;i--){
    let rem2=number % 10;
    arr[i]=rem2;
    number=(number-rem2)/ 10;
}
console.log(arr)
}
numbertodigitsArray()

//5
function frequeancy(){
    let arr=["a","b","a","c","b","a"]
    
    for(let i=0;i<arr.length;i++){
        let c=1;
        if(arr[i]===0){
            continue;
        }
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]==arr[j]){
                c++ ;
                arr[j]=0;
            }
        } 
         console.log(arr[i]+":"+c);
             
    }
}
frequeancy()

// 6
function anagram(){
    let str1="listen";
    let str2="silent";
    let len1=0;
    let len2=0;
    if(str1.length!==str2.length){
        return false}

        let visited=[];
        for(let i=0;i<str2.length;i++){
            visited[i]=0;
        }
        for(let i=0;i<str1.length;i++){
        let found=false;
        for(let j=0;j<str2.length;j++){
            if(visited[j]==0 && str1[i]==str2[j]){
                visited[j]=1;
                found=true;
                break;
            }
        }
        if(found==false)
            return false;
        }
        return true;

}

console.log(anagram())


// 7
function noreptingcarecter(){
let str="swiss"
for(let i=0;i<str.length;i++){
   let  count=0;
    for(let j=0;j<str.length;j++){
      if(str[i]===str[j]){
        count++;
      }
    }
    if(count<=1){
        return console.log("the first repeating charecter: "+str[i])
    }
}
}
noreptingcarecter()
//  8
function chunkarray(){
    arr=[1,2,3,4,5]
    let size=2;
    
    for(let i=0;i<arr.length;i=i+size){
        let sub=[];
        for(let j=i;j<i+size && j<arr.length;j++){
            sub[sub.length]=arr[j];
        }
        console.log(sub);
    }
}
chunkarray()
//9
function arrayrotate(){
 let arr=[1,2,3,4,5]
 let k=2;
for(let j=1;j<=k;j++){
    let temp=arr[0];
 for(let i=0;i<arr.length;i++){
    arr[i]=arr[i+1];
 }
arr[arr.length-1]=temp;

}
console.log(arr);
}
arrayrotate()

//10
function sumnumber(){
    let str="a12b3c7"
    let sum=0;
    let current=0;
    for(i=0;i<str.length;i++){
        if(str[i]>='0'&& str[i]<='9'){
            current=current * 10 + (str[i]-'0');
        }
        else{
            sum=sum+current;
            current=0;
        }
        
    }
    sum=sum+current;
    return console.log(sum)
}
sumnumber()
//11
function deepEqual(obj1, obj2) {

    if (obj1 === obj2)
        return true;

    if (typeof obj1 !== "object" || obj1 === null)
        return false;

    if (typeof obj2 !== "object" || obj2 === null)
        return false;

    let count1 = 0;
    let count2 = 0;

    for (let key in obj1) count1++;
    for (let key in obj2) count2++;

    if (count1 !== count2)
        return false;

    for (let key in obj1) {
        if (!deepEqual(obj1[key], obj2[key]))
            return false;
    }

    return true;
}
console.log(deepEqual( { a: 1, b: { c: 2 } } ,{ a: 1, b: { c: 2 } } ))

//  12
function comprasion(){
    let str="aaabbc";
    let result="";
    let count=1;
    for(let i=0;i<str.length;i++){
        if(str[i]===str[i+1]){
            count++;
        }
        else{
            result=result+str[i]+count;
            count=1;
        } 
    }
    console.log(result)
}
comprasion()

// 13
function  product(){
 let arr=[2,0,4,5]
 let mull=1
for(let i=0;i<arr.length;i++){
    if(arr[i]!=0){
        mull=mull*arr[i]
    }
    
}
console.log(mull)
}
product()
// 14
function flashvalue(){
    let arr=[0,1,"","hi",null,5]
    let result=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i]){
            result[result.length]=arr[i];
        }
    }
    console.log(result);
}
flashvalue()

//15
function balancing() {
    let str="{([])}"
    let arr=[];
    for(let i=0;i<str.length;i++){
        let ch=str[i];
        if(ch=== '(' || ch=== '{' ||ch=== '[' ){
            arr[arr.length]=ch;
        }
        else{
            let top=arr[arr.length-1];
            if(
                (ch===')' && top==='(')||(ch==='}' && top==='{')||(ch===']' && top==='[')  
            ){
                arr.length--;
            }
            else{
                return false;
            }   
        }
    }
    return true;
}
console.log(balancing())

// 16
function merage(){
   let arr1=[1,2];
   let arr2=[3,4];
   let arr3=[];
   for(let i=0;i<arr1.length;i++){
    arr3[arr3.length]=arr1[i];
   }
   for(let i=0;i<arr2.length;i++){
   arr3[arr3.length]=arr2[i];
}
let count=0;
for(let i=0;i<arr3.length;i++){
    for(let j=i+1;j<arr3.length;j++){
        if(arr3[i]>arr3[j]){
            let temp=arr3[i];
            arr3[i]=arr3[j];
            arr3[j]=temp;
        }
        count++;
    }
}
let result=0;
let final=0;
if(arr3.length%2==0){
    result= arr3.length/2;
    let m1=arr3[result-1];
    let m2=arr3[result];
 final=(m1+m2)/2;
}
else{
    result= arr3.length/2+0.5;
    final=result;
}
console.log(final)
}
merage();

// 17
function evaluate(expression) {
    let i = 0;

    function skipSpaces() {
        while (i < expression.length && expression[i] === ' ') {
            i++;
        }
    }

    function parseNumber() {
        skipSpaces();

        let num = 0;

        while (
            i < expression.length &&
            expression[i] >= '0' &&
            expression[i] <= '9'
        ) {
            num = num * 10 + (expression[i] - '0');
            i++;
        }

        return num;
    }

    function parseFactor() {
        skipSpaces();

        if (expression[i] === '(') {
            i++;
            const value = parseExpression();

            skipSpaces();
            i++; 

            return value;
        }

        return parseNumber();
    }

    function parseTerm() {
        let value = parseFactor();

        while (true) {
            skipSpaces();

            if (expression[i] === '*') {
                i++;
                value *= parseFactor();
            } else if (expression[i] === '/') {
                i++;
                value /= parseFactor();
            } else {
                break;
            }
        }

        return value;
    }

    function parseExpression() {
        let value = parseTerm();

        while (true) {
            skipSpaces();

            if (expression[i] === '+') {
                i++;
                value += parseTerm();
            } else if (expression[i] === '-') {
                i++;
                value -= parseTerm();
            } else {
                break;
            }
        }

        return value;
    }

    return parseExpression();
}
console.log(evaluate("2 + 3 * (4 - 1)"));      