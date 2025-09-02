// Q-1 Write a simple JavaScript program to print expected Output using following array.
//      Sample array : myColor = ["Red", "Green", "White", "Black"];
//      Red,Green,White,Black
//      Red+Green+White+Black
//      Red,Green,White
//      Red
//      Green,White
//      Red,Green,White,Black,orange 


let Q_1 = document.querySelector('.Q-1');

Q_1.innerHTML += '<h3>Q-1.Write a simple JavaScript program to print expected Output using following array. </h3>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;">Sample array : myColor = ["Red", "Green", "White", "Black"]; </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" >Red,Green,White,Black </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" >Red+Green+White+Black </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" > Red,Green,White </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" > Red </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" > Green,White </h4>';
Q_1.innerHTML += '<h4 style="padding:0;margin:0;" >Red,Green,White,Black,orange </h4>';

document.querySelector('.Ans-1').innerHTML += '<h3>' +"Output :- "+'</h3>';

let myColor = ["Red", "Green", "White", "Black"];

document.querySelector('.Ans-1').innerHTML += '<li>' + myColor + '</li>';
document.querySelector('.Ans-1').innerHTML += '<li>' + myColor.join('+') + '</li>';
document.querySelector('.Ans-1').innerHTML += '<li>' + myColor.slice(0, 3) + '</li>';
document.querySelector('.Ans-1').innerHTML += '<li>' + myColor.at(0) + '</li>';
myColor.push("Orange");
document.querySelector('.Ans-1').innerHTML += '<li>' + myColor + '</li>';
document.querySelector('.Ans-1').innerHTML += '</br>';


// Q-2 Write a JavaScript program to get sum of all array element using for loop and foreach loop.

let Q_2=document.querySelector('.Q-2');
Q_2.innerHTML += '<h3>Q-2. Write a JavaScript program to get sum of all array element using for loop and foreach loop</h3>';
document.querySelector('.Ans-2').innerHTML += '<h3>' +"Output :- "+'</h3>';

let array = [11, 47, 54, 23, 41];

let sum = 0;
for (let i = 0; i < array.length; i++) {
    sum += array[i];
}
let sum2 = 0;
array.forEach(num => {
    sum2 += num;
})

document.querySelector('.Ans-2').innerHTML += '<p>' + "The Sum Of Array=[11,47,54,23,41] Using For Loop => " + sum + '</p>';
document.querySelector('.Ans-2').innerHTML += '<p>' + "The Sum Of Array=[11,47,54,23,41] Using For Each Loop => " + sum2 + '</p>';
document.querySelector('.Ans-2').innerHTML += '</br>';


//Q-3 Write a JavaScript program to print a maximum and minimum value of given array.(using function and logic)

document.querySelector('.Q-3').innerHTML='<h3>Q-3. Write a JavaScript program to print a maximum and minimum value of given array.(using function and logic)</h3>';
document.querySelector('.Ans-3').innerHTML += '<h3>' +"Output :- "+'</h3>';

let arr1 = [1, 4, 8, 7, 6, 3, 4];

function FindMaximum(arr1) {
    let max = arr1[0];
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] > max) {
            max = arr1[i]
        }
    }
    return max;
}

let ans = FindMaximum(arr1);

function FindMinimum(arr1) {
    let min = arr1[0];
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] < min) {
            min = arr1[i]
        }
    }
    return min;
}

let ans1 = FindMinimum(arr1);

document.querySelector('.Ans-3').innerHTML += '<p>' + "The Maximum Number In Array=[1,4,8,7,6,3,4]" + " Is => " + ans + '</p>';
document.querySelector('.Ans-3').innerHTML += '<p>' + "The Minimum Number In  Array=[1,4,8,7,6,3,4] Is => " + ans1 + '</p>';
document.querySelector('.Ans-3').innerHTML += '</br>';

//Q-4 Write a JavaScript program for convert all array element in ASCII value

document.querySelector('.Q-4').innerHTML+='<h3>Q-4. Write a JavaScript program for convert all array element in ASCII value</h3>';
document.querySelector('.Ans-4').innerHTML+='<h3>Output :- </h3>';


let char=['A','b','z'],temp=0;
let accvalue = char.map(char => char.charCodeAt(0));
document.querySelector('.Ans-4').innerHTML += '<p>'+ "The ASCII Value of Array=['A','b','z'] Is => "+ accvalue +'</p>';
document.querySelector('.Ans-4').innerHTML += '</br>';

//Q-5 Write a JavaScript program for remove negative values using the filter array function.
// numbers = [-23,-20,-17, -12, -5, 0, 1, 5, 12, 19, 20];

document.querySelector('.Q-5').innerHTML += '<h3>Q-5. Write a JavaScript program for remove negative values using the filter array function.</h3>';
document.querySelector('.Ans-5').innerHTML += '<h3>Output :- </h3>';

