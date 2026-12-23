package com.semestersurvival.game.activity;

import java.util.Optional;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.Student;

/** Teaching a school student at home: tiring, but it pays. */
public class TuitionSession extends Activity {

    public TuitionSession() {
        super(ActivityType.TUITION, GameRules.TUITION_ENERGY, GameRules.TUITION_STRESS);
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (!student.hasTuitionJob()) {
            return Optional.of("You don't have a tuition job yet");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        student.earn(GameRules.TUITION_PAY);
        return "Taught your student: +Tk " + GameRules.TUITION_PAY;
    }
}
