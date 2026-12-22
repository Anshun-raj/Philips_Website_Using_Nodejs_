function BtnText()
{
    let x=document.querySelector('.btn');
    let i=document.getElementById("data");

    if(x.innerText=="Know More")
    {
        x.innerHTML="Know Less";
        i.style.display="block";
    }
    else
    {
        x.innerHTML="Know More";
        i.style.display="none";

    }
}