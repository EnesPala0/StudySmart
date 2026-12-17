import { useState, useRef } from "react";
import { Plus } from "lucide-react";
import "./MyCourses.css";

function MyCourses() {

  const modalRef = useRef(null);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [courseForm, setCourseForm] = useState({
    name: "",
    examDate: "",
    difficulty: "3",
    knowledge: "3"
});

  const [courses, setCourses] = useState([
    {
        id: 1,
        name: "Data Structures & Algorithms",
        examDate: "2026-12-18",
        difficulty: 4,
        knowledge: 3
    },
    {
        id: 2,
        name: "Computer Architecture",
        examDate: "2026-12-21",
        difficulty: 5,
        knowledge: 2
    },
    {
        id: 3,
        name: "Operating Systems",
        examDate: "2026-12-23",
        difficulty: 4,
        knowledge: 3
    },
    {
        id: 4,
        name: "Discrete Mathematics",
        examDate: "2026-12-26",
        difficulty: 3,
        knowledge: 4
    },
    {
        id: 5,
        name: "Database Systems",
        examDate: "2026-12-29",
        difficulty: 2,
        knowledge: 4
    }
]);

  function formatDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}

  function handleDelete(id) {

    const confirmed = window.confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmed) {
        return;
    }

    setCourses((prevCourses) =>
        prevCourses.filter((course) => course.id !== id)
    );
}

  function openCourseModal() {
    setEditingCourseId(null);

    setCourseForm({
        name: "",
        examDate: "",
        difficulty: "3",
        knowledge: "3"
    });

    modalRef.current.showModal();
}
function openEditModal(course) {
    setEditingCourseId(course.id);

    setCourseForm({
        name: course.name,
        examDate: course.examDate,
        difficulty: String(course.difficulty),
        knowledge: String(course.knowledge)
    });

    modalRef.current.showModal();
}

function closeCourseModal() {
    modalRef.current.close();
}
function handleFormChange(e) {
    const { name, value } = e.target;

    setCourseForm((prevForm) => ({
        ...prevForm,
        [name]: value
    }));
}
function handleSaveCourse(e) {
    e.preventDefault();

    if (courseForm.name.trim() === "") {
        alert("Please enter a course name.");
        return;
    }

    const courseData = {
        name: courseForm.name.trim(),
        examDate: courseForm.examDate,
        difficulty: Number(courseForm.difficulty),
        knowledge: Number(courseForm.knowledge)
    };

    if (editingCourseId !== null) {

        setCourses((prevCourses) =>
            prevCourses.map((course) =>
                course.id === editingCourseId
                    ? { ...course, ...courseData }
                    : course
            )
        );

    } else {

        const newCourse = {
            id: crypto.randomUUID(),
            ...courseData
        };

        setCourses((prevCourses) => [
            ...prevCourses,
            newCourse
        ]);
    }

    closeCourseModal();
}
    return (
        <div className="courses-page">

            <div className="courses-header">

                <div>
                    <h1>My Courses</h1>
                    <p>
                        Manage your exam dates, difficulty ratings,
                        and current knowledge levels.
                    </p>
                </div>

                <button
                    type="button"
                    className="add-course-button"
                    onClick={openCourseModal}
              >
                    <Plus size={18} />
                    Add Course
                </button>

            </div>

<div className="courses-table-container">

    <table className="courses-table">

        <thead>
            <tr>
                <th>Course Name</th>
                <th>Exam Date</th>
                <th>Difficulty (1-5)</th>
                <th>Knowledge (1-5)</th>
                <th>Actions</th>
            </tr>
        </thead>

        <tbody>

            {courses.map((course) => (
                <tr key={course.id}>

                    <td>{course.name}</td>

                    <td>{formatDate(course.examDate)}</td>

                    <td>{course.difficulty} / 5</td>

                    <td>{course.knowledge} / 5</td>

                    <td className="course-actions">

                        <button 
                            type="button" 
                            className="edit-button" 
                            onClick={() => openEditModal(course)}
                        >
                            Edit
                        </button>

                        <button 
                            type="button" 
                            className="delete-button" 
                            onClick={() => handleDelete(course.id)}
                        >
                            Delete
                        </button>

                    </td>

                </tr>
            ))}
            {courses.length === 0 && (
                <tr>
                    <td colSpan={5} className="courses-empty">
                        No courses added yet.
                    </td>
                </tr>
            )}

        </tbody>

    </table>

</div>
        <dialog ref={modalRef} className="course-modal">

    <h2>
        {editingCourseId !== null ? "Edit Course" : "Add Course"}
    </h2>

    <form onSubmit={handleSaveCourse}>

        <div className="course-form-group">
            <label htmlFor="courseName">Course Name</label>

            <input
                type="text"
                id="courseName"
                name="name"
                placeholder="Enter course name"
                value={courseForm.name}
                onChange={handleFormChange}
                required
            />
        </div>

        <div className="course-form-group">
            <label htmlFor="examDate">Exam Date</label>

            <input
                type="date"
                id="examDate"
                name="examDate"
                value={courseForm.examDate}
                onChange={handleFormChange}
                required
            />
        </div>

        <div className="course-form-group">
            <label htmlFor="difficulty">Difficulty (1-5)</label>

            <select 
                id="difficulty" 
                name="difficulty" 
                value={courseForm.difficulty} 
                onChange={handleFormChange}
            >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
        </div>

        <div className="course-form-group">
            <label htmlFor="knowledge">Knowledge (1-5)</label>

            <select 
                id="knowledge" 
                name="knowledge" 
                value={courseForm.knowledge} 
                onChange={handleFormChange}
            >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>
        </div>

        <div className="modal-actions">

            <button
                type="button"
                onClick={closeCourseModal}
                className="cancel-button"
            >
                Cancel
            </button>

            <button type="submit" className="save-course-button">
                {editingCourseId !== null ? "Save Changes" : "Add Course"}
            </button>

        </div>

    </form>

</dialog>

        </div>
    );
}

export default MyCourses;