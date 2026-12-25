package com.semestersurvival.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.service.GameService.ActionResult;
import com.semestersurvival.service.GameService.StudentView;

class GameServiceTest {

    private final GameService game = new GameService();

    @Test
    void rafiStartsTheDayRested() {
        StudentView rafi = game.view();

        assertThat(rafi.name()).isEqualTo("Rafi");
        assertThat(rafi.slot()).isEqualTo(TimeSlot.MORNING);
        assertThat(rafi.energy()).isEqualTo(80);
        assertThat(rafi.stress()).isEqualTo(20);
        assertThat(rafi.money()).isEqualTo(5000);
        assertThat(rafi.courses()).hasSize(Course.values().length);
    }

    @Test
    void selfStudyRunsTheRealRules() {
        ActionResult result = game.act(ActivityType.SELF_STUDY, Course.OOP);

        assertThat(result.message()).startsWith("Studied CSE 201: +");
        assertThat(result.student().energy()).isEqualTo(68);
        assertThat(result.student().stress()).isEqualTo(23); // +4, but Calm Mind takes 20% off
        assertThat(result.student().courses().getFirst().knowledge()).isPositive();
    }

    @Test
    void eachActivityMovesTheClockOn() {
        game.act(ActivityType.ATTEND_CLASS, Course.ENGLISH);
        assertThat(game.view().slot()).isEqualTo(TimeSlot.NOON);

        game.act(ActivityType.SLEEP, null);
        game.act(ActivityType.SLEEP, null);
        game.act(ActivityType.SLEEP, null);
        assertThat(game.view().slot()).isEqualTo(TimeSlot.MORNING);
    }

    @Test
    void aNapGivesEnergyBack() {
        game.act(ActivityType.SELF_STUDY, Course.OOP); // morning: 80 -> 68

        ActionResult nap = game.act(ActivityType.SLEEP, null); // noon nap: +20

        assertThat(nap.message()).isEqualTo("Took a nap: +20 energy");
        assertThat(nap.student().energy()).isEqualTo(88);
    }

    @Test
    void classAndStudyNeedACourse() {
        assertThatThrownBy(() -> game.act(ActivityType.SELF_STUDY, null))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Please choose a course");
        assertThatThrownBy(() -> game.act(null, Course.OOP))
                .isInstanceOf(IllegalArgumentException.class);

        assertThat(game.view().slot()).isEqualTo(TimeSlot.MORNING); // nothing happened
    }
}
