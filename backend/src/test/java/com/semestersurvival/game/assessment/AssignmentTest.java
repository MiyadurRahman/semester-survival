package com.semestersurvival.game.assessment;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

import org.junit.jupiter.api.Test;

class AssignmentTest {

    private final Assignment assignment = new Assignment("Assignment 1");

    @Test
    void aRestedStudentFinishesInFourSessions() {
        for (int session = 1; session <= 3; session++) {
            assignment.work(1.0);
        }
        assertThat(assignment.getProgress()).isEqualTo(90);
        assertThat(assignment.isFinished()).isFalse();

        assignment.work(1.0);
        assertThat(assignment.getProgress()).isEqualTo(100);
        assertThat(assignment.isFinished()).isTrue();
    }

    @Test
    void qualityIsTheAverageOfAllSessions() {
        assertThat(assignment.getQuality()).isZero();

        assignment.work(1.0);
        assignment.work(0.5);

        assertThat(assignment.getQuality()).isEqualTo(0.75, within(0.001));
    }

    @Test
    void qualityNeverGoesAboveFullMarks() {
        assignment.work(1.2);

        assertThat(assignment.getQuality()).isEqualTo(1.0);
    }
}
