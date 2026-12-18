package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.TimeSlot;

/** Rents a room in a mess, with no curfew at night. */
public class MessResident extends LivingSituation {

    @Override
    public int startingMoney() {
        return GameRules.MESS_STARTING_MONEY;
    }

    @Override
    public double studyMultiplier(TimeSlot slot) {
        return slot == TimeSlot.NIGHT ? GameRules.MESS_NIGHT_STUDY : 1.0;
    }
}
