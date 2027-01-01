package com.semestersurvival.game.quest;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/** "Earn Tk 1,000": counts the money the student has more than when the quest started. Spending counts against it. */
public class EarnMoneyQuest extends Quest {

    private final int moneyAtStart;

    public EarnMoneyQuest(int taka, Student student, Reward reward) {
        super("Earn Tk " + taka, null, taka, reward);
        this.moneyAtStart = student.getMoney();
    }

    @Override
    protected int measure(int progress, ActivityType activity, Course course, Student student) {
        return student.getMoney() - moneyAtStart;
    }
}
