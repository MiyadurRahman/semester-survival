package com.semestersurvival.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.semestersurvival.api.GameController.ActionRequest;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.service.GameService;

class GameControllerTest {

    private final GameController controller = new GameController(new GameService());

    @Test
    void studyingChangesTheStudent() {
        int energyBefore = controller.student().energy();

        var result = controller.act(new ActionRequest(ActivityType.SELF_STUDY, Course.OOP));

        assertThat(result.student().energy()).isLessThan(energyBefore);
        assertThat(controller.student().energy()).isEqualTo(result.student().energy());
    }

    @Test
    void aMissingCourseIsTheBrowsersMistake() {
        assertThatThrownBy(() -> controller.act(new ActionRequest(ActivityType.ATTEND_CLASS, null)))
                .isInstanceOfSatisfying(ResponseStatusException.class,
                        e -> assertThat(e.getStatusCode()).isEqualTo(HttpStatus.BAD_REQUEST));
    }
}
