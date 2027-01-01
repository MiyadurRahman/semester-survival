package com.semestersurvival.game.quest;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import java.util.Random;

import org.junit.jupiter.api.Test;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.CalmMind;
import com.semestersurvival.game.student.HallResident;
import com.semestersurvival.game.student.NightOwl;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.StudentBuilder;

class QuestBookTest {

    private final Student student = new StudentBuilder()
            .name("Rafi")
            .livesIn(new HallResident())
            .trait(new NightOwl())
            .trait(new CalmMind())
            .build();

    private final QuestBook quests = new QuestBook(student, new Random(7));

    @Test
    void theStoryStartsWithTheFirstClass() {
        assertThat(quests.getMain().getTitle()).isEqualTo("Attend your first OOP class");
        assertThat(quests.getMain().getPlace()).isEqualTo("Classroom");
        assertThat(quests.getSide()).hasSize(GameRules.SIDE_QUESTS);
    }

    @Test
    void finishingTheMainQuestGivesItsRewardAndTheNextStep() {
        List<String> done = quests.record(ActivityType.ATTEND_CLASS, Course.OOP);

        assertThat(done).contains("Quest complete: Attend your first OOP class (+30 XP)");
        assertThat(student.getExperience()).isGreaterThanOrEqualTo(30);
        assertThat(quests.getMain().getTitle()).isEqualTo("Have tea with your new friends");
    }

    @Test
    void theWrongCourseDoesNotCount() {
        quests.record(ActivityType.ATTEND_CLASS, Course.ENGLISH);

        assertThat(quests.getMain().getTitle()).isEqualTo("Attend your first OOP class");
        assertThat(quests.getMain().getProgress()).isZero();
    }

    @Test
    void thereAreAlwaysTwoSideQuestsAndNoTwoAreTheSame() {
        for (int i = 0; i < 30; i++) {
            for (ActivityType activity : ActivityType.values()) {
                quests.record(activity, Course.OOP);
            }
            assertThat(quests.getSide()).hasSize(GameRules.SIDE_QUESTS);
            List<String> titles = quests.getSide().stream().map(Quest::getTitle).toList();
            assertThat(titles).doesNotHaveDuplicates().doesNotContain(quests.getMain().getTitle());
        }
    }

    @Test
    void afterTheStoryTheQuestsKeepComing() {
        student.startTuitionJob(); // so the tuition steps of the story can be done
        for (int i = 0; i < 10; i++) {
            for (ActivityType activity : ActivityType.values()) {
                quests.record(activity, Course.OOP);
            }
        }
        // All 7 story quests are done by now, and each gave at least 20 XP
        assertThat(student.getLevel()).isGreaterThanOrEqualTo(3);
        assertThat(quests.getMain()).isNotNull();
        assertThat(quests.getMain().isDone()).isFalse();
    }

    @Test
    void aNewLevelIsAnnounced() {
        student.gainExperience(90);

        List<String> done = quests.record(ActivityType.ATTEND_CLASS, Course.OOP);

        assertThat(done).contains("Level up! You are now level 2");
    }

    @Test
    void aStudyQuestNeedsBothTimes() {
        Quest study = new ActivityQuest("Study CSE 203 two times", "Library", Reward.xp(30), 2, Course.DATA_STRUCTURES,
                ActivityType.SELF_STUDY, ActivityType.GROUP_STUDY);

        study.record(ActivityType.SELF_STUDY, Course.DATA_STRUCTURES, student);
        assertThat(study.isDone()).isFalse();
        study.record(ActivityType.GROUP_STUDY, Course.DATA_STRUCTURES, student);
        assertThat(study.isDone()).isTrue();
    }

    @Test
    void theTuitionJobQuestWaitsForARealJob() {
        Quest job = new TuitionJobQuest(Reward.xp(40));

        job.record(ActivityType.LOOK_FOR_TUITION, null, student);
        assertThat(job.isDone()).isFalse();

        student.startTuitionJob();
        job.record(ActivityType.LOOK_FOR_TUITION, null, student);
        assertThat(job.isDone()).isTrue();
    }

    @Test
    void moneyQuestsCountOnlyNewMoney() {
        Quest earn = new EarnMoneyQuest(1000, student, Reward.xp(40));

        student.earn(600);
        earn.record(ActivityType.TUITION, null, student);
        assertThat(earn.getProgress()).isEqualTo(600);

        student.earn(600);
        earn.record(ActivityType.TUITION, null, student);
        assertThat(earn.isDone()).isTrue();
    }

    @Test
    void aRewardGivesEverythingItSays() {
        Reward reward = Reward.xp(40).plusMoney(200).minusStress(10);
        int money = student.getMoney();

        reward.giveTo(student);

        assertThat(reward.describe()).isEqualTo("+40 XP, +Tk 200, -10 stress");
        assertThat(student.getExperience()).isEqualTo(40);
        assertThat(student.getMoney()).isEqualTo(money + 200);
        assertThat(student.get(StatType.STRESS)).isEqualTo(10);
    }
}
