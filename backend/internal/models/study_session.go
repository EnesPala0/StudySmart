package models

import "time"

type StudySession struct {
	ID             uint       `gorm:"primaryKey" json:"id"`
	StudyPlanID    uint       `gorm:"not null;index" json:"study_plan_id"`
	StudyPlan      StudyPlan  `gorm:"foreignKey:StudyPlanID" json:"-"`
	CourseID       uint       `gorm:"not null;index" json:"course_id"`
	Course         Course     `gorm:"foreignKey:CourseID" json:"course"`
	PlannedMinutes int        `gorm:"not null;check:planned_minutes BETWEEN 1 AND 1440" json:"planned_minutes"`
	IsCompleted    bool       `gorm:"not null;default:false" json:"is_completed"`
	CompletedAt    *time.Time `json:"completed_at"`
	CreatedAt      time.Time  `json:"created_at"`
	UpdatedAt      time.Time  `json:"updated_at"`
}
