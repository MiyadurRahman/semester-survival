package com.semestersurvival.game.activity;

import java.util.Optional;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** An afternoon with the club. It looks good on the CV. */
public class ClubActivity extends Activity {

    public ClubActivity() {
        super(ActivityType.CLUB, GameRules.CLUB_ENERGY, GameRules.CLUB_STRESS);
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (!student.isClubMember()) {
            return Optional.of("You haven't joined a club yet");
        }
        if (slot != TimeSlot.AFTERNOON) {
            return Optional.of("The club only meets in the afternoon");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        student.change(StatType.SOCIAL, scaled(GameRules.CLUB_SOCIAL));
        student.addCvPoint();
        return "Spent the afternoon with the club: +1 CV point";
    }
}
