function CallAlert1()
{
    let x=document.getElementById("btn1");
    let l=document.getElementById("txt1").innerText;
    if(x.innerText=="Connect")
    {
        x.innerHTML="Connecting..."
    }
    alert(`Connecting:${l}`)
}

function CallAlert2()
{
    let x=document.getElementById("btn2");
    let m=document.getElementById("txt2").innerText;
    if(x.innerText=="Connect")
    {
        x.innerHTML="Connecting..."
    }
    alert(`Connecting:${m}`)
}

function CallAlert3()
{
    let x=document.getElementById("btn3");
    let l=document.getElementById("txt3").innerText;
    if(x.innerText=="Connect")
    {
        x.innerHTML="Connecting..."
    }
    alert(`Connecting:${l}`)
}