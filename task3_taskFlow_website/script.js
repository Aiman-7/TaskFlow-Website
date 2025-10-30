let menuIcon = document.querySelector("#menu_icon");
let menuList = document.querySelector("#menu_list");
menuList.style.height = "0px";

function toggleMenu() {
    if(menuList.style.height == "0px"){
        menuList.style.height = "375px";
        menuIcon.setAttribute("title", "close menu");
    }
    else{
        menuList.style.height = "0px";
        menuIcon.setAttribute("title", "open menu");
    }
}