let numbers=[-23,-20,-17, -12, -5, 0, 1, 5, 12, 19, 20];
let postive = numbers.filter(num => num >=0);
document.querySelector('.Ans-5').innerHTML += '<p>'+ "numbers=[-23,-20,-17, -12, -5, 0, 1, 5, 12, 19, 20] Positive Numbers Is => "+ postive +'</p>';
document.querySelector('.Ans-5').innerHTML += '</br>';

// Q-6 Write a JavaScript program using array map() method and return the square of array element.
//  arr = [2, 5, 6, 3, 8, 9];

document.querySelector('.Q-6').innerHTML += '<h3>Q-6. Write a JavaScript program using array map() method and return the square of array element. <br> arr = [2, 5, 6, 3, 8, 9];</h3>';
document.querySelector('.Ans-6').innerHTML += '<h3>Output :- </h3>';

let arr2=[2,5,6,3,8,9];
let Square = arr2.map(num2 => num2 * num2);

document.querySelector('.Ans-6').innerHTML += '<p>'+ "The Square Of Array=[2,5,6,3,8,9] Is => "+'['+ Square+']' +'</p>';
document.querySelector('.Ans-6').innerHTML += '</br>';

//Q-7 Write a JavaScript program for sort array in ascending descending.
// numbers = [23,20,17, 12,5, 0, 1, 5, 12, 19, 20];

document.querySelector('.Q-7').innerHTML += '<h3>Q-7. Write a JavaScript program for sort array in ascending descending. <br> numbers = [23,20,17, 12,5, 0, 1, 5, 12, 19, 20];</h3>';
document.querySelector('.Ans-7').innerHTML += '<h3>Output :- </h3>';

let numbers3 = [23,20,17, 12,5, 0, 1, 5, 12, 19, 20];
let ascending = [...numbers3].sort(function(a,b){
    return a-b;
})
let descending = [...numbers3].sort(function(a,b){
    return b-a;
})
document.querySelector('.Ans-7').innerHTML += '<p>The Array In Ascending Order => '+ascending+'</p>';
document.querySelector('.Ans-7').innerHTML += '<p>The Array In Descending Order => '+descending+'</p>';
document.querySelector('.Ans-7').innerHTML += '</br>';

//Q-8 Write a JavaScript program which filters out any string which is less than 8 characters. 
// words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];

document.querySelector('.Q-8').innerHTML += '<h3>Q-8. Write a JavaScript program which filters out any string which is less than 8 characters.<br> words = ["Python", "Javascript", "Go", "Java", "PHP", "Ruby"];</h3>';

document.querySelector('.Ans-8').innerHTML += '<h3>Output :- </h3>';

let words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'];

let lessword = words.filter(words => words.length >= 8);

document.querySelector('.Ans-8').innerHTML += '<p>'+"words = ['Python', 'Javascript', 'Go', 'Java', 'PHP', 'Ruby'] Is => " + lessword +'</p>';
document.querySelector('.Ans-8').innerHTML += '</br>';

//Q-9 write a JavaScript program to  to print expected output for following string.
//  x = "airplane";    output:- r
//  x = "oxoxoxox";   output:- "oXoXoXoX"
//  x = "A New Java Book";   
//      output:-  "a new java book" , "A NEW JAVA BOOK"

document.querySelector('.Q-9').innerHTML += '<h3>Q-9. write a JavaScript program to  to print expected output for following string.</h3>';
document.querySelector('.Q-9').innerHTML += '<li>x = "airplane";    output:- r </li>';
document.querySelector('.Q-9').innerHTML += '<li>x = "oxoxoxox";   output:- "oXoXoXoX';
document.querySelector('.Q-9').innerHTML += '<li>x = "A New Java Book";';
document.querySelector('.Q-9').innerHTML += '<li style="padding-left:15px;">output:-  "a new java book" , "A NEW JAVA BOOK"';
document.querySelector('.Ans-9').innerHTML += '<h3>Output :- </h3>';

let x1="airplane",store=0;
document.querySelector('.Ans-9').innerHTML += '<li>' +"'airplane' = " + x1.charAt(2) +'</li>';
let x2="oxoxoxox";
let x3= "A New Java Book";
document.querySelector('.Ans-9').innerHTML += '<li>'+" 'oxoxoxox' = " +x2.replace(/o/g,'o').replace(/x/g,'X')+'</li>';
document.querySelector('.Ans-9').innerHTML += '<li>'+"In Lower Case => "+"' "+x3.toLowerCase()+" '" +'</li>';
document.querySelector('.Ans-9').innerHTML += '<li>'+"In Upper Case => "+"' "+x3.toLocaleUpperCase()+" '"+'</li>';
document.querySelector('.Ans-9').innerHTML += '</br>';

//Q-10 write a JavaScript program for array reverse

document.querySelector('.Q-10').innerHTML += '<h3>Q-10. write a JavaScript program for array reverse</h3>';
document.querySelector('.Ans-10').innerHTML += '<h3>Output :- ';

