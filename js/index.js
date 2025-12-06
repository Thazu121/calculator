function calculateGrade() {
let sub1= Number(prompt("Enter Marks for English:"))
let sub2=Number(prompt("Enter Marks for Mathematics;"))
let sub3 =Number(prompt("Enter Marks for Science:"))
let sub4 =Number(prompt("Enter Marks for Hindi:"))
let sub5 =Number(prompt("Enter Marks for Social Science:"))

let total= sub1+sub2+sub3+sub4+sub5
let average = total/5
 let grade
 
 if(average >= 90){
    grade="A+"
 }
 else if(average>=80 && average<=89){
    grade="A"
 }
 else if(average>=70 && average <=79){
    grade="B"
 }
 else if(average>=60 && average <=69){
    grade="c"
 }
  else if(average>=50 && average <=59){

grade="D"
  }
  else{
    grade="F"
  }

alert(
    " RESULT\n" +
    "-------------------------\n" +
    " Total Marks: " + total + 
    "\n Average: " + average +
    "\n Grade: "  + grade
)


}
