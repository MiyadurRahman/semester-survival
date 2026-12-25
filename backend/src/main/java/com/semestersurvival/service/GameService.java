package com.semestersurvival.service;

import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;

import com.semestersurvival.game.activity.Activity;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.AttendClass;
import com.semestersurvival.game.activity.SelfStudy;
import com.semestersurvival.game.activity.Sleep;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.CalmMind;
import com.semestersurvival.game.student.HallResident;
import com.semestersurvival.game.student.NightOwl;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;
import com.semestersurvival.game.student.StudentBuilder;

/**
 * Connects the website to the game rules: it keeps the student and runs what the player chooses.
 * The rules themselves live in the game package. This class only calls them.
 */
@Service
public class GameService {

    // shortcut: one student shared by every browser, until saving and login exist
    private final Student student = new StudentBuilder()
            .name("Rafi")
            .livesIn(new HallResident())
            .trait(new NightOwl())
            .trait(new CalmMind())
            .build();

    private TimeSlot slot = TimeSlot.MORNING;

    public synchronized StudentView view() {
        List<CourseView> courses = Arrays.stream(Course.values())
                .map(course -> new CourseView(course.name(), course.code(), course.title(),
                        student.progressIn(course).getKnowledge()))
                .toList();

        return new StudentView(student.getName(), slot,
                student.get(StatType.ENERGY), student.get(StatType.STRESS),
                student.get(StatType.HEALTH), student.get(StatType.SOCIAL),
                student.getMoney(), courses);
    }

    /** Does one activity in the current part of the day, then moves the clock on. */
    public synchronized ActionResult act(ActivityType type, Course course) {
        String message = activityFor(type, course).perform(student, slot);
        slot = next(slot);
        return new ActionResult(message, view());
    }

    private static Activity activityFor(ActivityType type, Course course) {
        if (type == null) {
            throw new IllegalArgumentException("Please choose an activity");
        }
        if (type != ActivityType.SLEEP && course == null) {
            throw new IllegalArgumentException("Please choose a course");
        }
        return switch (type) {
            case ATTEND_CLASS -> new AttendClass(course);
            case SELF_STUDY -> new SelfStudy(course);
            case SLEEP -> new Sleep();
            // the other activities live on feat/student and are not connected yet
            default -> throw new IllegalArgumentException("That activity is not open yet");
        };
    }

    private static TimeSlot next(TimeSlot slot) {
        TimeSlot[] slots = TimeSlot.values();
        return slots[(slot.ordinal() + 1) % slots.length];
    }

    /** What the browser sees of the student. */
    public record StudentView(String name, TimeSlot slot, int energy, int stress, int health,
            int social, int money, List<CourseView> courses) {
    }

    /** One course, with how much the student knows of it (0 to 100). */
    public record CourseView(String id, String code, String title, double knowledge) {
    }

    /** The message for the player, and how the student is doing afterwards. */
    public record ActionResult(String message, StudentView student) {
    }
}
