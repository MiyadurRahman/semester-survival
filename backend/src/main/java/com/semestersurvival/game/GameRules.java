package com.semestersurvival.game;

/**
 * All the numbers of the game in one place.
 * To make the game easier or harder, change them here.
 */
public final class GameRules {

    // Every stat stays between these two values. Money has no limits.
    public static final int LOWEST_STAT = 0;
    public static final int HIGHEST_STAT = 100;

    // How a new student feels on day one
    public static final int STARTING_ENERGY = 80;
    public static final int STARTING_STRESS = 20;
    public static final int STARTING_HEALTH = 80;
    public static final int STARTING_SOCIAL = 30;

    // Money in the pocket on day one (Tk)
    public static final int HALL_STARTING_MONEY = 5000;
    public static final int DAY_SCHOLAR_STARTING_MONEY = 3000;
    public static final int MESS_STARTING_MONEY = 8000;

    // Friends make stress easier to handle, loneliness makes it worse
    public static final int LONELY_BELOW = 15;
    public static final double LONELY_STRESS = 1.25;
    public static final int WELL_CONNECTED_ABOVE = 70;
    public static final double WELL_CONNECTED_STRESS = 0.85;

    // Traits
    public static final int TRAITS_PER_STUDENT = 2;
    public static final double CALM_MIND_STRESS = 0.80;
    public static final double BOOKWORM_SOCIAL = 0.80;
    public static final double SOCIAL_BUTTERFLY_SOCIAL = 1.30;
    public static final int TUITION_PRO_STARTING_ENERGY = 70;

    private GameRules() {
    }
}
