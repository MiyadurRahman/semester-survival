package com.semestersurvival.game.student;

import java.util.ArrayList;
import java.util.List;

import com.semestersurvival.game.GameRules;

/**
 * Creates a student step by step, and refuses choices that break the rules.
 *
 * <pre>{@code
 * Student rafi = new StudentBuilder()
 *         .name("Rafi")
 *         .livesIn(new HallResident())
 *         .trait(new NightOwl())
 *         .trait(new CalmMind())
 *         .build();
 * }</pre>
 */
public class StudentBuilder {

    private String name;
    private LivingSituation livingSituation;
    private final List<Trait> traits = new ArrayList<>();

    public StudentBuilder name(String name) {
        this.name = name;
        return this;
    }

    public StudentBuilder livesIn(LivingSituation livingSituation) {
        this.livingSituation = livingSituation;
        return this;
    }

    public StudentBuilder trait(Trait trait) {
        traits.add(trait);
        return this;
    }

    public Student build() {
        if (name == null || name.isBlank()) {
            throw new IllegalStateException("Please give the student a name");
        }
        if (livingSituation == null) {
            throw new IllegalStateException("Please choose where the student lives");
        }
        checkTraits();
        return new Student(name.strip(), livingSituation, traits);
    }

    private void checkTraits() {
        long differentTraits = traits.stream().map(Trait::getClass).distinct().count();
        if (traits.size() != GameRules.TRAITS_PER_STUDENT || differentTraits != traits.size()) {
            throw new IllegalStateException(
                    "Please choose " + GameRules.TRAITS_PER_STUDENT + " different traits");
        }
        if (has(EarlyBird.class) && has(NightOwl.class)) {
            throw new IllegalStateException("Early Bird and Night Owl can't be combined");
        }
    }

    private boolean has(Class<? extends Trait> traitType) {
        return traits.stream().anyMatch(traitType::isInstance);
    }
}
