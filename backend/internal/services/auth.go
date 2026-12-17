package services

import (
	"errors"
	"strings"

	"github.com/EnesPala0/StudySmart/backend/internal/models"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

var ErrEmailAlreadyExists = errors.New("user with this email already exists")
var ErrInvalidCredentials = errors.New("invalid email or password")

// kullanıcının şifresini hasliyoruz
func HashPassword(password string) (string, error) {
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	return string(hashedPassword), err
}

func RegisterUser(db *gorm.DB, name, email, password string) (*models.User, error) {
	var existingUser models.User
	email = strings.ToLower(strings.TrimSpace(email)) // e-posta adresini küçük harfe çeviriyoruz ve boşlukları temizliyoruz
	// Aynı e-posta ile kayıtlı kullanıcı var mı kontrol ediyoruz.
	err := db.Where("email = ?", email).First(&existingUser).Error

	if err == nil {
		return nil, ErrEmailAlreadyExists
	}

	if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	hashedPassword, err := HashPassword(password)
	if err != nil {
		return nil, err
	}

	user := models.User{
		Name:         name,
		Email:        email,
		PasswordHash: hashedPassword,
	}

	err = db.Create(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrDuplicatedKey) {
			return nil, ErrEmailAlreadyExists
		}

		return nil, err
	}

	return &user, nil
}

func LoginUser(db *gorm.DB, email, password string) (*models.User, error) {
	var user models.User
	email = strings.ToLower(strings.TrimSpace(email))

	err := db.Where("email = ?", email).First(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrInvalidCredentials
		}
		return nil, err
	}

	err = bcrypt.CompareHashAndPassword(
		[]byte(user.PasswordHash),
		[]byte(password),
	)
	if err != nil {
		return nil, ErrInvalidCredentials
	}
	return &user, nil
}
