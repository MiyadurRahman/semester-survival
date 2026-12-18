package com.semestersurvival.game.student;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.semestersurvival.game.GameRules;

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

    // Kept as decimals so that small effects, like 20% off a stress gain of 2, are not rounded away.
    private final Map<StatType, Double> stats = new EnumMap<>(StatType.class);
    private int money;

    Student(String name, LivingSituation livingSituation, List<Trait> traits) {
        this.name = name;
        this.livingSituation = livingSituation;
        this.traits = List.copyOf(traits);
        this.money = livingSituation.startingMoney();

        stats.put(StatType.ENERGY, (double) startingEnergy());
        stats.put(StatType.STRESS, (double) GameRules.STARTING_STRESS);
        stats.put(StatType.HEALTH, (double) GameRules.STARTING_HEALTH);
        stats.put(StatType.SOCIAL, (double) GameRules.STARTING_SOCIAL);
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
        for (Trait trait : traits) {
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
        for (Trait trait : traits) {
            multiplier *= trait.socialGainMultiplier();
        }
        return multiplier;
    }

    private static void requireNotNegative(int taka) {
        if (taka < 0) {
            throw new IllegalArgumentException("The amount of money can't be negative: " + taka);
        }
    }
}
