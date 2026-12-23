package com.semestersurvival.game.activity;

import java.util.Optional;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** A walk or a game on the field. */
public class Exercise extends Activity {

    public Exercise() {
        super(ActivityType.EXERCISE, GameRules.EXERCISE_ENERGY, GameRules.EXERCISE_STRESS);
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (slot != TimeSlot.MORNING && slot != TimeSlot.AFTERNOON) {
            return Optional.of("You can only exercise in the morning or the afternoon");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        student.change(StatType.HEALTH, GameRules.EXERCISE_HEALTH);
        return "Exercised on the field: you feel healthier";
    }
}
