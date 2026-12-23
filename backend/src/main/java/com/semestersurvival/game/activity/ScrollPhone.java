package com.semestersurvival.game.activity;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.Student;

/** Lying down with the phone. Relaxing, but nothing gets done. */
public class ScrollPhone extends Activity {

    public ScrollPhone() {
        super(ActivityType.SCROLL_PHONE, GameRules.PHONE_ENERGY, GameRules.PHONE_STRESS);
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        return "Scrolled the phone for a while";
    }
}
