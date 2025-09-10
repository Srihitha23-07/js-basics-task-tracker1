function showTask(){
    var input=document.getElementById("noteInput");
    var board=document.getElementById("board");
    board.innerText += input.value + "\n";
}

function makeBold() {
  var board = document.getElementById("board");
  board.style.fontWeight = "bold";   // make text bold
  board.style.color = "blue";        // change color (optional)
}

function clearTask(){
  var board=document.getElementById("board");
   board.textContent = "";
}

function tryHtml(){
  var board=document.getElementById("board");
  board.innerHTML="<i>" + board.innerText + "</i>";
}