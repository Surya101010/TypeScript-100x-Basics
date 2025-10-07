function a(){
    console.log("hello");
}
function delay(fn : ()=> void){
    setTimeout(fn,2000);
}
delay(a);