package com.semestersurvival.game.course;

/** The five courses of the semester. */
public enum Course {

    // code, name, credits, learning speed, knowledge forgotten per week
    OOP("CSE 201", "Object Oriented Programming", 3.0, 1.00, 2),
    OOP_LAB("CSE 202", "OOP Lab", 1.5, 1.00, 2),
    DATA_STRUCTURES("CSE 203", "Data Structures", 3.0, 0.90, 2),
    DISCRETE_MATH("MAT 205", "Discrete Mathematics", 3.0, 0.85, 3),
    ENGLISH("ENG 101", "English Communication", 3.0, 1.10, 2);

    private final String code;
    private final String title;
    private final double credits;
    private final double learningSpeed;
    private final int forgottenPerWeek;

    Course(String code, String title, double credits, double learningSpeed, int forgottenPerWeek) {
        this.code = code;
        this.title = title;
        this.credits = credits;
        this.learningSpeed = learningSpeed;
        this.forgottenPerWeek = forgottenPerWeek;
    }

    public String code() {
        return code;
    }

    public String title() {
        return title;
    }

    public double credits() {
        return credits;
    }

    /** Above 1.0 is easy to learn, below 1.0 is hard. */
    public double learningSpeed() {
        return learningSpeed;
    }

    /** Knowledge lost in a week when the student doesn't touch this course. */
    public int forgottenPerWeek() {
        return forgottenPerWeek;
    }
}
