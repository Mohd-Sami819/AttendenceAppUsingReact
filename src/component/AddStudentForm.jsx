import { useEffect, useState } from "react";

export default function AddStudentForm({onAdd,onUpdate,editStudent}){
    const[name,setName] = useState('');
    const[status,setStatus] = useState('Present');

    useEffect(()=>{
        if (editStudent) {            
            setName(editStudent.name);
            setStatus(editStudent.status);
        } else{
            setName('');
            setStatus('Present');
        }
    },[editStudent]);

function handleSubmit(e){
    e.preventDefault();
    if (name.trim()==''){
      return;
    }
    const today = new Date();
  const date = today.toISOString().split('T')[0];
   const day = today.toLocaleDateString('en-US',{weekday:'long'});
  const studentObj={
id:editStudent ? editStudent.id:Date.now(),
name,
status,
present: status === 'present',
date,
day,
};
if (editStudent){
  onUpdate(studentObj);
}
else{
  onAdd(studentObj);
}
setName('')
setStatus('present');
}
return(
  <form onSubmit={handleSubmit} className="login-form">
    <input type="text" value={name} onChange={e => setName(e.target.value)}
    placeholder="Student Name"/>
    <select value={status} onChange={e=>setStatus(e.target.value)}>
      <option>Present</option>
      <option>Absent</option>
      <option>Leave</option>
    </select>
    <button type="submit">{editStudent? 'Update Student': 'Add Student'}
    </button>
  </form>
)
}
