package com.semestersurvival.game.course;

import com.semestersurvival.game.GameRules;

/** How one student is doing in one course. */
public class CourseProgress {

    private final Course course;
    private double knowledge;
    private int classesAttended;
    private boolean studiedThisWeek;

    public CourseProgress(Course course) {
        this.course = course;
    }

    /** From 0 (knows nothing) to 100 (knows everything). */
    public double getKnowledge() {
        return knowledge;
    }

    public int getClassesAttended() {
        return classesAttended;
    }

    public void countClassAttended() {
        classesAttended++;
    }

    /**
     * Adds knowledge. Hard courses give less for the same effort.
     *
     * @return how much the student really learned
     */
    public double learn(double effort) {
        double before = knowledge;
        knowledge = Math.min(GameRules.HIGHEST_STAT, knowledge + effort * course.learningSpeed());
        studiedThisWeek = true;
        return knowledge - before;
    }

    /** Call this once at the end of each week: a course that wasn't touched is partly forgotten. */
    public void endWeek() {
        if (!studiedThisWeek) {
            knowledge = Math.max(GameRules.LOWEST_STAT, knowledge - course.forgottenPerWeek());
        }
        studiedThisWeek = false;
    }
}
