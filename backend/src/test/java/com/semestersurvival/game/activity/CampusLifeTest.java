package com.semestersurvival.game.activity;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.assertj.core.api.Assertions.within;

import java.util.Random;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.assessment.Assignment;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.HallResident;
import com.semestersurvival.game.student.Procrastinator;
import com.semestersurvival.game.student.ScholarshipHolder;
import com.semestersurvival.game.student.SocialButterfly;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.StudentBuilder;
import com.semestersurvival.game.student.Trait;
import com.semestersurvival.game.student.TuitionPro;

/** The activities outside normal classes. A new student has energy 80, stress 20, health 80 and social 30. */
class CampusLifeTest {

    private static final Random LUCKY = alwaysRolls(0.29);
    private static final Random UNLUCKY = alwaysRolls(0.30);

    private final Student student = studentWith(new Procrastinator());

    @Test
    void labTeachesTheLabCourseAndCountsForAttendance() {
        new AttendLab().perform(student, TimeSlot.NOON);

        // study power: 0.9 for energy 80, times 0.9 for being a bit too relaxed
        assertThat(student.progressIn(Course.OOP_LAB).getKnowledge()).isEqualTo(6 * 0.81, within(0.001));
        assertThat(student.progressIn(Course.OOP_LAB).getClassesAttended()).isEqualTo(1);
        assertStats(65, 23, 80, 30);
    }

    @Test
    void groupStudyHelpsTwoCoursesAndFriendships() {
        new GroupStudy(Course.OOP, new Random(1)).perform(student, TimeSlot.AFTERNOON);

        long coursesLearned = 0;
        for (Course course : Course.values()) {
            if (student.progressIn(course).getKnowledge() > 0) {
                coursesLearned++;
            }
        }
        assertThat(student.progressIn(Course.OOP).getKnowledge()).isEqualTo(6 * 0.81, within(0.001));
        assertThat(coursesLearned).isEqualTo(2);
        assertStats(70, 21, 80, 34);
    }

    @Test
    void groupStudyNeedsFriendsAndAnOpenLibrary() {
        GroupStudy groupStudy = new GroupStudy(Course.OOP, new Random(1));
        assertRefused(groupStudy, TimeSlot.NIGHT, "closed at night");

        student.change(StatType.SOCIAL, -10); // exactly 20 is still enough
        assertThat(groupStudy.problem(student, TimeSlot.NOON)).isEmpty();

        student.change(StatType.SOCIAL, -1);
        assertRefused(groupStudy, TimeSlot.NOON, "enough people");
    }

    @Test
    void socialButterflyIsBetterInAGroupThanAlone() {
        Student butterfly = studentWith(new SocialButterfly());

        assertThat(butterfly.studyPower(ActivityType.GROUP_STUDY, TimeSlot.NOON)).isEqualTo(0.81 * 1.2, within(0.001));
        assertThat(butterfly.studyPower(ActivityType.SELF_STUDY, TimeSlot.NOON)).isEqualTo(0.81 * 0.9, within(0.001));
    }

    @Test
    void finishedAssignmentNeedsNoMoreWork() {
        Assignment report = new Assignment("Lab report 1");
        WorkOnAssignment work = new WorkOnAssignment(report);

        assertThat(work.perform(student, TimeSlot.NIGHT)).startsWith("Worked on Lab report 1: ");
        assertStats(68, 25, 80, 30);

        report.work(10);
        assertRefused(work, TimeSlot.NIGHT, "already finished");
    }

    @Test
    void tuitionPaysButOnlyWithAJob() {
        assertRefused(new TuitionSession(), TimeSlot.NIGHT, "don't have a tuition job");

        student.startTuitionJob();
        new TuitionSession().perform(student, TimeSlot.NIGHT);

        assertThat(student.getMoney()).isEqualTo(5600);
        assertStats(65, 24, 80, 30);
    }

    @Test
    void findingATuitionJobTakesLuck() {
        new LookForTuition(UNLUCKY).perform(student, TimeSlot.NOON);
        assertThat(student.hasTuitionJob()).isFalse();

        new LookForTuition(LUCKY).perform(student, TimeSlot.NOON);
        assertThat(student.hasTuitionJob()).isTrue();

        assertRefused(new LookForTuition(LUCKY), TimeSlot.NOON, "already have");
    }

    @Test
    void tuitionProAlreadyHasAJob() {
        assertThat(studentWith(new TuitionPro()).hasTuitionJob()).isTrue();
        assertThat(student.hasTuitionJob()).isFalse();
    }

    @Test
    void addaIsRelaxingAndCostsALittle() {
        new Adda().perform(student, TimeSlot.NIGHT);

        assertStats(77, 8, 80, 38);
        assertThat(student.getMoney()).isEqualTo(4970);
    }

    @Test
    void clubIsForMembersInTheAfternoon() {
        assertRefused(new ClubActivity(), TimeSlot.AFTERNOON, "joined a club");

        student.joinClub();
        assertRefused(new ClubActivity(), TimeSlot.MORNING, "afternoon");

        new ClubActivity().perform(student, TimeSlot.AFTERNOON);
        assertStats(72, 15, 80, 36);
        assertThat(student.getCvPoints()).isEqualTo(1);
    }

    @Test
    void exerciseIsHealthyButNotAtNoonOrNight() {
        assertRefused(new Exercise(), TimeSlot.NOON, "morning or the afternoon");
        assertRefused(new Exercise(), TimeSlot.NIGHT, "morning or the afternoon");

        new Exercise().perform(student, TimeSlot.MORNING);
        assertStats(74, 12, 86, 30);
    }

    @Test
    void scrollingThePhoneIsASmallBreak() {
        new ScrollPhone().perform(student, TimeSlot.NIGHT);

        assertStats(82, 16, 80, 30);
    }

    @Test
    void theDoctorHelpsButIsExpensive() {
        student.change(StatType.HEALTH, -60); // 20

        new VisitDoctor().perform(student, TimeSlot.MORNING);

        assertStats(75, 20, 45, 30);
        assertThat(student.getMoney()).isEqualTo(4600);
    }

    /** A refused activity gives a reason and changes nothing. */
    private void assertRefused(Activity activity, TimeSlot slot, String reason) {
        int energyBefore = student.get(StatType.ENERGY);

        assertThat(activity.problem(student, slot)).hasValueSatisfying(text -> assertThat(text).contains(reason));
        assertThatThrownBy(() -> activity.perform(student, slot))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining(reason);
        assertThat(student.get(StatType.ENERGY)).isEqualTo(energyBefore);
    }

    private void assertStats(int energy, int stress, int health, int social) {
        assertThat(student.get(StatType.ENERGY)).as("energy").isEqualTo(energy);
        assertThat(student.get(StatType.STRESS)).as("stress").isEqualTo(stress);
        assertThat(student.get(StatType.HEALTH)).as("health").isEqualTo(health);
        assertThat(student.get(StatType.SOCIAL)).as("social").isEqualTo(social);
    }

    private static Student studentWith(Trait trait) {
        return new StudentBuilder().name("Rafi").livesIn(new HallResident())
                .trait(trait).trait(new ScholarshipHolder()).build();
    }

    private static Random alwaysRolls(double value) {
        return new Random() {
            @Override
            public double nextDouble() {
                return value;
            }
        };
    }
}
