function showtime(){
    var now= new Date();
    var time = now.toLocaleTimeString();
    document.getElementById("clock").innerHTML = time;
}
setInterval(showtime,1000);    
function zoomout(){
    document.body.style.zoom='200%';
}
function zoomin(){
    document.body.style.zoom='100%';
}
function gosearch(){
    var searchword= document.getElementById('btn-search').value;
    if (searchword=="") {
        alert("Enter Search Word..!");
    }
    else{
        window.location="https://www.google.com/search?q="+searchword
    }
}
function sendRequest(){

let name = document.querySelector('input[type="text"]').value;
let email = document.querySelector('input[type="email"]').value;
let phone = document.querySelector('input[type="tel"]').value;

if(name === "" || phone === ""){
alert("الرجاء إدخال الاسم ورقم الهاتف");
return;
}
alert("تم إرسال طلب الحزمة المخصصة بنجاح 🐾");
}
function checkLogin(){
    var email = document.getElementById("loginEmail").value;
    var pass = document.getElementById("loginpass").value;

    if (email===""|| pass===""){
        alert("يرجى ملئ الحقول");
        return;
    }
    if (pass.length <8){
        alert("كلمة المرور ضعيقة! يجب أن تكون 8 خانات على الأقل")
    }
    else if(email=="admin@lovingHomes.com"){
        alert("مرحبا بك مجددا في الفندق")
    }
    else{
        alert("خطأ في البريد الإلكتروني")
    }
}