package services

import "time"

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
