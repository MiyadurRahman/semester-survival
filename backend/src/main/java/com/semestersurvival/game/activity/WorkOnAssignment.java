package com.semestersurvival.game.activity;

import java.util.Optional;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.assessment.Assignment;
import com.semestersurvival.game.student.Student;

/** Working on an assignment or a lab report. */
public class WorkOnAssignment extends Activity {

    private final Assignment assignment;

    public WorkOnAssignment(Assignment assignment) {
        super(ActivityType.ASSIGNMENT, GameRules.ASSIGNMENT_ENERGY, GameRules.ASSIGNMENT_STRESS);
        this.assignment = assignment;
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (assignment.isFinished()) {
            return Optional.of(assignment.getTitle() + " is already finished");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        assignment.work(studyPower);
        return "Worked on " + assignment.getTitle() + ": " + assignment.getProgress() + "% done";
    }
}
