package com.semestersurvival.game.activity;

import java.util.Optional;
import java.util.Random;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.Student;

/** Reading the notice board for a tuition job. It takes some luck. */
public class LookForTuition extends Activity {

    private final Random random;

    public LookForTuition(Random random) {
        super(ActivityType.LOOK_FOR_TUITION, GameRules.LOOK_FOR_TUITION_ENERGY, GameRules.LOOK_FOR_TUITION_STRESS);
        this.random = random;
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (student.hasTuitionJob()) {
            return Optional.of("You already have a tuition job");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        // Searching the board well gives a better chance
        if (random.nextDouble() < GameRules.CHANCE_TO_FIND_TUITION * taskResult()) {
            student.startTuitionJob();
            return "You found a tuition job!";
        }
        return "No tuition job today. Try again later";
    }
}
