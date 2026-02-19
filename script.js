const prev = document.getElementById("prev");
const curr = document.getElementById("curr");
const keys = document.querySelector(".keys");

let a = "";
let b = "";
let op = null;

function reset(){
  a = "";
  b = "";
  op = null;
  prev.innerText = "";
  curr.innerText = "0";
}

function appendNumber(n){
  if(op === null){
    if(n==="." && a.includes(".")) return;
    a += n;
    curr.innerText = a;
  } else {
    if(n==="." && b.includes(".")) return;
    b += n;
    curr.innerText = b;
  }
  paintPrev();
}

function setOperator(o){
  if(a === "") return;
  if(b !== "") calculate();
  op = o;
  paintPrev();
}

function calculate(){
  if(a==="" || b==="" || op===null) return;

  const x = Number(a);
  const y = Number(b);
  let r;

  switch(op){
    case "+": r = x + y; break;
    case "-": r = x - y; break;
    case "*": r = x * y; break;
    case "/": r = y===0 ? "ERR" : x / y; break;
  }

  prev.innerText = `${a} ${op} ${b} =`;
  curr.innerText = r;

  a = (r==="ERR") ? "" : String(r);
  b = "";
  op = null;
}

function backspace(){
  if(op === null){
    a = a.slice(0,-1);
    curr.innerText = a || "0";
  } else {
    b = b.slice(0,-1);
    curr.innerText = b || "0";
  }
  paintPrev();
}

function paintPrev(){
  if(op===null) prev.innerText = a;
  else prev.innerText = `${a} ${op} ${b}`;
}

keys.addEventListener("click", e=>{
  const btn = e.target.closest("button");
  if(!btn) return;

  if(btn.classList.contains("num")){
    appendNumber(btn.innerText);
    return;
  }

  if(btn.dataset.action==="clear"){ reset(); return; }
  if(btn.dataset.action==="delete"){ backspace(); return; }
  if(btn.dataset.action==="equals"){ calculate(); return; }

  if(btn.classList.contains("op")){
    setOperator(btn.dataset.op);
  }
});

reset();
