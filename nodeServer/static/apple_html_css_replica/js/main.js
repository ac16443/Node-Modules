// $(function () {
//   console.log("Page is ready!");
// });
// the classic way
$(document).ready(function () {
  console.log("Page is ready!");
});


//Q1
/*Select $('')
Print the element
Print the content */

$('#sample1')
console.log($('#sample1'));
console.log($("#sample1").text())

//Q2
//select
console.log("2.1=> ", $('#techCompanies'));
console.log("2.2=> ", $('#techCompanies li').length);//10
console.log("2.3=> ", $('#techCompanies .red'));
console.log("2.3=> ", $('#techCompanies .red').length);
//Manipulate
 $('#techCompanies').append($("<li>").text("Facebook").addClass("blue"));

console.log("4, 5,6 > ", $('#techCompanies li'));
//option 2
$("<li>", { text:"Facebook", class: 'blue'}).insertBefore("#techCompanies li:contains('Microsoft')")
let list = $('#techCompanies li');
console.log(list.each(function(index){
console.log(index, $(this).text());

}));
//console.log(list.length);

let blue = $('#techCompanies .blue');
console.log("2.7", blue.length);
$("#blueCompanies").append(`<p> Total Blue Companies: <strong>${blue.length}</strong></p>`);

let uList = $('<ul>')
blue.each(function(index){
 console.log(index + " : " + $(this).text());
  let blues = $(this).text().trim();
 $("<li>").text(`${index + 1} : ${blues}`).appendTo(uList).css({ 'border-bottom': '1px dotted gray', "width": '150px'})

});
$('#blueCompanies').append(uList);


//Q3
$("form").on('submit', (e)=>{
    e.preventDefault();
let val1 = $('#in1').val().trim();
let val2 = $('#in2').val().trim();
//console.log(typeof val1, typeof val2);
let num1 =Number(val1);
let num2 = Number(val2);
let msg =$("<p>").text("Please enter a number").css({color:'salmon', border:'1px dotted red', width:'200px'})
console.log(num1, num2);
if(val1 === "" || val2 === "" || !Number.isInteger(num1) || !Number.isInteger(num2)){
 $('#fr').after(msg);

return

}
 msg.css({color:'', border:''});
let result =  num1 + num2; 
let avg = result / 2;
console.log(result, avg)
$("#davg").text(avg);
$('#dsum').text(result);

})
/* Hi Fire, I adde  some more shared checklists. Please check them. most task I created last friday was "personal",  sorry for the inconvenient. so I added few shared Tasks please flip them into green! if you notice more tasks under my name or Lawgaw's, don't worry its nothing but duplicated tasks. */
 //Q4
/* attribute:novalidate
 attribute:required complete
*/
/*
$('#forF').attr('required', true);
$('#forL').attr('required', true);
$('#email').attr('required', true);// should use removeAttr()
*/
//$('#forF').prop('required', true);// set live attr
//$('#forF').prop('required', false);// remove live attr

function showError(input, msg){
let errorMsg = $("<small>").attr("id",'errorId').addClass('field-error').text('Value required').css({display:"block", color:"red"});
input.after(errorMsg)
}
 let handelValues = (e) =>{
    e.preventDefault();

let nameInput =$('#forF');
let lastNInput =$('#forL');
let email = $('#email');

let name = $('#forF').val().trim();
let lastN = $('#forL').val().trim();
let emailVal= email.val().trim();

$('#user','.field-error').remove();
$('.err').text(" ");

let isError = false;
if(!name){
let msg = "First Name is required."
showError(nameInput);
isError = true;
}
 
if(!lastN){
showError(lastNInput );
isError = true;
}

if(!emailVal){
showError(email, "Email address is required.");
isError = true;
}else if(email[0].validity.typeMismatch){
  showError(email, "Valid Email address is required.");
isError = true;
}
 if (isError) {
    $(".err").text("Please fix the fields marked below.").css('color', 'red');
    return;
  } 

$('.result').text(`First Name: ${name}, Last Name:  ${lastN}, Email: ${emailVal} `).css({color:'green', 'font-size' :'18px'}).show();
$('#user').hide();
$('#show-form').show();
 }



$("#user").on('submit', handelValues)
$('#show-form').on("click", ()=>{
$('.result').hide();
//$('#user').val().clear();
$('#user').show();
$(this).hide();
$("#forF").trigger("focus");

});