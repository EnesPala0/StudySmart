package models

import "time"

type StudyPlan struct {
	ID           uint           `gorm:"primaryKey" json:"id"`
	UserID       uint           `gorm:"not null;index;uniqueIndex:idx_user_plan_date" json:"user_id"`
	User         User           `gorm:"foreignKey:UserID" json:"-"`
	Date         time.Time      `gorm:"type:date;not null;uniqueIndex:idx_user_plan_date" json:"date"`
	TotalMinutes int            `gorm:"not null;check:total_minutes BETWEEN 1 AND 1440" json:"total_minutes"`
	CreatedAt    time.Time      `json:"created_at"`
	UpdatedAt    time.Time      `json:"updated_at"`
	Sessions     []StudySession `gorm:"foreignKey:StudyPlanID" json:"sessions"`
}
