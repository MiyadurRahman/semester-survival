package com.semestersurvival.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.Random;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.service.GameService.ActionResult;
import com.semestersurvival.service.GameService.StudentView;

class GameServiceTest {

    // A fixed seed, so the side quests (and their rewards) are the same on every run
    private final GameService game = new GameService(new Random(7));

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

    @Test
    void everyActivityIsConnected() {
        for (ActivityType type : ActivityType.values()) {
            ActionResult result = new GameService().act(type, Course.OOP);

            assertThat(result.message()).as(type.name()).isNotBlank();
        }
    }

    @Test
    void whenARuleSaysNoNothingHappens() {
        ActionResult result = game.act(ActivityType.TUITION, null);

        assertThat(result.message()).isEqualTo("You don't have a tuition job yet");
        assertThat(result.student().slot()).isEqualTo(TimeSlot.MORNING); // the clock stays
        assertThat(result.student().energy()).isEqualTo(80);
    }

    @Test
    void theStudentSaysWhatIsBlockedBeforeTheTask() {
        var blocked = game.view().blocked();

        assertThat(blocked).containsEntry(ActivityType.TUITION, "You don't have a tuition job yet");
        assertThat(blocked).doesNotContainKey(ActivityType.CLUB); // not a member yet, but the first visit joins
        assertThat(blocked).doesNotContainKey(ActivityType.SELF_STUDY);
    }

    @Test
    void theFirstClubVisitMakesYouAMember() {
        assertThat(game.act(ActivityType.CLUB, null).message()).isEqualTo("The club only meets in the afternoon");

        game.act(ActivityType.SLEEP, null); // morning
        game.act(ActivityType.SLEEP, null); // noon

        assertThat(game.act(ActivityType.CLUB, null).message()).isEqualTo("Spent the afternoon with the club: +1 CV point");
    }

    @Test
    void aBetterQuizScoreTeachesMore() {
        double perfect = new GameService().act(ActivityType.ATTEND_CLASS, Course.OOP, 1.0).student().courses().getFirst().knowledge();
        double zero = new GameService().act(ActivityType.ATTEND_CLASS, Course.OOP, 0.0).student().courses().getFirst().knowledge();

        assertThat(zero).isPositive(); // a bad quiz still teaches a little
        assertThat(zero).isCloseTo(perfect * 0.4, org.assertj.core.data.Offset.offset(0.01));
    }

    @Test
    void aBadTaskGivesASmallerReward() {
        game.act(ActivityType.SELF_STUDY, Course.OOP); // morning: 80 -> 68 energy

        ActionResult nap = game.act(ActivityType.SLEEP, null, 0.0); // noon nap, but a bad task: 40% of +20

        assertThat(nap.message()).isEqualTo("Took a nap: +8 energy");
        assertThat(nap.student().energy()).isEqualTo(76);
    }

    @Test
    void theAssignmentGrowsWithEachSession() {
        assertThat(game.act(ActivityType.ASSIGNMENT, null).message()).matches("Worked on OOP assignment: \\d+% done");
    }

    @Test
    void theBrowserSeesTheQuestsAndTheLevel() {
        StudentView rafi = game.view();

        assertThat(rafi.level()).isEqualTo(1);
        assertThat(rafi.quests()).hasSize(3);
        assertThat(rafi.quests().getFirst().main()).isTrue();
        assertThat(rafi.quests().getFirst().title()).isEqualTo("Attend your first OOP class");
    }

    @Test
    void doingTheQuestFinishesItAndGivesTheNextOne() {
        ActionResult result = game.act(ActivityType.ATTEND_CLASS, Course.OOP);

        assertThat(result.questsDone()).contains("Quest complete: Attend your first OOP class (+30 XP)");
        assertThat(result.student().experience()).isGreaterThanOrEqualTo(30);
        assertThat(result.student().quests().getFirst().title()).isEqualTo("Have tea with your new friends");
    }

    @Test
    void aRefusedActivityFinishesNoQuest() {
        game.act(ActivityType.SLEEP, null);
        game.act(ActivityType.SLEEP, null);
        game.act(ActivityType.SLEEP, null); // now it is night

        ActionResult result = game.act(ActivityType.EXERCISE, null);

        assertThat(result.questsDone()).isEmpty();
    }

    @Test
    void buyingFromTheShopPutsItInTheBagAndUsingItWorks() {
        // Buy the first food on the shelf
        var food = game.shop().sections().getFirst().items().getFirst();

        ActionResult bought = game.buy(food.id());
        assertThat(bought.message()).isEqualTo("Bought " + food.name() + " for Tk " + food.price());
        assertThat(bought.student().money()).isEqualTo(5000 - food.price());
        assertThat(bought.student().bag()).extracting("id").containsExactly(food.id());
        assertThat(bought.student().slot()).isEqualTo(TimeSlot.MORNING); // shopping doesn't move the clock

        ActionResult used = game.use(food.id());
        assertThat(used.message()).startsWith(food.name() + ": ");
        assertThat(used.student().bag()).isEmpty();
    }

    @Test
    void theShopHasFiveSectionsAndADeal() {
        assertThat(game.shop().sections()).extracting("name")
                .containsExactly("Food & drinks", "Stationery & books", "Pharmacy", "Gadgets & clothes",
                        "Caps, glasses & bags");
        assertThat(game.shop().deal()).isNotBlank();
    }

    @Test
    void anItemThatDoesNotExistIsRefused() {
        assertThatThrownBy(() -> game.buy("GOLD_BAR")).isInstanceOf(IllegalArgumentException.class);
    }
}
