function helper(ans) {
    if (ans<0){
        document.getElementById("output").style.color="red";
    }
    else{
        document.getElementById("output").style.color="black";
    }
}

function doAdd() {
    let first=document.getElementById("first").value;
    let second=document.getElementById("second").value;
    let ans=Number(first)+Number(second);
    document.getElementById("output").innerHTML=String(ans);
}

function doSubtract() {
    let first=document.getElementById("first").value;
    let second=document.getElementById("second").value;
    let ans=Number(first)-Number(second);
    helper(ans);
    document.getElementById("output").innerHTML=String(ans);
}

function doMultiply() {
    let first=document.getElementById("first").value;
    let second=document.getElementById("second").value;
    let ans=Number(first)*Number(second);
    helper(ans);
    document.getElementById("output").innerHTML=String(ans);
}

function doDivide() {
    let first=document.getElementById("first").value;
    let second=document.getElementById("second").value;
    let ans=Number(first)/Number(second);
    helper(ans);
    document.getElementById("output").innerHTML=String(ans);
}

function doPower() {
    let first=document.getElementById("first").value;
    let second=document.getElementById("second").value;
    let result=1;
    for (let i=0;i<second;i++) {
        result*=first;
    }
    let ans=result;
    helper(ans);
    document.getElementById("output").innerHTML=String(ans);
}

function doClear() {
    document.getElementById("first").value="";
    document.getElementById("second").value="";
    document.getElementById("output").innerHTML="";
    document.getElementById("output").style.color="black";
}
