package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Rents a room in a mess. */
public class MessResident extends LivingSituation {

    @Override
    public int startingMoney() {
        return GameRules.MESS_STARTING_MONEY;
    }
}
