package database

import (
	"github.com/EnesPala0/StudySmart/backend/internal/models"
	"gorm.io/gorm"
)

// database tablolarını modellere göre oluşturur ve günceller.
func Migrate(db *gorm.DB) error {
	return db.AutoMigrate(
		&models.User{},
		&models.Course{},
		&models.StudyPlan{},
		&models.StudySession{},
	)
}
