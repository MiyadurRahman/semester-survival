package com.semestersurvival.game.student;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class StudentBuilderTest {

    @Test
    void newStudentStartsWithTheNumbersFromTheDesignDocument() {
        Student student = newStudent().trait(new NightOwl()).trait(new CalmMind()).build();

        assertThat(student.getName()).isEqualTo("Rafi");
        assertThat(student.get(StatType.ENERGY)).isEqualTo(80);
        assertThat(student.get(StatType.STRESS)).isEqualTo(20);
        assertThat(student.get(StatType.HEALTH)).isEqualTo(80);
        assertThat(student.get(StatType.SOCIAL)).isEqualTo(30);
    }

    @Test
    void startingMoneyDependsOnWhereTheStudentLives() {
        assertThat(moneyWhenLivingIn(new HallResident())).isEqualTo(5000);
        assertThat(moneyWhenLivingIn(new DayScholar())).isEqualTo(3000);
        assertThat(moneyWhenLivingIn(new MessResident())).isEqualTo(8000);
    }

    @Test
    void tuitionProStartsTired() {
        Student student = newStudent().trait(new TuitionPro()).trait(new CalmMind()).build();

        assertThat(student.get(StatType.ENERGY)).isEqualTo(70);
    }

    @Test
    void nameAndLivingSituationAreRequired() {
        StudentBuilder blankName = newStudent().name("  ").trait(new NightOwl()).trait(new CalmMind());
        StudentBuilder noHome = newStudent().livesIn(null).trait(new NightOwl()).trait(new CalmMind());

        assertRefused(blankName, "name");
        assertRefused(noHome, "lives");
    }

    @Test
    void studentNeedsExactlyTwoDifferentTraits() {
        assertRefused(newStudent().trait(new CalmMind()), "2 different traits");
        assertRefused(newStudent().trait(new CalmMind()).trait(new CalmMind()), "2 different traits");
        assertRefused(newStudent().trait(new CalmMind()).trait(new Bookworm()).trait(new NightOwl()),
                "2 different traits");
    }

    @Test
    void nobodyIsBothAnEarlyBirdAndANightOwl() {
        assertRefused(newStudent().trait(new EarlyBird()).trait(new NightOwl()), "can't be combined");
    }

    private static StudentBuilder newStudent() {
        return new StudentBuilder().name("Rafi").livesIn(new HallResident());
    }

    private static int moneyWhenLivingIn(LivingSituation home) {
        return newStudent().livesIn(home).trait(new NightOwl()).trait(new CalmMind()).build().getMoney();
    }

    private static void assertRefused(StudentBuilder builder, String reason) {
        assertThatThrownBy(builder::build)
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining(reason);
    }
}
