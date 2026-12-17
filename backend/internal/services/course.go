package services

import (
	"errors"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/EnesPala0/StudySmart/backend/internal/models"
	"gorm.io/gorm"
)

var ErrInvalidCourseName = errors.New("invalid course name")

func CreateCourse(db *gorm.DB, userID uint, name string, examDate time.Time, difficulty int, knowledgeLevel int) (*models.Course, error) {
	name = strings.TrimSpace(name)
	if name == "" || utf8.RuneCountInString(name) > 100 {
		return nil, ErrInvalidCourseName
	}

	course := models.Course{
		UserID:         userID,
		Name:           name,
		ExamDate:       examDate,
		Difficulty:     difficulty,
		KnowledgeLevel: knowledgeLevel,
	}

	err := db.Create(&course).Error
	if err != nil {
		return nil, err
	}

	return &course, nil
}
