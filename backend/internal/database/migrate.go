package database

import (
	"github.com/EnesPala0/StudySmart/backend/internal/models"
	"gorm.io/gorm"
)

// database tablolarını modellere göre oluşturur ve düzenler. Eğer tablolar zaten varsa, mevcut tabloları değiştirmez.
func Migrate(db *gorm.DB) error {
	return db.AutoMigrate(&models.User{})
}
