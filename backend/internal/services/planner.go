package services

import (
	"errors"
	"sort"
	"time"

	"github.com/EnesPala0/StudySmart/backend/internal/models"
	"gorm.io/gorm"
)

type courseAllocation struct {
	CourseID  uint
	Score     float64
	Minutes   int
	Remainder float64
}

var ErrInvalidDailyMinutes = errors.New("daily minutes must be between 1 and 1440")
var ErrNoCourses = errors.New("no courses available")
var ErrNoEligibleCourses = errors.New("no courses with upcoming exams")
var ErrPlanAlreadyExists = errors.New("a study plan already exists for this date")
var ErrPlanNotFound = errors.New("study plan not found")
var ErrSessionNotFound = errors.New("study session not found")

func daysUntilExam(examDate time.Time, planDate time.Time) int {
	examDate = time.Date(
		examDate.Year(),
		examDate.Month(),
		examDate.Day(),
		0, 0, 0, 0,
		time.UTC,
	)

	planDate = time.Date(
		planDate.Year(),
		planDate.Month(),
		planDate.Day(),
		0, 0, 0, 0,
		time.UTC,
	)

	days := int(examDate.Sub(planDate).Hours() / 24)
	return days
}

func calculatePriority(days int, difficulty int, knowledgeLevel int) float64 {
	if days < 0 {
		return 0
	}

	urgencyScore := 30.0 / float64(days+1)
	difficultyScore := 3.0 * float64(difficulty)
	knowledgeScore := 2.0 * float64(5-knowledgeLevel)

	return urgencyScore + difficultyScore + knowledgeScore
}

func calculateStudyMinutes(dailyMinutes int, courseScore float64, totalScore float64) float64 {
	if totalScore <= 0 {
		return 0
	}

	studyMinutes := float64(dailyMinutes) * courseScore / totalScore
	return studyMinutes
}

func calculateAllocations(courses []models.Course, planDate time.Time, dailyMinutes int) []courseAllocation {
	allocations := []courseAllocation{}
	totalScore := 0.0

	// Derslerin öncelik puanlarını hesaplıyoruz.
	for _, course := range courses {
		days := daysUntilExam(course.ExamDate, planDate)
		if days < 0 {
			continue
		}

		score := calculatePriority(
			days,
			course.Difficulty,
			course.KnowledgeLevel,
		)

		totalScore += score

		allocations = append(allocations, courseAllocation{
			CourseID: course.ID,
			Score:    score,
		})
	}

	if totalScore <= 0 || dailyMinutes <= 0 {
		return allocations
	}

	allocatedMinutes := 0

	// Her derse ayrılacak çalışma süresini hesaplıyoruz.
	for i := range allocations {
		rawMinutes := calculateStudyMinutes(
			dailyMinutes,
			allocations[i].Score,
			totalScore,
		)

		allocations[i].Minutes = int(rawMinutes)
		allocations[i].Remainder = rawMinutes - float64(allocations[i].Minutes)
		allocatedMinutes += allocations[i].Minutes
	}

	remainingMinutes := dailyMinutes - allocatedMinutes

	// Dersleri ondalık kalanlarına göre büyükten küçüğe sıralıyoruz.
	sort.SliceStable(allocations, func(i, j int) bool {
		return allocations[i].Remainder > allocations[j].Remainder
	})

	// Dağıtılmamış dakikaları derslere ekliyoruz.
	for i := 0; i < remainingMinutes && i < len(allocations); i++ {
		allocations[i].Minutes++
	}

	return allocations
}

func GenerateStudyPlan(db *gorm.DB, userID uint, planDate time.Time, dailyMinutes int) (*models.StudyPlan, error) {
	if dailyMinutes < 1 || dailyMinutes > 1440 {
		return nil, ErrInvalidDailyMinutes
	}

	courses, err := GetCourses(db, userID)
	if err != nil {
		return nil, err
	}

	if len(courses) == 0 {
		return nil, ErrNoCourses
	}

	allocations := calculateAllocations(courses, planDate, dailyMinutes)
	if len(allocations) == 0 {
		return nil, ErrNoEligibleCourses
	}

	plan := models.StudyPlan{
		UserID:       userID,
		Date:         planDate,
		TotalMinutes: dailyMinutes,
	}

	err = db.Transaction(func(tx *gorm.DB) error {
		// Çalışma planını oluşturuyoruz.
		if err := tx.Create(&plan).Error; err != nil {
			if errors.Is(err, gorm.ErrDuplicatedKey) {
				return ErrPlanAlreadyExists
			}

			return err
		}

		// Plana bağlı çalışma oturumlarını oluşturuyoruz.
		for _, allocation := range allocations {
			if allocation.Minutes <= 0 {
				continue
			}

			session := models.StudySession{
				StudyPlanID:    plan.ID,
				CourseID:       allocation.CourseID,
				PlannedMinutes: allocation.Minutes,
				IsCompleted:    false,
			}

			if err := tx.Create(&session).Error; err != nil {
				return err
			}

		}

		return tx.
			Preload("Sessions.Course", includeDeletedCourses).
			First(&plan, plan.ID).Error
	})

	if err != nil {
		return nil, err
	}

	return &plan, nil
}

func GetStudyPlans(db *gorm.DB, userID uint, from, to time.Time) ([]models.StudyPlan, error) {
	plans := []models.StudyPlan{}

	query := db.Where("user_id = ?", userID)

	if !from.IsZero() {
		query = query.Where("date >= ?", from)
	}

	if !to.IsZero() {
		query = query.Where("date <= ?", to)
	}

	err := query.
		Preload("Sessions.Course", includeDeletedCourses).
		Order("date ASC").
		Find(&plans).Error

	if err != nil {
		return nil, err
	}

	return plans, nil
}

func GetStudyPlanByID(db *gorm.DB, userID uint, planID uint) (*models.StudyPlan, error) {
	var plan models.StudyPlan

	err := db.
		Where("id = ? AND user_id = ?", planID, userID).
		Preload("Sessions.Course", includeDeletedCourses).
		First(&plan).Error

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrPlanNotFound
		}

		return nil, err
	}

	return &plan, nil
}

func CompleteStudySession(db *gorm.DB, userID uint, sessionID uint) (*models.StudySession, error) {
	var session models.StudySession

	ownedPlans := db.Model(&models.StudyPlan{}).
		Select("id").
		Where("user_id = ?", userID)

	err := db.Where("id = ? AND study_plan_id IN (?)", sessionID, ownedPlans).
		Preload("Course", includeDeletedCourses).
		First(&session).Error

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrSessionNotFound
		}

		return nil, err
	}

	if session.IsCompleted {
		return &session, nil
	}

	now := time.Now()

	session.IsCompleted = true
	session.CompletedAt = &now

	err = db.Model(&session).
		Select("IsCompleted", "CompletedAt").
		Updates(&session).Error

	if err != nil {
		return nil, err
	}

	return &session, nil
}

func includeDeletedCourses(db *gorm.DB) *gorm.DB {
	return db.Unscoped()
}
