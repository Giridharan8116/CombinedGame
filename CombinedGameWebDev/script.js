/* Hangman game */
if (document.body.id === "hangmanPage") {
let fruits = [
"APPLE","BANANA","MANGO","ORANGE","GUAVA",
"PAPAYA","PINEAPPLE","WATERMELON",
"GRAPES","STRAWBERRY","POMEGRANATE"
];
let currentPlayer = 1;
let word1="", word2="";
let word="";
let selected="";
let count=0;
let result = {
    1:{win:false},
    2:{win:false}
};
function randomWord(){
    return fruits[Math.floor(Math.random()*fruits.length)];
}
function startRound(){
if(currentPlayer===1){
    word1=randomWord();
    word=word1;
}else{
    do{ word2=randomWord(); }
    while(word2===word1);
    word=word2;
}
selected="";
count=0;
document.getElementById("man").src="pic0.png";
document.getElementById("turn").innerText="Player "+currentPlayer+" Turn";
createLetters();
updateWord();
}
function createLetters(){
let div=document.getElementById("letters");
div.innerHTML="";
for(let i=65;i<=90;i++){
let b=document.createElement("button");
b.innerText=String.fromCharCode(i);
b.onclick=()=>guess(b.innerText,b);
div.appendChild(b);
}
}
function guess(letter,btn){
btn.disabled=true;
if(word.includes(letter)){
    selected+=letter;
}else{
    count++;
    document.getElementById("man").src="pic"+count+".png";
    if(count===6){
        finishPlayer(false);
        return;
    }
}
if(checkWin()) finishPlayer(true);
}
function updateWord(){
let display="";
for(let c of word){
    display+=selected.includes(c)?c+" ":"_ ";
}
document.getElementById("word").innerText=display;
}
function checkWin(){
for(let c of word){
if(!selected.includes(c)){
    updateWord();
    return false;
}
}
updateWord();
return true;
}
function finishPlayer(won){
result[currentPlayer].win=won;
if(currentPlayer===1){
    alert("Player 1 finished. Player 2 turn.");
    currentPlayer=2;
    startRound();
}else{
    decideWinner();
}
}
function decideWinner(){
let winner;
if(result[1].win && !result[2].win)     winner=1;
else if(result[2].win && !result[1].win)    winner=2;
else    winner=0;
if(winner===0)
    alert("Hangman is a draw!");
else
    alert("Player "+winner+" won the first part of the game");
localStorage.setItem("hangmanWinner",winner);
window.location.href="index2.html";
}
startRound();
}
/* Snake and ladder game */
if (document.body.id === "snakePage") {
const board=document.getElementById("board");
let p1=0,p2=0;
let turn=1;
let hangmanWinner=
parseInt(localStorage.getItem("hangmanWinner"));
const moves={
1:38,4:14,9:31,21:42,28:84,
51:67,72:91,80:99,
17:7,62:19,54:34,64:60,
87:36,93:73,95:75,98:79
};
function coords(n){
let s=board.clientWidth/10;
let r=Math.floor((n-1)/10);
let c=(n-1)%10;
if(r%2)c=9-c;
return{
x:c*s+s/2-11,
y:board.clientWidth-
((r+1)*s)+s/2-11
};
}
function move(id,pos){
if(pos===0){
document.getElementById(id).style.left="-40px";
document.getElementById(id).style.top="-40px";
return;
}
let p=coords(pos);
document.getElementById(id).style.left=p.x+"px";
document.getElementById(id).style.top=p.y+"px";
}
window.rollDice=function(){
let dice=
Math.floor(Math.random()*6)+1;
if(turn===1){
document.getElementById("d1").innerText=dice;
if(p1+dice<=100)    p1+=dice;
if(moves[p1])     p1=moves[p1];
move("p1",p1);
document.getElementById("pos1").innerText=p1;
if(p1===100)    return finish(1);
turn=2;
}else{
document.getElementById("d2").innerText=dice;
if(p2+dice<=100)    p2+=dice;
if(moves[p2])   p2=moves[p2];
move("p2",p2);
document.getElementById("pos2").innerText=p2;
if(p2===100)    return finish(2);
turn=1;
}
};
function finish(winner){
if(hangmanWinner===0){
alert("Snake winner: Player "+winner);
return;
}
if(winner===hangmanWinner)
    alert("Player "+winner+" won!");
else
    alert("Draw");
}
window.onload=()=>{
    move("p1",p1);
    move("p2",p2);
};
}
