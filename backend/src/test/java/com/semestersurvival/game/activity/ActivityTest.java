package com.semestersurvival.game.activity;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.HallResident;
import com.semestersurvival.game.student.Procrastinator;
import com.semestersurvival.game.student.ScholarshipHolder;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.StudentBuilder;

class ActivityTest {

    private final Student student = new StudentBuilder()
            .name("Rafi")
            .livesIn(new HallResident())
            .trait(new Procrastinator())
            .trait(new ScholarshipHolder())
            .build();

    /** The "one Tuesday" example from the design document, with the course speeds counted too. */
    @Test
    void aTuesdayOfTwoClassesAndSelfStudy() {
        student.change(StatType.ENERGY, -10); // 70
        student.change(StatType.STRESS, 22);  // 42

        String morning = new AttendClass(Course.ENGLISH).perform(student, TimeSlot.MORNING);
        String noon = new AttendClass(Course.OOP).perform(student, TimeSlot.NOON);
        String afternoon = new SelfStudy(Course.DISCRETE_MATH).perform(student, TimeSlot.AFTERNOON);

        assertThat(morning).isEqualTo("Attended ENG 101: +2.8 knowledge");
        assertThat(noon).isEqualTo("Attended CSE 201: +2.4 knowledge");
        assertThat(afternoon).isEqualTo("Studied MAT 205: +4.5 knowledge");
        assertThat(student.get(StatType.ENERGY)).isEqualTo(38);
        assertThat(student.get(StatType.STRESS)).isEqualTo(50);
    }

    @Test
    void onlyGoingToClassCountsForAttendance() {
        new AttendClass(Course.OOP).perform(student, TimeSlot.MORNING);
        new SelfStudy(Course.OOP).perform(student, TimeSlot.NOON);

        assertThat(student.progressIn(Course.OOP).getClassesAttended()).isEqualTo(1);
        assertThat(student.progressIn(Course.ENGLISH).getClassesAttended()).isZero();
    }

    @Test
    void aRestedStudentLearnsMoreThanATiredOne() {
        new SelfStudy(Course.OOP).perform(student, TimeSlot.AFTERNOON);
        double learnedRested = student.progressIn(Course.OOP).getKnowledge();

        student.change(StatType.ENERGY, -100);
        new SelfStudy(Course.OOP_LAB).perform(student, TimeSlot.AFTERNOON);
        double learnedTired = student.progressIn(Course.OOP_LAB).getKnowledge();

        assertThat(learnedRested).isGreaterThan(learnedTired);
    }

    @Test
    void aNapGivesEnergyAndCalmsYouDown() {
        student.change(StatType.ENERGY, -40); // 40

        new Sleep().perform(student, TimeSlot.AFTERNOON);

        assertThat(student.get(StatType.ENERGY)).isEqualTo(60);
        assertThat(student.get(StatType.STRESS)).isEqualTo(17);
    }

    @Test
    void sleepingTeachesYouNothing() {
        new Sleep().perform(student, TimeSlot.NIGHT);

        for (Course course : Course.values()) {
            assertThat(student.progressIn(course).getKnowledge()).isEqualTo(0, within(0.0));
        }
    }
}
