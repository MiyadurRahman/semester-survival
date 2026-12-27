package com.semestersurvival.game.activity;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** A nap during the day, or a full night's sleep. */
public class Sleep extends Activity {

    public Sleep() {
        super(ActivityType.SLEEP, 0, GameRules.SLEEP_STRESS);
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        if (slot == TimeSlot.NIGHT) {
            // The energy from a night's sleep arrives when the day ends, which comes with the week simulation.
            return "Went to bed early";
        }
        int energy = scaled(GameRules.NAP_ENERGY);
        student.change(StatType.ENERGY, energy);
        return "Took a nap: +" + energy + " energy";
    }
}
