let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");

function add() {
  let result = parseInt(num1.value) + parseInt(num2.value);
  document.getElementById("result").innerHTML = result;
}

let numbers = [5, 10, "bbsc", 20];
console.log(numbers[2]);

let car = {
  make: "Nissan",
  models: "Skyline",
  year: 1989,
  run: function () {
    console.log("The car is running");
  },
};
console.log(car.models);
console.log(car.run());

$(document).ready(()=>{
    let num1 = $("#num1").val();
    let num2 = $("#num2").val();

    $("#btnAdd").click( function(){
        
        let num1 = $("#num1").val();
        let num2 = $("#num2").val();

        let result = parseInt(num1) + parseInt(num2);
        $("#result").html(result);
    });

});
