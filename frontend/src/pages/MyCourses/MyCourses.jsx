import { formatDate } from "../../utils/formatDate";
import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse
} from "../../services/courseService";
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

  const [courses, setCourses] = useState([]);
const [loadingCourses, setLoadingCourses] = useState(true);
const [coursesError, setCoursesError] = useState("");
const [savingCourse, setSavingCourse] = useState(false);
const [deletingCourseId, setDeletingCourseId] = useState(null);
const [formError, setFormError] = useState("");

useEffect(() => {
    let active = true;

    async function loadCourses() {
        try {
            const data = await getCourses();

            if (active) {
                setCourses(data);
            }
        } catch (error) {
            if (active) {
                setCoursesError(error.message);
            }
        } finally {
            if (active) {
                setLoadingCourses(false);
            }
        }
    }

    loadCourses();

    return () => {
        active = false;
    };
}, []);

  async function handleDelete(id) {
    if (deletingCourseId !== null) {
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmed) {
        return;
    }

    try {
        setDeletingCourseId(id);

        await deleteCourse(id);

        setCourses((prevCourses) =>
            prevCourses.filter((course) => course.id !== id)
        );

    } catch (error) {
        alert(error.message);
    } finally {
        setDeletingCourseId(null);
    }
}

  function openCourseModal() {
    setFormError("");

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
    setFormError("");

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
async function handleSaveCourse(e) {
    e.preventDefault();

    if (savingCourse) {
        return;
    }

    setFormError("");

    if (courseForm.name.trim() === "") {
        setFormError("Please enter a course name.");
        return;
    }

    if (courseForm.name.trim().length > 100) {
        setFormError("Course name must not exceed 100 characters.");
        return;
    }

    const courseData = {
        name: courseForm.name.trim(),
        examDate: courseForm.examDate,
        difficulty: Number(courseForm.difficulty),
        knowledge: Number(courseForm.knowledge)
    };

    try {
        setSavingCourse(true);

        if (editingCourseId !== null) {

            const updatedCourse = await updateCourse(
                editingCourseId,
                courseData
            );

            setCourses((prevCourses) =>
                prevCourses.map((course) =>
                    course.id === editingCourseId
                        ? updatedCourse
                        : course
                )
            );

        } else {

            const newCourse = await createCourse(courseData);

            setCourses((prevCourses) => [
                ...prevCourses,
                newCourse
            ]);
        }

        closeCourseModal();

    } catch (error) {
        setFormError(error.message);
    } finally {
        setSavingCourse(false);
    }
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
            {loadingCourses && (
    <tr>
        <td colSpan={5} className="courses-empty">
            Loading courses...
        </td>
    </tr>
)}

{coursesError && (
    <tr>
        <td colSpan={5} className="courses-empty">
            {coursesError}
        </td>
    </tr>
)}

{!loadingCourses && !coursesError && courses.length === 0 && (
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
        {formError && (
    <p className="course-form-error" role="alert">
        {formError}
    </p>
)}
        <div className="modal-actions">

            <button
                type="button"
                onClick={closeCourseModal}
                className="cancel-button"
                disabled={savingCourse}
            >
                Cancel
            </button>

            <button 
            type="submit" 
            className="save-course-button" 
            disabled={savingCourse}
            >
                {savingCourse 
                ? "Saving..." : 
                editingCourseId !== null
                 ? "Save Changes"
                : "Add Course"}

                
                
            </button>

        </div>

    </form>

</dialog>

        </div>
    );
}

export default MyCourses;