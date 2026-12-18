package com.semestersurvival.game.student;

import static com.semestersurvival.game.activity.ActivityType.ATTEND_CLASS;
import static com.semestersurvival.game.activity.ActivityType.SELF_STUDY;
import static com.semestersurvival.game.activity.TimeSlot.AFTERNOON;
import static com.semestersurvival.game.activity.TimeSlot.MORNING;
import static com.semestersurvival.game.activity.TimeSlot.NIGHT;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

import org.junit.jupiter.api.Test;

class StudyPowerTest {

    @Test
    void tiredStudentsLearnLess() {
        Student student = focusedStudent(new DayScholar(), new CalmMind(), new ScholarshipHolder());

        student.change(StatType.ENERGY, 100);
        assertPower(student.studyPower(SELF_STUDY, AFTERNOON), 1.0);

        student.change(StatType.ENERGY, -100);
        assertPower(student.studyPower(SELF_STUDY, AFTERNOON), 0.5);
    }

    @Test
    void stressChangesFocusExactlyAtItsLimits() {
        assertPower(powerWithStress(20), 0.9);
        assertPower(powerWithStress(21), 1.0);
        assertPower(powerWithStress(60), 1.0);
        assertPower(powerWithStress(61), 0.8);
        assertPower(powerWithStress(80), 0.8);
        assertPower(powerWithStress(81), 0.6);
    }

    @Test
    void earlyBirdAndNightOwlAreOpposites() {
        Student earlyBird = focusedStudent(new DayScholar(), new EarlyBird(), new ScholarshipHolder());
        Student nightOwl = focusedStudent(new DayScholar(), new NightOwl(), new ScholarshipHolder());

        assertPower(earlyBird.studyPower(ATTEND_CLASS, MORNING), 0.9 * 1.2);
        assertPower(earlyBird.studyPower(SELF_STUDY, NIGHT), 0.9 * 0.8);
        assertPower(nightOwl.studyPower(ATTEND_CLASS, MORNING), 0.9 * 0.8);
        assertPower(nightOwl.studyPower(SELF_STUDY, NIGHT), 0.9 * 1.2);
        assertPower(nightOwl.studyPower(SELF_STUDY, AFTERNOON), 0.9);
    }

    @Test
    void someTraitsOnlyChangeSelfStudy() {
        Student bookworm = focusedStudent(new DayScholar(), new Bookworm(), new ScholarshipHolder());
        Student butterfly = focusedStudent(new DayScholar(), new SocialButterfly(), new ScholarshipHolder());

        assertPower(bookworm.studyPower(SELF_STUDY, AFTERNOON), 0.9 * 1.15);
        assertPower(bookworm.studyPower(ATTEND_CLASS, AFTERNOON), 0.9);
        assertPower(butterfly.studyPower(SELF_STUDY, AFTERNOON), 0.9 * 0.9);
        assertPower(butterfly.studyPower(ATTEND_CLASS, AFTERNOON), 0.9);
    }

    @Test
    void hallAndMessAreGoodPlacesToStudyAtNight() {
        Student hall = focusedStudent(new HallResident(), new CalmMind(), new ScholarshipHolder());
        Student mess = focusedStudent(new MessResident(), new CalmMind(), new ScholarshipHolder());

        assertPower(hall.studyPower(SELF_STUDY, NIGHT), 0.9 * 1.10);
        assertPower(mess.studyPower(SELF_STUDY, NIGHT), 0.9 * 1.05);
        assertPower(hall.studyPower(SELF_STUDY, AFTERNOON), 0.9);
    }

    /** Energy 80 gives 0.9, and stress 30 gives normal focus. */
    private static Student focusedStudent(LivingSituation home, Trait first, Trait second) {
        Student student = new StudentBuilder().name("Rafi").livesIn(home).trait(first).trait(second).build();
        student.change(StatType.STRESS, 12);
        return student;
    }

    /** Full energy, so only the stress makes a difference. */
    private static double powerWithStress(int stress) {
        Student student = new StudentBuilder().name("Rafi").livesIn(new DayScholar())
                .trait(new EarlyBird()).trait(new ScholarshipHolder()).build();
        student.change(StatType.ENERGY, 100);
        student.change(StatType.STRESS, stress - student.get(StatType.STRESS));
        return student.studyPower(SELF_STUDY, AFTERNOON);
    }

    private static void assertPower(double actual, double expected) {
        assertThat(actual).isEqualTo(expected, within(0.001));
    }
}
