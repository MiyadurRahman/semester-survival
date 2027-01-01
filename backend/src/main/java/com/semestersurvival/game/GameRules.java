package com.semestersurvival.game;

/**
 * All the numbers of the game in one place.
 * To make the game easier or harder, change them here.
 * (How hard each course is stands next to its name, in Course.)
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

    // Each activity has a small task (a quiz, typing...). Its score, from 0 to 1, scales the result.
    // Even a score of 0 still gives this much, so a bad try is never a complete waste.
    public static final double TASK_LOWEST_RESULT = 0.4;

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

    // Studying works better or worse depending on the time of day and the student
    public static final double BEST_TIME_OF_DAY = 1.20;
    public static final double WORST_TIME_OF_DAY = 0.80;
    public static final double BOOKWORM_SELF_STUDY = 1.15;
    public static final double SOCIAL_BUTTERFLY_SELF_STUDY = 0.90;
    public static final double SOCIAL_BUTTERFLY_GROUP_STUDY = 1.20;
    public static final double HALL_NIGHT_STUDY = 1.10;
    public static final double MESS_NIGHT_STUDY = 1.05;

    // A little stress helps you focus, too much makes it hard to learn
    public static final int RELAXED_UP_TO = 20;
    public static final int FOCUSED_UP_TO = 60;
    public static final int STRESSED_UP_TO = 80;
    public static final double RELAXED_FOCUS = 0.9;
    public static final double NORMAL_FOCUS = 1.0;
    public static final double STRESSED_FOCUS = 0.8;
    public static final double OVERWHELMED_FOCUS = 0.6;

    // Attending a class
    public static final int CLASS_ENERGY = -10;
    public static final int CLASS_STRESS = 2;
    public static final int CLASS_KNOWLEDGE = 3;

    // Studying alone
    public static final int SELF_STUDY_ENERGY = -12;
    public static final int SELF_STUDY_STRESS = 4;
    public static final int SELF_STUDY_KNOWLEDGE = 7;

    // Sleeping
    public static final int NAP_ENERGY = 20;
    public static final int SLEEP_STRESS = -3;

    // Lab class
    public static final int LAB_ENERGY = -15;
    public static final int LAB_STRESS = 3;
    public static final int LAB_KNOWLEDGE = 6;

    // Studying with friends. You also pick up a little from another course.
    public static final int GROUP_STUDY_ENERGY = -10;
    public static final int GROUP_STUDY_STRESS = 1;
    public static final int GROUP_STUDY_KNOWLEDGE = 6;
    public static final int GROUP_STUDY_EXTRA_KNOWLEDGE = 2;
    public static final int GROUP_STUDY_SOCIAL = 4;
    public static final int GROUP_STUDY_NEEDS_SOCIAL = 20;

    // Assignments and lab reports
    public static final int ASSIGNMENT_ENERGY = -12;
    public static final int ASSIGNMENT_STRESS = 5;
    public static final int ASSIGNMENT_PROGRESS = 30;
    public static final int ASSIGNMENT_FINISHED = 100;

    // Teaching a school student for money
    public static final int TUITION_ENERGY = -15;
    public static final int TUITION_STRESS = 4;
    public static final int TUITION_PAY = 600;
    public static final int LOOK_FOR_TUITION_ENERGY = -5;
    public static final int LOOK_FOR_TUITION_STRESS = 2;
    public static final double CHANCE_TO_FIND_TUITION = 0.30;

    // Adda at the tea stall
    public static final int ADDA_ENERGY = -3;
    public static final int ADDA_STRESS = -12;
    public static final int ADDA_SOCIAL = 8;
    public static final int ADDA_COST = 30;

    // Club
    public static final int CLUB_ENERGY = -8;
    public static final int CLUB_STRESS = -5;
    public static final int CLUB_SOCIAL = 6;

    // Exercise
    public static final int EXERCISE_ENERGY = -6;
    public static final int EXERCISE_STRESS = -8;
    public static final int EXERCISE_HEALTH = 6;

    // Scrolling the phone
    public static final int PHONE_ENERGY = 2;
    public static final int PHONE_STRESS = -4;

    // Doctor
    public static final int DOCTOR_ENERGY = -5;
    public static final int DOCTOR_HEALTH = 25;
    public static final int DOCTOR_COST = 400;

    // Quests: one main quest and a few side quests at a time. Their rewards give XP, and levels come from XP.
    public static final int SIDE_QUESTS = 2;
    public static final int XP_PER_LEVEL = 100;

    // The campus shop: how many things each section shows at a time, and how much cheaper the deal of the day is
    public static final int SHOP_ITEMS_PER_SECTION = 3;
    public static final double SHOP_DEAL_DISCOUNT = 0.30;

    private GameRules() {
    }
}
