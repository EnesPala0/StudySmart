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
var ErrCourseNotFound = errors.New("course not found")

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

func GetCourses(db *gorm.DB, userID uint) ([]models.Course, error) {
	courses := []models.Course{}
	err := db.Where("user_id = ?", userID).Find(&courses).Error
	if err != nil {
		return nil, err
	}
	return courses, nil
}

func GetCourseByID(db *gorm.DB, userID uint, courseID uint) (*models.Course, error) {
	var course models.Course
	err := db.Where("id = ? AND user_id = ?", courseID, userID).First(&course).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrCourseNotFound
		}
		return nil, err
	}
	return &course, nil
}

func UpdateCourse(db *gorm.DB, userID uint, courseID uint, name string, examDate time.Time, difficulty int, knowledgeLevel int) (*models.Course, error) {
	name = strings.TrimSpace(name)
	if name == "" || utf8.RuneCountInString(name) > 100 {
		return nil, ErrInvalidCourseName
	}

	course, err := GetCourseByID(db, userID, courseID)
	if err != nil {
		return nil, err
	}

	course.Name = name
	course.ExamDate = examDate
	course.Difficulty = difficulty
	course.KnowledgeLevel = knowledgeLevel

	result := db.Model(course).
		Where("user_id = ?", userID).
		Select("Name", "ExamDate", "Difficulty", "KnowledgeLevel").
		Updates(course)

	if result.Error != nil {
		return nil, result.Error
	}

	if result.RowsAffected == 0 {
		return nil, ErrCourseNotFound
	}
	return course, nil
}

func DeleteCourse(db *gorm.DB, userID uint, courseID uint) error {
	result := db.Where("id = ? AND user_id = ?", courseID, userID).Delete(&models.Course{})
	if result.Error != nil {
		return result.Error
	}
	if result.RowsAffected == 0 {
		return ErrCourseNotFound
	}
	return nil
}
