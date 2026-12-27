package com.semestersurvival.game.activity;

import java.util.Optional;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/**
 * One thing a student does in one time slot.
 *
 * <p>This is the Template Method pattern: {@link #perform} always follows the same steps,
 * and each activity only fills in its own {@link #applyEffect}.
 */
public abstract class Activity {

    private final ActivityType type;
    private final int energyChange;
    private final int stressChange;
    private double taskResult = 1.0;

    protected Activity(ActivityType type, int energyChange, int stressChange) {
        this.type = type;
        this.energyChange = energyChange;
        this.stressChange = stressChange;
    }

    /**
     * Why the student can't do this right now, in words the player can read.
     * Empty means it is fine. Activities with special conditions override this.
     */
    public Optional<String> problem(Student student, TimeSlot slot) {
        return Optional.empty();
    }

    /**
     * Does the activity. Check {@link #problem} first: an activity that isn't allowed is refused.
     *
     * @return a short message for the player, like "Attended CSE 201: +2.4 knowledge"
     */
    public final String perform(Student student, TimeSlot slot) {
        return perform(student, slot, 1.0);
    }

    /**
     * Does the activity after the player's task, like a quiz in class.
     *
     * @param score how well the task went, from 0 to 1. A better score gives a bigger result.
     */
    public final String perform(Student student, TimeSlot slot, double score) {
        if (score < 0 || score > 1) {
            throw new IllegalArgumentException("The task score must be between 0 and 1");
        }
        problem(student, slot).ifPresent(reason -> {
            throw new IllegalStateException(reason);
        });

        // Measured first: how much you learn depends on how you felt when you started, and how well the task went.
        taskResult = GameRules.TASK_LOWEST_RESULT + (1 - GameRules.TASK_LOWEST_RESULT) * score;
        double studyPower = student.studyPower(type, slot) * taskResult;

        // The task scales only the good part: energy gained and stress relieved. Costs stay the same.
        student.change(StatType.ENERGY, energyChange > 0 ? scaled(energyChange) : energyChange);
        student.change(StatType.STRESS, stressChange < 0 ? scaled(stressChange) : stressChange);
        return applyEffect(student, slot, studyPower);
    }

    protected abstract String applyEffect(Student student, TimeSlot slot, double studyPower);

    /**
     * A reward, scaled by how well the player's task went. Activities that don't depend on studying
     * (a nap, tuition pay, exercise) use this for their reward, so a better task gives more.
     */
    protected int scaled(int reward) {
        return (int) Math.round(reward * taskResult);
    }

    /** How well the task went, from {@link GameRules#TASK_LOWEST_RESULT} to 1. */
    protected double taskResult() {
        return taskResult;
    }
}
