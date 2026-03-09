let students = JSON.parse(localStorage.getItem("students")) || []

function addStudent(){

let name=document.getElementById("name").value
let roll=document.getElementById("roll").value

students.push({name:name,roll:roll})

localStorage.setItem("students",JSON.stringify(students))

displayStudents()

}

function displayStudents(){

let table=document.getElementById("table")

if(!table) return

table.innerHTML=`
<tr>
<th>Roll</th>
<th>Name</th>
<th>Delete</th>
</tr>
`

students.forEach((s,i)=>{

table.innerHTML+=`
<tr>
<td>${s.roll}</td>
<td>${s.name}</td>
<td><button onclick="deleteStudent(${i})">Delete</button></td>
</tr>
`

})

}

function deleteStudent(i){

students.splice(i,1)

localStorage.setItem("students",JSON.stringify(students))

displayStudents()

}

displayStudents()

/* Attendance */

let today=new Date().toISOString().split("T")[0]

let date=document.getElementById("date")

if(date){
date.value=today
date.min=today
loadAttendance()
}

function loadAttendance(){

let table=document.getElementById("attendanceTable")

if(!table) return

students.forEach(s=>{

table.innerHTML+=`
<tr>
<td>${s.roll}</td>
<td>${s.name}</td>
<td><input type="radio" name="${s.roll}" value="Present"></td>
<td><input type="radio" name="${s.roll}" value="Absent"></td>
</tr>
`

})

}

function exportAttendance(){

let date=document.getElementById("date").value

let csv="Date,Roll,Name,Attendance\n"

students.forEach(s=>{

let status=document.querySelector(`input[name="${s.roll}"]:checked`)

let val=status ? status.value : ""

csv+=date+","+s.roll+","+s.name+","+val+"\n"

})

let blob=new Blob([csv],{type:"text/csv"})
let url=window.URL.createObjectURL(blob)

let a=document.createElement("a")

a.href=url
a.download="attendance.csv"

a.click()

}