package com.semestersurvival.game.student;

import com.semestersurvival.game.GameRules;

/**
 * Something special about a student, like being calm or loving books.
 *
 * <p>The default answers mean "nothing special". Each trait overrides only
 * the part it changes. A multiplier of 1.0 changes nothing, 0.8 means 20% less.
 */
public interface Trait {

    default int startingEnergy() {
        return GameRules.STARTING_ENERGY;
    }

    default double stressGainMultiplier() {
        return 1.0;
    }

    default double socialGainMultiplier() {
        return 1.0;
    }
}
