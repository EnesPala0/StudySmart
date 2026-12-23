package main

import (
	"log"
	"os"

	"github.com/EnesPala0/StudySmart/backend/internal/config"
	"github.com/EnesPala0/StudySmart/backend/internal/database"
	"github.com/EnesPala0/StudySmart/backend/internal/middleware"
	"github.com/EnesPala0/StudySmart/backend/internal/routes"
	"github.com/gin-gonic/gin"
)

func main() {
	config.Load() //environment variables yüklüyoruz .env dosyasından
	db, err := database.Connect()
	if err != nil {
		log.Fatal(err)
	}
	log.Println("Database connected succesfully")

	err = database.Migrate(db) //migrate.go içindeki migrate fonksiyonunu çağırıyoruz
	if err != nil {
		log.Fatal(err)
	}
	log.Println("Database migration completed succesfully")

	router := gin.Default()
	router.Use(middleware.CORSMiddleware())
	routes.SetupRoutes(router, db) //routes.go içindeki SetupRoutes fonksiyonunu çağırıyoruz
	port := os.Getenv("APP_PORT")
	err = router.Run(":" + port)
	if err != nil {
		log.Fatal(err)
	}
}
