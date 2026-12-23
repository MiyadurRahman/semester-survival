package com.semestersurvival.game.activity;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** A visit to the clinic. Expensive, but it helps a lot. */
public class VisitDoctor extends Activity {

    public VisitDoctor() {
        super(ActivityType.VISIT_DOCTOR, GameRules.DOCTOR_ENERGY, 0);
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        student.spend(GameRules.DOCTOR_COST);
        student.change(StatType.HEALTH, GameRules.DOCTOR_HEALTH);
        return "Visited the doctor: +" + GameRules.DOCTOR_HEALTH + " health, -Tk " + GameRules.DOCTOR_COST;
    }
}
