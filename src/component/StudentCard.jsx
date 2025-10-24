export default function StudentCard({student,onDelete,onEdit}){
    return(
        <div className="card">
            <h3>{student.name}</h3>
            <p><strong>Status:</strong>{student.status}</p>
             <p><strong>Date:</strong>{formatDisplay(student.date)}</p>
              <p><strong>Day:</strong>{student.day}</p>
              <div style={{margin: 10}}>
                <button onClick={()=> onEdit(student)} style={{margin: 8}}>Edit</button>
                <button onClick={()=> onDelete(student.id)}>Delete</button>
              </div>
        </div>
    )
}

function formatDisplay(isoDate){
    if(isoDate) return '-';
    const [y,m,d] = isoDate.split('-');
    return `${d}/${m}/${y}`;
}
