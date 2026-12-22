package handlers

import (
	"errors"
	"time"

	"github.com/EnesPala0/StudySmart/backend/internal/services"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type GeneratePlanRequest struct {
	Date         string `json:"date" binding:"required,datetime=2006-01-02"`
	TotalMinutes int    `json:"total_minutes" binding:"required,min=1,max=1440"`
}

type PlannerHandler struct {
	db *gorm.DB
}

func NewPlannerHandler(db *gorm.DB) *PlannerHandler {
	return &PlannerHandler{db: db}
}

func (h *PlannerHandler) GenerateStudyPlan(c *gin.Context) {
	userID, exists := c.Get("userID")
	id, ok := userID.(uint)

	if !exists || !ok || id == 0 {
		c.JSON(401, gin.H{"error": "Unauthorized"})
		return
	}

	var req GeneratePlanRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"error": "Invalid study plan data"})
		return
	}

	planDate, err := time.Parse("2006-01-02", req.Date)
	if err != nil {
		c.JSON(400, gin.H{"error": "Invalid plan date format"})
		return
	}

	plan, err := services.GenerateStudyPlan(
		h.db,
		id,
		planDate,
		req.TotalMinutes,
	)

	if err != nil {
		if errors.Is(err, services.ErrInvalidDailyMinutes) ||
			errors.Is(err, services.ErrNoCourses) ||
			errors.Is(err, services.ErrNoEligibleCourses) {
			c.JSON(400, gin.H{"error": err.Error()})
			return
		}

		if errors.Is(err, services.ErrPlanAlreadyExists) {
			c.JSON(409, gin.H{"error": err.Error()})
			return
		}

		c.JSON(500, gin.H{"error": "Internal server error"})
		return
	}

	c.JSON(201, plan)
}
