function vote(){
    var name=document.getElementById("name").value;
    var age=document.getElementById("Age").value;
    var res=document.getElementById("Res");
    if(age>=18){
        res.innerHTML="You are eligible";
     } else{
        res.innerHTML="You are not eligible";
    }
}