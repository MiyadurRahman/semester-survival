package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Lives in a university hall. */
public class HallResident extends LivingSituation {

    @Override
    public int startingMoney() {
        return GameRules.HALL_STARTING_MONEY;
    }
}
