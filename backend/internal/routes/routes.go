package routes

import (
	"github.com/EnesPala0/StudySmart/backend/internal/handlers"
	"github.com/gin-gonic/gin"
)

func SetupRoutes(router *gin.Engine) {
	router.GET("/api/health", handlers.HealthCheck)
}
