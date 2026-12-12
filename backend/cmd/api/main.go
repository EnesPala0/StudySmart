package main

import (
	"log"
	"os"

	"github.com/EnesPala0/StudySmart/backend/internal/config"
	"github.com/EnesPala0/StudySmart/backend/internal/routes"
	"github.com/gin-gonic/gin"
)

func main() {
	config.Load()
	router := gin.Default()
	routes.SetupRoutes(router)
	port := os.Getenv("APP_PORT")
	err := router.Run(":" + port)
	if err != nil {
		log.Fatal(err)
	}
}
