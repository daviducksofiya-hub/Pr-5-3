const constants=[["E",Math.E],["PI",Math.PI],["LN2",Math.LN2],["LN10",Math.LN10],["SQRT2",Math.SQRT2]];
const funcs=[["4²",Math.pow(4,2)],["√4",Math.sqrt(4)],["|-9|",Math.abs(-9)],["sin(π/2)",Math.sin(Math.PI/2)],["max(4,2)",Math.max(4,2)],["random()",Math.random()]];
function out(id,arr){document.getElementById(id).innerHTML=arr.map(([a,b])=>'<li>'+a+': <b>'+b+'</b></li>').join('')}
out('constants',constants);out('functions',funcs);
