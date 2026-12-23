package com.semestersurvival.game.activity;

import java.util.Optional;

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
        problem(student, slot).ifPresent(reason -> {
            throw new IllegalStateException(reason);
        });

        // Measured first: how much you learn depends on how you felt when you started.
        double studyPower = student.studyPower(type, slot);

        student.change(StatType.ENERGY, energyChange);
        student.change(StatType.STRESS, stressChange);
        return applyEffect(student, slot, studyPower);
    }

    protected abstract String applyEffect(Student student, TimeSlot slot, double studyPower);
}
