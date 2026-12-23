import { apiRequest } from "./api";
import { getAuthSession } from "./authSession";

function mapCourse(course) {
    return {
        id: course.id,
        name: course.name,
        examDate: course.exam_date.slice(0, 10),
        difficulty: course.difficulty,
        knowledge: course.knowledge_level
    };
}

export async function getCourses() {
    const data = await apiRequest("/courses", {
        token: getAuthSession()?.token
    });

    return data.map(mapCourse);
}
function mapCourseRequest(course) {
    return {
        name: course.name,
        exam_date: course.examDate,
        difficulty: Number(course.difficulty),
        knowledge_level: Number(course.knowledge)
    };
}

export async function createCourse(course) {
    const data = await apiRequest("/courses", {
        method: "POST",
        token: getAuthSession()?.token,
        body: mapCourseRequest(course)
    });

    return mapCourse(data);
}

export async function updateCourse(id, course) {
    const data = await apiRequest(`/courses/${id}`, {
        method: "PUT",
        token: getAuthSession()?.token,
        body: mapCourseRequest(course)
    });

    return mapCourse(data);
}

export function deleteCourse(id) {
    return apiRequest(`/courses/${id}`, {
        method: "DELETE",
        token: getAuthSession()?.token
    });
}