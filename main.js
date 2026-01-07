/**** CHAPTER 7 – OBJECTS ****/
let output = document.getElementById("objectOutput");
let person = {
  name: "Ali",
  age: 25,
  city: "Mogadishu",
  greet: function(){return "Hello "+this.name;}
};
output.innerHTML += "<b>Object Literal:</b><br>";
output.innerHTML += "Name: "+person.name+"<br>";
output.innerHTML += "Age: "+person.age+"<br>";
output.innerHTML += "City: "+person.city+"<br>";
output.innerHTML += person.greet()+"<br><br>";
person.age = 30;
output.innerHTML += "<b>Modified Age:</b> "+person.age+"<br>";
person.phone="0612345678";
output.innerHTML += "<b>Added Phone:</b> "+person.phone+"<br>";

function Student(name, age, major){
  this.name=name;
  this.age=age;
  this.major=major;
}
let s1 = new Student("Hodan",22,"CS");
let s2 = new Student("Mohamed",23,"IT");
output.innerHTML += "<br><b>Constructor Function Objects:</b><br>";
output.innerHTML += s1.name+" - "+s1.age+" - "+s1.major+"<br>";
output.innerHTML += s2.name+" - "+s2.age+" - "+s2.major+"<br>";

class Car{constructor(brand,year){this.brand=brand;this.year=year;}}
let car1 = new Car("Torota",2022);
let car2 = new Car("Honda",2021);
output.innerHTML += "<br><b>Class Objects:</b><br>";
output.innerHTML += car1.brand+" - "+car1.year+"<br>";
output.innerHTML += car2.brand+" - "+car2.year+"<br>";

let studentsArr = [{name:"Ali",age:20,major:"IT"},{name:"Hodan",age:22,major:"CS"}];
output.innerHTML += "<br><b>Array of Objects:</b><br>";
studentsArr.forEach(stu=>{output.innerHTML += stu.name+" - "+stu.age+" - "+stu.major+"<br>";});

/**** CHAPTER 8 – DOM ****/
document.getElementById("title").style.color="blue";
let texts = document.getElementsByClassName("text");
texts[0].style.color="red";
texts[1].style.fontWeight="bold";
let box = document.querySelector(".box");
box.addEventListener("mouseover",()=>{box.style.background="green";});
box.addEventListener("mouseout",()=>{box.style.background="red";});
let listItems = document.querySelectorAll("#list li");
listItems.forEach(li=>li.style.color="yellow");

/**** CHAPTER 9 – EVENTS ****/
document.getElementById("btn1").addEventListener("click",()=>alert("Clicked"));
document.getElementById("btn2").addEventListener("dblclick",()=>alert("Double Clicked"));
document.getElementById("focus").addEventListener("focus",function(){this.style.background="yellow";});
document.getElementById("blurInput").addEventListener("blur",function(){this.style.background="white";});
document.getElementById("form").addEventListener("submit",function(e){e.preventDefault();alert("Form Submitted");});
document.getElementById("select").addEventListener("change",()=>alert("Value Changed"));
window.addEventListener("load",()=>console.log("Page Loaded"));
window.addEventListener("resize",()=>console.log("Window Resized"));
document.getElementById("list").addEventListener("click",function(e){alert(e.target.textContent);})