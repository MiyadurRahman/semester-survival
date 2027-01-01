package com.semestersurvival.game.shop;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.Trait;

/**
 * Something that keeps helping once you own it, like a study lamp or headphones.
 *
 * <p>A tool is also a {@link Trait}: after buying it, the student counts it just like a trait,
 * so the same code that makes a Night Owl study better at night makes the study lamp work.
 */
public class Tool extends Item implements Trait {

    private double study = 1.0;
    private double nightStudy = 1.0;
    private double stressGain = 1.0;

    public Tool(String id, String name, String description, Section section, int price) {
        super(id, name, description, section, price);
    }

    /** @param multiplier 1.05 means 5% more learning */
    public Tool study(double multiplier) {
        this.study = multiplier;
        return this;
    }

    public Tool nightStudy(double multiplier) {
        this.nightStudy = multiplier;
        return this;
    }

    /** @param multiplier 0.85 means 15% less stress from everything */
    public Tool stressGain(double multiplier) {
        this.stressGain = multiplier;
        return this;
    }

    @Override
    public void bought(Student student) {
        student.addBonus(this);
    }

    @Override
    public String use(Student student) {
        throw new IllegalStateException(getName() + " works by itself");
    }

    @Override
    public String useLabel() {
        return null;
    }

    @Override
    public boolean isKept() {
        return true;
    }

    @Override
    public double studyMultiplier(ActivityType activity, TimeSlot slot) {
        return slot == TimeSlot.NIGHT ? study * nightStudy : study;
    }

    @Override
    public double stressGainMultiplier() {
        return stressGain;
    }
}
