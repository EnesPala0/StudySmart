package models

import (
	"time"

	"gorm.io/gorm"
)

type Course struct {
	ID             uint           `gorm:"primaryKey" json:"id"`
	UserID         uint           `gorm:"not null;index" json:"user_id"`
	User           User           `gorm:"foreignKey:UserID" json:"-"`
	Name           string         `gorm:"not null" json:"name"`
	ExamDate       time.Time      `gorm:"type:date;not null" json:"exam_date"`
	Difficulty     int            `gorm:"not null;check:difficulty BETWEEN 1 AND 5" json:"difficulty"`
	KnowledgeLevel int            `gorm:"not null;check:knowledge_level BETWEEN 1 AND 5" json:"knowledge_level"`
	CreatedAt      time.Time      `json:"created_at"`
	UpdatedAt      time.Time      `json:"updated_at"`
	DeletedAt      gorm.DeletedAt `gorm:"index" json:"-"`
}
