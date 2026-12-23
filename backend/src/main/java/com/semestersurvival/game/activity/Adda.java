package com.semestersurvival.game.activity;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** Tea and long talks with friends at the tea stall. */
public class Adda extends Activity {

    public Adda() {
        super(ActivityType.ADDA, GameRules.ADDA_ENERGY, GameRules.ADDA_STRESS);
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        student.spend(GameRules.ADDA_COST);
        student.change(StatType.SOCIAL, GameRules.ADDA_SOCIAL);
        return "Adda at the tea stall: you feel lighter. -Tk " + GameRules.ADDA_COST;
    }
}
