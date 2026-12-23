package com.semestersurvival.game.assessment;

import com.semestersurvival.game.GameRules;

/**
 * An assignment or a lab report. It takes several sessions to finish,
 * and it turns out better when the student works on it rested and calm.
 */
public class Assignment {

    private final String title;
    private double progress;
    private double totalStudyPower;
    private int sessions;

    public Assignment(String title) {
        this.title = title;
    }

    public String getTitle() {
        return title;
    }

    /** One session of work. A tired student gets less done. */
    public void work(double studyPower) {
        progress = Math.min(GameRules.ASSIGNMENT_FINISHED, progress + GameRules.ASSIGNMENT_PROGRESS * studyPower);
        totalStudyPower += studyPower;
        sessions++;
    }

    /** From 0 to 100. Rounded down, so 100 always means finished. */
    public int getProgress() {
        return (int) progress;
    }

    public boolean isFinished() {
        return progress >= GameRules.ASSIGNMENT_FINISHED;
    }

    /** How good the work is, from 0 to 1: the average study power of all sessions. */
    public double getQuality() {
        return sessions == 0 ? 0 : Math.min(1.0, totalStudyPower / sessions);
    }
}
