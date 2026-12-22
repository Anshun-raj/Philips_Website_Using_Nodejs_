function getData()
{
    let x=document.querySelector('.btn1');
    let i=document.getElementById("txt1");

     if(x.innerText=="Read More")
    {
        x.innerHTML="Read Less";
        i.style.display="block";
    }
    else
    {
        x.innerHTML="Read More";
        i.style.display="none";

    }
}