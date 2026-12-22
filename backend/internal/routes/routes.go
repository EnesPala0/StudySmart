package routes

import (
	"github.com/EnesPala0/StudySmart/backend/internal/handlers"
	"github.com/EnesPala0/StudySmart/backend/internal/middleware"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func SetupRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/api/health", handlers.HealthCheck)

	authHandler := handlers.NewAuthHandler(db)

	router.POST("/api/auth/register", authHandler.Register)
	router.POST("/api/auth/login", authHandler.Login)

	protected := router.Group("/api")
	protected.Use(middleware.AuthMiddleware) // Apply authentication middleware to protected routes

	protected.GET("/auth/check", handlers.AuthCheck)

	courseHandler := handlers.NewCourseHandler(db)

	protected.POST("/courses", courseHandler.CreateCourse)
	protected.GET("/courses", courseHandler.GetCourses)
	protected.GET("/courses/:id", courseHandler.GetCourseByID)
	protected.PUT("/courses/:id", courseHandler.UpdateCourse)
	protected.DELETE("/courses/:id", courseHandler.DeleteCourse)

	plannerHandler := handlers.NewPlannerHandler(db)

	protected.POST("/plans/generate", plannerHandler.GenerateStudyPlan)
	protected.GET("/plans", plannerHandler.GetStudyPlans)
	protected.GET("/plans/:id", plannerHandler.GetStudyPlanByID)
	protected.PATCH("/sessions/:id/complete", plannerHandler.CompleteStudySession)

}
