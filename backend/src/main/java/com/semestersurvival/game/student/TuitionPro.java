package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Already has a tuition job, but starts a little tired from it. */
public class TuitionPro implements Trait {

    @Override
    public int startingEnergy() {
        return GameRules.TUITION_PRO_STARTING_ENERGY;
    }

    @Override
    public boolean startsWithTuitionJob() {
        return true;
    }
}
