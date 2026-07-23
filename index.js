for(var i=0;i<document.querySelectorAll(".drum").length;i++){
    document.querySelectorAll(".drum")[i].addEventListener("click",function(){
        var buttoninnerhtml= this.innerHTML;
        sound(buttoninnerhtml);
    });
}
document.addEventListener("keydown",function(event){
    sound(event.key);
    document.querySelector("."+event.key).classList.add("pressed");
    setTimeout(() => {
        document.querySelector("."+event.key).classList.remove("pressed");
    },100);
});
function sound(key){
     switch(key){
            case "w":
            var soundw=new Audio("./sounds/tom-1.mp3");
            soundw.play();
            break;
            case "a":
            var sounda=new Audio("./sounds/tom-2.mp3");
            sounda.play();
            break;
            case "s":
            var sounds=new Audio("./sounds/tom-3.mp3");
            sounds.play();
            break;
            case "d":
            var soundd=new Audio("./sounds/tom-4.mp3");
            soundd.play();
            break;
            case "j":
            var soundj=new Audio("./sounds/crash.mp3");
            soundj.play();
            break;
            case "k":
            var soundk=new Audio("./sounds/snare.mp3");
            soundk.play();
            break;
            case "l":
            var soundl=new Audio("./sounds/kick-bass.mp3");
            soundl.play();
            break;
        }
}
