package com.semestersurvival.game.student;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.course.CourseProgress;

/**
 * The student you play as.
 *
 * <p>Nobody can set a stat directly. Everything goes through {@link #change},
 * so the 0 to 100 limits and the trait effects can never be forgotten.
 * Use {@link StudentBuilder} to create a student.
 */
public class Student {

    private final String name;
    private final LivingSituation livingSituation;
    private final List<Trait> traits;
    // Things the student owns that keep helping, like a study lamp. They work just like extra traits.
    private final List<Trait> bonuses = new ArrayList<>();

    // Kept as decimals so that small effects, like 20% off a stress gain of 2, are not rounded away.
    private final Map<StatType, Double> stats = new EnumMap<>(StatType.class);
    private final Map<Course, CourseProgress> courses = new EnumMap<>(Course.class);
    private int money;
    private boolean tuitionJob;
    private boolean clubMember;
    private int cvPoints;
    private int experience;

    Student(String name, LivingSituation livingSituation, List<Trait> traits) {
        this.name = name;
        this.livingSituation = livingSituation;
        this.traits = List.copyOf(traits);
        this.money = livingSituation.startingMoney();
        this.tuitionJob = traits.stream().anyMatch(Trait::startsWithTuitionJob);

        stats.put(StatType.ENERGY, (double) startingEnergy());
        stats.put(StatType.STRESS, (double) GameRules.STARTING_STRESS);
        stats.put(StatType.HEALTH, (double) GameRules.STARTING_HEALTH);
        stats.put(StatType.SOCIAL, (double) GameRules.STARTING_SOCIAL);

        for (Course course : Course.values()) {
            courses.put(course, new CourseProgress(course));
        }
    }

    public String getName() {
        return name;
    }

    public LivingSituation getLivingSituation() {
        return livingSituation;
    }

    public List<Trait> getTraits() {
        return traits;
    }

    /** Something bought that keeps helping, like headphones. It counts like a trait from now on. */
    public void addBonus(Trait bonus) {
        bonuses.add(bonus);
    }

    /** The stat as a whole number, the way the player sees it. */
    public int get(StatType stat) {
        return (int) Math.round(stats.get(stat));
    }

    /** Raises a stat (positive amount) or lowers it (negative amount). */
    public void change(StatType stat, int amount) {
        double realAmount = amount;
        if (amount > 0) {
            realAmount = amount * gainMultiplier(stat);
        }

        double newValue = stats.get(stat) + realAmount;
        stats.put(stat, Math.clamp(newValue, GameRules.LOWEST_STAT, GameRules.HIGHEST_STAT));
    }

    public int getMoney() {
        return money;
    }

    public void earn(int taka) {
        requireNotNegative(taka);
        money += taka;
    }

    /** Money may go below zero: the student is then in debt. */
    public void spend(int taka) {
        requireNotNegative(taka);
        money -= taka;
    }

    public boolean hasTuitionJob() {
        return tuitionJob;
    }

    public void startTuitionJob() {
        tuitionJob = true;
    }

    public boolean isClubMember() {
        return clubMember;
    }

    public void joinClub() {
        clubMember = true;
    }

    /** Points for the CV, earned in the club. */
    public int getCvPoints() {
        return cvPoints;
    }

    public void addCvPoint() {
        cvPoints++;
    }

    /** All the XP earned from quests so far. */
    public int getExperience() {
        return experience;
    }

    public void gainExperience(int xp) {
        requireNotNegative(xp);
        experience += xp;
    }

    /** Level 1 at the start, one more for every {@link GameRules#XP_PER_LEVEL} XP. */
    public int getLevel() {
        return 1 + experience / GameRules.XP_PER_LEVEL;
    }

    /** How this student is doing in one course. */
    public CourseProgress progressIn(Course course) {
        return courses.get(course);
    }

    /**
     * How well the student can learn right now. 1.0 is normal, 0.5 means learning half as much.
     * It depends on energy, stress, traits, the time of day and where the student lives.
     */
    public double studyPower(ActivityType activity, TimeSlot slot) {
        double power = energyFactor() * focus() * livingSituation.studyMultiplier(slot);
        for (Trait trait : traitsAndBonuses()) {
            power *= trait.studyMultiplier(activity, slot);
        }
        return power;
    }

    /** From 0.5 when exhausted to 1.0 when fully rested. */
    private double energyFactor() {
        return 0.5 + get(StatType.ENERGY) / 200.0;
    }

    private double focus() {
        int stress = get(StatType.STRESS);
        if (stress <= GameRules.RELAXED_UP_TO) {
            return GameRules.RELAXED_FOCUS;
        }
        if (stress <= GameRules.FOCUSED_UP_TO) {
            return GameRules.NORMAL_FOCUS;
        }
        if (stress <= GameRules.STRESSED_UP_TO) {
            return GameRules.STRESSED_FOCUS;
        }
        return GameRules.OVERWHELMED_FOCUS;
    }

    private int startingEnergy() {
        int energy = GameRules.STARTING_ENERGY;
        for (Trait trait : traits) {
            energy = Math.min(energy, trait.startingEnergy());
        }
        return energy;
    }

    /** How strongly this student feels a gain. Only stress and social gains can differ. */
    private double gainMultiplier(StatType stat) {
        return switch (stat) {
            case STRESS -> stressGainMultiplier();
            case SOCIAL -> socialGainMultiplier();
            case ENERGY, HEALTH -> 1.0;
        };
    }

    private double stressGainMultiplier() {
        double multiplier = 1.0;
        for (Trait trait : traitsAndBonuses()) {
            multiplier *= trait.stressGainMultiplier();
        }

        int social = get(StatType.SOCIAL);
        if (social < GameRules.LONELY_BELOW) {
            multiplier *= GameRules.LONELY_STRESS;
        } else if (social > GameRules.WELL_CONNECTED_ABOVE) {
            multiplier *= GameRules.WELL_CONNECTED_STRESS;
        }
        return multiplier;
    }

    private double socialGainMultiplier() {
        double multiplier = 1.0;
        for (Trait trait : traitsAndBonuses()) {
            multiplier *= trait.socialGainMultiplier();
        }
        return multiplier;
    }

    private List<Trait> traitsAndBonuses() {
        List<Trait> all = new ArrayList<>(traits);
        all.addAll(bonuses);
        return all;
    }

    private static void requireNotNegative(int amount) {
        if (amount < 0) {
            throw new IllegalArgumentException("The amount can't be negative: " + amount);
        }
    }
}
