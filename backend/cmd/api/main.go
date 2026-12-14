package main

import (
	"log"
	"os"

	"github.com/EnesPala0/StudySmart/backend/internal/config"
	"github.com/EnesPala0/StudySmart/backend/internal/database"
	"github.com/EnesPala0/StudySmart/backend/internal/routes"
	"github.com/gin-gonic/gin"
)

func main() {
	config.Load()
	_, err := database.Connect()
	if err != nil {
		log.Fatal(err)
	}
	log.Println("Database connected succesfully")

	router := gin.Default()
	routes.SetupRoutes(router)
	port := os.Getenv("APP_PORT")
	err = router.Run(":" + port)
	if err != nil {
		log.Fatal(err)
	}
}
