package com.semestersurvival.game.course;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

import org.junit.jupiter.api.Test;

class CourseProgressTest {

    @Test
    void easyCoursesAreLearnedFasterThanHardOnes() {
        assertThat(new CourseProgress(Course.ENGLISH).learn(10)).isEqualTo(11, within(0.001));
        assertThat(new CourseProgress(Course.DISCRETE_MATH).learn(10)).isEqualTo(8.5, within(0.001));
    }

    @Test
    void knowledgeStopsAt100() {
        CourseProgress oop = new CourseProgress(Course.OOP);
        oop.learn(95);

        double learned = oop.learn(20);

        assertThat(learned).isEqualTo(5, within(0.001));
        assertThat(oop.getKnowledge()).isEqualTo(100);
    }

    @Test
    void aWeekWithoutStudyingMakesYouForget() {
        CourseProgress math = new CourseProgress(Course.DISCRETE_MATH);
        math.learn(20); // 17 knowledge

        math.endWeek();
        assertThat(math.getKnowledge()).as("studied this week").isEqualTo(17, within(0.001));

        math.endWeek();
        assertThat(math.getKnowledge()).as("not touched this week").isEqualTo(14, within(0.001));
    }

    @Test
    void youCannotForgetMoreThanYouKnow() {
        CourseProgress oop = new CourseProgress(Course.OOP);

        oop.endWeek();

        assertThat(oop.getKnowledge()).isZero();
    }

    @Test
    void theSemesterHasFiveCoursesWorth13AndAHalfCredits() {
        double credits = 0;
        for (Course course : Course.values()) {
            credits += course.credits();
        }

        assertThat(Course.values()).hasSize(5);
        assertThat(credits).isEqualTo(13.5);
    }
}