let name = [1,2,3,4,5];
document.querySelector('.Ans-10').innerHTML += '<p> '+"The [1,2,3,4,5] Reverse Array Is => "+"["+ name.reverse() +"]"+'</p>' ;
document.querySelector('.Ans-10').innerHTML += '</br>';

//Q-11 write a JavaScript program for check value is found or not?
 
document.querySelector('.Q-11').innerHTML += '<h3>Q-11. write a JavaScript program for check value is found or not ? <br> checkArr=[10,20,30,40,50];</h3>'; 
document.querySelector('.Ans-11').innerHTML += '<h3>Output :- </h3>'; 

let checkArr=[10,20,30,40,50];
let search=30;
if(checkArr.includes(search)){
    document.querySelector('.Ans-11').innerHTML += '<p>'+search +" Is Found..!! "+'</p>';   
    document.querySelector('.Ans-11').innerHTML += '</br>';   
}else{
    document.querySelector('.Ans-11').innerHTML += '<p>'+search +" Is Not Found..!! "+'</p>';   
    document.querySelector('.Ans-11').innerHTML += '</br>';   
}

//Q-12 write a JavaScript program for print your name and write the no of total character.
document.querySelector('.Q-12').innerHTML += '<h3>Q-12. write a JavaScript program for print your name and write the no of total character.</h3>'; 
document.querySelector('.Ans-12').innerHTML += '<h3>Output :- </h3>'; 

let Characters="Welcome To Gujarat";
document.querySelector('.Ans-12').innerHTML += '<p>'+Characters+'</p>';
document.querySelector('.Ans-12').innerHTML += '<p>'+"Total Character Is => " +Characters.length+'</p>';
document.querySelector('.Ans-12').innerHTML += '</br>';



//Q-13  write a JavaScript program given this output using replace concept.
// Input : - "I often take a walk with my dog in the evening. His dog follows him everywhere. I don't feed my dog in the morning";
// Output:-  "I often take a walk with my cat in the evening. His cat follows him everywhere. I don't feed my cat in the morning"

document.querySelector('.Q-13').innerHTML += '<h3 style="padding-bottom:0;margin-bottom:0;">Q-13. write a JavaScript program given this output using replace concept</h3>'; 
document.querySelector('.Q-13').innerHTML += '<h3 style="padding:0px;margin:0;">Input : - "I often take a walk with my dog in the evening. His dog follows him everywhere. I dont feed my dog in the morning";</h3>'; 
document.querySelector('.Q-13').innerHTML += '<h3 style="padding:0px;margin:0;">Output:-  "I often take a walk with my cat in the evening. His cat follows him everywhere. I dont feed my cat in the morning"</h3>'; 

document.querySelector('.Ans-13').innerHTML += '<h3>Output :- </h3>'; 

let stirngs = "I often take a walk with my dog in the evening. His dog follows him everywhere. I don't feed my dog in the morning";


document.querySelector('.Ans-13').innerHTML += '<p>'+stirngs.replace(/dog/g,"cat")+'</p>';
document.querySelector('.Ans-13').innerHTML += '</br>';

//Q-14  write a JavaScript program convert string to array.
// Input :- "Hire the top 1% freelance developers";
// Output :- ["Hire", "the", "top", "1%"] 

document.querySelector('.Q-14').innerHTML += '<h3 style="padding-bottom:0;margin-bottom:0;">Q-14. write a JavaScript program convert string to array. </h3>'; 
document.querySelector('.Q-14').innerHTML += '<h3 style="padding:0px;margin:0;">Input :- "Hire the top 1% freelance developers";</h3>'; 
document.querySelector('.Q-14').innerHTML += '<h3 style="padding:0px;margin:0;">Output :- ["Hire", "the", "top", "1%"] ;"</h3>'; 
document.querySelector('.Ans-14').innerHTML += '<h3>Output :- </h3>'; 

let stirngs1 ="Hire the top 1% freelance developers";
let arr3 = stirngs1.split(" ").slice(0,4)
document.querySelector('.Ans-14').innerHTML += '<p>'+'["'+arr3.join('", "')+'"]'+'</p>';
document.querySelector('.Ans-14').innerHTML += '</br>';
//Q-15 write a JavaScript program convert for array to string.
// Input:- ['5', 32, 'Daniel'];
// Output: 5,32,Daniel

document.querySelector('.Q-15').innerHTML += '<h3 style="padding-bottom:0;margin-bottom:0;">Q-15. write a JavaScript program convert for array to string. </h3>'; 
document.querySelector('.Q-15').innerHTML += '<h3 style="padding:0px;margin:0;">Input:- [5, 32, "Daniel"];</h3>'; 
document.querySelector('.Q-15').innerHTML += '<h3 style="padding:0px;margin:0;">Output: 5,32,Daniel"</h3>'; 
document.querySelector('.Ans-15').innerHTML += '<h3>Output :- </h3>'; 

let arr4=[5,32,"Daniel"];
let str=arr4.join(",");

document.querySelector('.Ans-15').innerHTML += '<p>'+str+'</p>';