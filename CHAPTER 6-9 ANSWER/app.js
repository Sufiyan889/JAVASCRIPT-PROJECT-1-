// CHAPTER 6-9 //
// ANSWER 1 //
var result_1 = "RESULT:";
var value1 = "The value of a is: 10";
var add1 = "The value of ++a is: 11";
var value2 = "Now The value of a is: 11";
var add2 = "The value of a++ is: 11";
var value3 = "Now The value of a is: 12";
var decrease1 = "The value of --a is: 11";
var value4 = "Now The value of a is: 11";
var decrease2 = "The value of a-- is: 11";
var value5 = "Now The value of a is: 10";
document.write(result_1,"<br>",value1,"<br><br><br>",add1,"<br>",value2,"<br><br><br>",add2,"<br>",value3,"<br><br><br>",decrease1,"<br>",value4,"<br><br><br>",decrease2,"<br>",value5,"<br><br><br>");
// ANSWER 2 //
var a = "A Is= 2";
var b = "B Is= 1";
var result_2 = "Result Is= 3";
document.write(a,"<br>",b,"<br>",result_2,"<br><br><br>");
// ANSWER 3 //
var userName = prompt("ENTER YOUR FULL NAME");
alert("HELLO " + userName)
// ANSWER 5 //
var table = "<h1><b>TABLE OF YOUR NUMBER</b></h1>";
var usernum = +prompt("ENTER ANY NUMBER");
if(usernum==""||usernum=="null"){
   usernum= 5;
}
   document.write(table,"<br><br>",usernum,"*1 = ",usernum*1,"<br>",
    usernum,"*2 = ",usernum*2,"<br>",
    usernum,"*3 = ",usernum*3,"<br>",
    usernum,"*4 = ",usernum*4,"<br>",
    usernum,"*5 = ",usernum*5,"<br>",
    usernum,"*6 = ",usernum*6,"<br>",
    usernum,"*7 = ",usernum*7,"<br>",
    usernum,"*8 = ",usernum*8,"<br>",
    usernum,"*9 = ",usernum*9,"<br>",
    usernum,"*10 = ",usernum*10,"<br><br><br>",
)
