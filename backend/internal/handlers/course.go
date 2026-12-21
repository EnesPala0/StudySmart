package handlers

import (
	"errors"
	"strconv"
	"time"

	"github.com/EnesPala0/StudySmart/backend/internal/services"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type CourseRequest struct {
	Name           string `json:"name" binding:"required,max=100"`
	ExamDate       string `json:"exam_date" binding:"required,datetime=2006-01-02"`
	Difficulty     int    `json:"difficulty" binding:"required,min=1,max=5"`
	KnowledgeLevel int    `json:"knowledge_level" binding:"required,min=1,max=5"`
}

type CourseHandler struct {
	db *gorm.DB
}

func NewCourseHandler(db *gorm.DB) *CourseHandler {
	return &CourseHandler{db: db}
}

func (h *CourseHandler) CreateCourse(c *gin.Context) {
	var req CourseRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"error": "Invalid course data"})
		return
	}

	examDate, err := time.Parse("2006-01-02", req.ExamDate)
	if err != nil {
		c.JSON(400, gin.H{"error": "Invalid exam date format"})
		return
	}

	userID, exists := c.Get("userID")
	id, ok := userID.(uint)
	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	course, err := services.CreateCourse(
		h.db,
		id,
		req.Name,
		examDate,
		req.Difficulty,
		req.KnowledgeLevel,
	)
	if err != nil {
		if errors.Is(err, services.ErrInvalidCourseName) {
			c.JSON(400, gin.H{"error": err.Error()})
			return
		}
		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}
	c.JSON(201, course)
}

func (h *CourseHandler) GetCourses(c *gin.Context) {
	userID, exists := c.Get("userID")
	id, ok := userID.(uint)
	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	courses, err := services.GetCourses(h.db, id)
	if err != nil {
		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}
	c.JSON(200, courses)
}

func (h *CourseHandler) GetCourseByID(c *gin.Context) {
	userID, exists := c.Get("userID")
	id, ok := userID.(uint)

	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	courseIDParam := c.Param("id")
	courseID, err := strconv.ParseUint(courseIDParam, 10, strconv.IntSize)

	if err != nil || courseID == 0 {
		c.JSON(400, gin.H{"error": "Invalid course ID"})
		return
	}

	course, err := services.GetCourseByID(h.db, id, uint(courseID))
	if err != nil {
		if errors.Is(err, services.ErrCourseNotFound) {
			c.JSON(404, gin.H{"error": err.Error()})
			return
		}
		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}
	c.JSON(200, course)
}

func (h *CourseHandler) UpdateCourse(c *gin.Context) {
	userID, exists := c.Get("userID")
	id, ok := userID.(uint)

	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	courseIDParam := c.Param("id")
	courseID, err := strconv.ParseUint(courseIDParam, 10, strconv.IntSize)
	if err != nil || courseID == 0 {
		c.JSON(400, gin.H{"error": "Invalid course ID"})
		return
	}

	var req CourseRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"error": "Invalid course data"})
		return
	}
	ExamDate, err := time.Parse("2006-01-02", req.ExamDate)
	if err != nil {
		c.JSON(400, gin.H{"error": "Invalid exam date format"})
		return
	}

	course, err := services.UpdateCourse(
		h.db,
		id,
		uint(courseID),
		req.Name,
		ExamDate,
		req.Difficulty,
		req.KnowledgeLevel,
	)
	if err != nil {
		if errors.Is(err, services.ErrInvalidCourseName) {
			c.JSON(400, gin.H{"error": err.Error()})
			return
		}

		if errors.Is(err, services.ErrCourseNotFound) {
			c.JSON(404, gin.H{"error": err.Error()})
			return
		}

		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}

	c.JSON(200, course)
}

func (h *CourseHandler) DeleteCourse(c *gin.Context) {
	userID, exists := c.Get("userID")
	id, ok := userID.(uint)

	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	courseIDParam := c.Param("id")
	courseID, err := strconv.ParseUint(courseIDParam, 10, strconv.IntSize)
	if err != nil || courseID == 0 {
		c.JSON(400, gin.H{"error": "Invalid course ID"})
		return
	}

	err = services.DeleteCourse(h.db, id, uint(courseID))
	if err != nil {
		if errors.Is(err, services.ErrCourseNotFound) {
			c.JSON(404, gin.H{"error": err.Error()})
			return
		}
		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}

	c.JSON(200, gin.H{"message": "Course deleted successfully"})
}
