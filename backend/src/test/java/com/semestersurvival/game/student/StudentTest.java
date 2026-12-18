package com.semestersurvival.game.student;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class StudentTest {

    // Early Bird and Scholarship Holder don't touch the stats, so this student is "normal".
    private final Student student = studentWith(new EarlyBird(), new ScholarshipHolder());

    @Test
    void statsGoUpAndDown() {
        student.change(StatType.ENERGY, -30);
        student.change(StatType.HEALTH, 5);

        assertThat(student.get(StatType.ENERGY)).isEqualTo(50);
        assertThat(student.get(StatType.HEALTH)).isEqualTo(85);
    }

    @Test
    void statsNeverLeaveTheirLimits() {
        student.change(StatType.ENERGY, -500);
        student.change(StatType.HEALTH, 500);

        assertThat(student.get(StatType.ENERGY)).isZero();
        assertThat(student.get(StatType.HEALTH)).isEqualTo(100);
    }

    @Test
    void calmMindFeelsTwentyPercentLessStressEvenInSmallSteps() {
        Student calm = studentWith(new CalmMind(), new EarlyBird());

        for (int i = 0; i < 10; i++) {
            calm.change(StatType.STRESS, 2);
        }

        assertThat(calm.get(StatType.STRESS)).isEqualTo(20 + 16);
    }

    @Test
    void calmMindDoesNotMakeRelaxingWeaker() {
        Student calm = studentWith(new CalmMind(), new EarlyBird());

        calm.change(StatType.STRESS, -10);

        assertThat(calm.get(StatType.STRESS)).isEqualTo(10);
    }

    @Test
    void lonelyStudentFeelsMoreStress() {
        student.change(StatType.SOCIAL, -16); // 30 -> 14

        student.change(StatType.STRESS, 20);

        assertThat(student.get(StatType.STRESS)).isEqualTo(20 + 25);
    }

    @Test
    void studentWithManyFriendsFeelsLessStress() {
        student.change(StatType.SOCIAL, 41); // 30 -> 71

        student.change(StatType.STRESS, 20);

        assertThat(student.get(StatType.STRESS)).isEqualTo(20 + 17);
    }

    @Test
    void socialOfExactly15Or70ChangesNothing() {
        student.change(StatType.SOCIAL, -15); // 30 -> 15
        student.change(StatType.STRESS, 20);
        assertThat(student.get(StatType.STRESS)).isEqualTo(40);

        student.change(StatType.SOCIAL, 55); // 15 -> 70
        student.change(StatType.STRESS, 20);
        assertThat(student.get(StatType.STRESS)).isEqualTo(60);
    }

    @Test
    void traitsChangeHowFastFriendshipsGrow() {
        Student butterfly = studentWith(new SocialButterfly(), new EarlyBird());
        Student bookworm = studentWith(new Bookworm(), new EarlyBird());

        butterfly.change(StatType.SOCIAL, 10);
        bookworm.change(StatType.SOCIAL, 10);

        assertThat(butterfly.get(StatType.SOCIAL)).isEqualTo(30 + 13);
        assertThat(bookworm.get(StatType.SOCIAL)).isEqualTo(30 + 8);
    }

    @Test
    void moneyCanGoBelowZero() {
        student.earn(600);
        student.spend(6000);

        assertThat(student.getMoney()).isEqualTo(5000 + 600 - 6000);
    }

    @Test
    void earningOrSpendingANegativeAmountIsRefused() {
        assertThatThrownBy(() -> student.earn(-1)).isInstanceOf(IllegalArgumentException.class);
        assertThatThrownBy(() -> student.spend(-1)).isInstanceOf(IllegalArgumentException.class);
    }

    private static Student studentWith(Trait first, Trait second) {
        return new StudentBuilder()
                .name("Rafi")
                .livesIn(new HallResident())
                .trait(first)
                .trait(second)
                .build();
    }
}
