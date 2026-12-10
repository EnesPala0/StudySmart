# StudySmart Requirements

## Objective

Help university students allocate their daily study time
based on course priorities.

## Functional Requirements

- User registration and login
- Add, edit and delete courses
- Set exam dates
- Set course difficulty
- Set knowledge level
- Enter available daily study time
- Generate and save daily study plans
- Mark study sessions as completed
- View study plans in a weekly calendar

## Priority Algorithm

Priority = 30 / (days + 1)
           + 3 * difficulty
           + 2 * (5 - knowledge)

Study Minutes = Daily Minutes * Course Score / Total Score

## Optional Features

- Study progress charts
- Pomodoro timer
- Dark mode

## Non-functional Requirements

- Secure authentication
- Responsive interface
- Input validation
- Maintainable code structure
- Reproducible Docker environment