package routes

import (
	"github.com/EnesPala0/StudySmart/backend/internal/handlers"
	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

func SetupRoutes(router *gin.Engine, db *gorm.DB) {
	router.GET("/api/health", handlers.HealthCheck)
	authHandler := handlers.NewAuthHandler(db)
	router.POST("/api/auth/register", authHandler.Register)
}
