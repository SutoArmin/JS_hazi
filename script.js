function letrehoz() 
{

    let ol = document.createElement("ol");
    let elemekSzama = parseInt(document.getElementById("elemek_szam").value);
    let div = document.getElementById("DIV_generalt_lista");

    for (let i = 1; i <= elemekSzama; i++) 
    {
        let li = document.createElement("li");
        let box = document.createElement("div");
        
        box.className = "doboz";

        li.appendChild(box);
        ol.appendChild(li);
    }
    div.appendChild(ol);
}

function szinez() 
{
    
    let nth_first = parseInt(document.getElementById("nth_first").value);
    let nth_n = parseInt(document.getElementById("nth_n").value);
    let div = document.getElementById("DIV_generalt_lista");
    let listak = div.getElementsByTagName("ol");
    let szinezes = document.getElementById("szinek_listaja").value;

    for (let j = 0; j < listak.length; j++) 
    {
        
        let ol = listak[j];
        let elemek = ol.getElementsByTagName("li");

        for (let i = 0; i < elemek.length; i++) 
        {
            let index = i + 1;

            if (index >= nth_first && (index - nth_first) % nth_n === 0) 
            {
                elemek[i].style.backgroundColor = szinezes;
            }
        }
    }
}

function szelektorParamterValtozas(kuldo, mi_valtozott) 
{
    document.getElementById(mi_valtozott).innerHTML = kuldo.value;
}

function szinekTorles() 
{
    let osszes_li = document.getElementsByTagName("li");
    let div = document.getElementById("DIV_generalt_lista");
    let listak = div.getElementsByTagName("ol");

    for (let index = 0; index < osszes_li.length; index++) 
    {
        osszes_li[index].style.backgroundColor = "";
    }

    for (let j = 0; j < listak.length; j++) 
    {
        let elemek = ol.getElementsByTagName("li");
        let ol = listak[j];

        for (let i = 0; i < elemek.length; i++) 
        {
            elemek[i].style.backgroundColor = "";
        }
    }
}