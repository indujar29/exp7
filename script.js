const studentform=document.getElementById('studentForm');
const studentList=document.getElementById('studentList');
const errorDiv=document.getElementById('error');
const students=[];
studentform.addEventListener('submit',function(event){
    event.preventDefault();
    const studentId=document.getElementById('studentId').value;
    const studentName=document.getElementById('studentName').value;

    const studentAge=document.getElementById('studentAge').value;
    try{
        addstudent(studentId,studentName,studentAge);
        displaystudents();
        errorDiv.textcontent='';
    }catch(error){
        errorDiv.textcontent=error.message;
    }
    studentform.reset();
});
function addstudent(id,name,age)
{
    if(!id||!name||!age){
        throw new Error('all fields are requaired');
    }
    if(isNaN(age)||age<=0){
        throw new Error ('age must be positive');
    }
    const studentExist=students.some(student=>student.id===id);
    if(studentExist){
        throw new Error('student already exist');
    }
    const student={
        id,name,age:parseInt(age,10)
    };
    students.push(student);
}
function displaystudents(){students
    studentList.innerHTML='';
    students.forEach(student=>{
        const li=document.createElement('li');
        li.textContent=`ID:${student.id},name:${student.name},Age:${student.age}`;
        studentList.appendChild(li);
    })
}
