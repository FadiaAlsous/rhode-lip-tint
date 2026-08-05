let MainImg=document.querySelector("#MainImg");
let body=document.querySelector("body");

 function ChangeMainImg(Img){
MainImg.src=Img;
switch (Img){
    case "rhode-raspberry.png":
        body.style.background="linear-gradient(145deg, #FDF0F2 0%, #F8DCE4 100%)";
        break;
    case "rhode-jelly-bean.png":
        body.style.background="linear-gradient(145deg, #FFF5F7 0%, #FFE4EC 100%)";
        break;
    case "rhode-ribbon.png":
        body.style.background="linear-gradient(145deg, #FBF5F0 0%, #F5EAE0 100%)";
        break;
    case "rhode-salty-tan.png":
        body.style.background="linear-gradient(145deg, #F5EDE8 0%, #EADDD4 100%)";
        break;
    case "rhode-toast.png":
        body.style.background="linear-gradient(145deg, #F0E6DC 0%, #E4D5C6 100%)";
        break;
    case "rhode-pbj.png":
        body.style.background="linear-gradient(145deg, #F0E4E6 0%, #E4D0D4 100%)";
        break;
    case "rhode-espresso.png":
        body.style.background="linear-gradient(145deg, #ECE4DC 0%, #DCCCC0 100%)";
        break;
}
}