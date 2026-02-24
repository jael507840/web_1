/* ===== PRIMER BIMESTRE ===== */
function suma(){ calc((a,b)=>a+b); }
function resta(){ calc((a,b)=>a-b); }
function mult(){ calc((a,b)=>a*b); }
function div(){ calc((a,b)=>a/b); }

function calc(op){
 let a=Number(document.getElementById("a").value);
 let b=Number(document.getElementById("b").value);
 document.getElementById("r").innerText=op(a,b);
}

/* ===== SEGUNDO BIMESTRE ===== */
function pares(){
 let n=document.getElementById("n").value;
 let r="";
 for(let i=2;i<=n;i+=2) r+=i+" ";
 document.getElementById("res").innerText=r;
}

function impares(){
 let n=document.getElementById("n2").value;
 let r="";
 for(let i=1;i<=n;i+=2) r+=i+" ";
 document.getElementById("res2").innerText=r;
}

function multiplos(){
 let n=document.getElementById("n3").value;
 let r="";
 for(let i=3;i<=n;i+=3) r+=i+" ";
 document.getElementById("res3").innerText=r;
}

function fibonacci(){
 let n=document.getElementById("n4").value;
 let a=0,b=1,r="0 1 ";
 for(let i=2;i<n;i++){
   let c=a+b;
   r+=c+" ";
   a=b; b=c;
 }
 document.getElementById("res4").innerText=r;
}

/* ===== TERCER BIMESTRE ===== */
let lista=[];

function agregar(){
 let x=document.getElementById("dato").value;
 lista.push(x);
 document.getElementById("l").innerText=lista.join(", ");
}

function eliminar(){
 lista.pop();
 document.getElementById("l2").innerText=lista.join(", ");
}

function ordenar(){
 lista.sort();
 document.getElementById("l3").innerText=lista.join(", ");
}

function contar(){
 document.getElementById("l4").innerText=lista.length;
}

/* ===== CUARTO BIMESTRE ===== */
function edad(){
 let año=document.getElementById("anio").value;
 document.getElementById("e").innerText=2025-año;
}

function tabla(){
 let n=document.getElementById("t").value;
 let r="";
 for(let i=1;i<=10;i++) r+=n+" x "+i+" = "+(n*i)+"<br>";
 document.getElementById("e2").innerHTML=r;
}

function mayor(){
 let a=Number(document.getElementById("m1").value);
 let b=Number(document.getElementById("m2").value);
 document.getElementById("e3").innerText=Math.max(a,b);
}

function par(){
 let n=document.getElementById("p").value;
 document.getElementById("e4").innerText=(n%2==0)?"Es par":"Es impar";
}