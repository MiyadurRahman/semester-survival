package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/** Lives with family and travels to campus. */
public class DayScholar extends LivingSituation {

    @Override
    public int startingMoney() {
        return GameRules.DAY_SCHOLAR_STARTING_MONEY;
    }
}
