import React from "react";
import AddStudentForm from '../component/AddStudentForm';
import { useLocation } from "react-router-dom";

export default function AddStudent( {onAdd, onUpdate}){
 const location = useLocation();
 const editStudent = location.state?.student || null;

 return(
    <div>
        <h2>
            {editStudent ? 'edit Student Attendence':'Add New Student'}
        </h2>
        <AddStudentForm onAdd={onAdd} onUpdate={onUpdate} editStudent={editStudent}/>h
    </div>
 );
}



