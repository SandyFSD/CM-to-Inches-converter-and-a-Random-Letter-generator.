function convert(){
    let cmvalue=Number(document.getElementById("input").value);
let inchval=cmvalue/2.54;
let result=document.getElementById("result");
result.innerHTML="RESULT: "+inchval.toFixed(2) + " inches";
}

function showRandomLetter(){
    let txt=document.getElementById("inputText").value;
let randomIndex=Math.floor(Math.random()*txt.length);
let letter=txt[randomIndex];
let news=document.getElementById("result2");
news.innerHTML="RESULT: "+letter;
}





