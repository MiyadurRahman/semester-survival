package com.semestersurvival.game.quest;

import java.util.ArrayList;
import java.util.List;

import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/**
 * What the student gets for finishing a quest. Every quest gives XP; some also give money,
 * energy, or take some stress away.
 *
 * @param stressRelief how much stress goes away (a positive number)
 */
public record Reward(int experience, int money, int energy, int stressRelief) {

    public Reward {
        if (experience < 0 || money < 0 || energy < 0 || stressRelief < 0) {
            throw new IllegalArgumentException("A reward can only give, never take");
        }
    }

    /** A reward of only XP. */
    public static Reward xp(int experience) {
        return new Reward(experience, 0, 0, 0);
    }

    public Reward plusMoney(int taka) {
        return new Reward(experience, money + taka, energy, stressRelief);
    }

    public Reward plusEnergy(int amount) {
        return new Reward(experience, money, energy + amount, stressRelief);
    }

    public Reward minusStress(int amount) {
        return new Reward(experience, money, energy, stressRelief + amount);
    }

    public void giveTo(Student student) {
        student.gainExperience(experience);
        student.earn(money);
        student.change(StatType.ENERGY, energy);
        student.change(StatType.STRESS, -stressRelief);
    }

    /** For the player, like "+40 XP, +Tk 200, -10 stress". */
    public String describe() {
        List<String> parts = new ArrayList<>();
        parts.add("+" + experience + " XP");
        if (money > 0) {
            parts.add("+Tk " + money);
        }
        if (energy > 0) {
            parts.add("+" + energy + " energy");
        }
        if (stressRelief > 0) {
            parts.add("-" + stressRelief + " stress");
        }
        return String.join(", ", parts);
    }
}
