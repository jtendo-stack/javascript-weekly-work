let body = document.body;
console.log(body);
let allTitles=document.getElementsByTagName("h1");
console.log(allTitles);
console.log(allTitles.length);

for(let i=0; i<allTitles.length; i++){
console.log(allTitles[i])
}

let allTheTitles=document.getElementsByClassName("title");
console.log(allTheTitles);

let firstTitle=document.getElementById("first-title");
console.log(firstTitle);
let secondTitle=document.getElementById("second-title");
console.log(secondTitle);
let thirdTitle=document.getElementById("second-title");
console.log(thirdTitle);

firstTitle.style.color="red";
secondTitle.style.color="purple ";
thirdTitle.style.color="yellow";
firstTitle.style.fontSize="70px";