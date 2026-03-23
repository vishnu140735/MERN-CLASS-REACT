import Student from "./Student";

function StudentList({ students, toggleAttendance, deleteStudent }) {
    return (
        <div>
            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No students available. Add student.</p>
            ) : (
                students.map((student, index) => (
                    <Student
                        key={index}
                        name={student.name}
                        age={student.age}
                        course={student.course}
                        present={student.present}
                        onToggle={() => toggleAttendance(index)}
                        onDelete={() => deleteStudent(index)}
                    />
                ))
            )}
        </div>
    );
}

export default StudentList;