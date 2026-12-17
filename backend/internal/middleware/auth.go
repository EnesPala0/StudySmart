package middleware

import (
	"strings"

	"github.com/EnesPala0/StudySmart/backend/internal/services"
	"github.com/gin-gonic/gin"
)

func AuthMiddleware(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	if authHeader == "" {
		c.AbortWithStatusJSON(401, gin.H{"error": "Authorization header is required"})
		return
	}

	parts := strings.Fields(authHeader)
	if len(parts) != 2 || !strings.EqualFold(parts[0], "Bearer") {
		c.AbortWithStatusJSON(401, gin.H{
			"error": "Invalid authorization format",
		})
		return
	}

	tokenString := parts[1]
	userID, err := services.ValidateToken(tokenString)
	if err != nil {
		c.AbortWithStatusJSON(401, gin.H{
			"error": "Invalid or expired token",
		})
		return
	}

	c.Set("userID", userID)
	c.Next()
}
