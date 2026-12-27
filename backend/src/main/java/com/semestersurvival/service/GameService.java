package com.semestersurvival.service;

import java.util.Arrays;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.semestersurvival.game.activity.Activity;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.activity.Adda;
import com.semestersurvival.game.activity.AttendClass;
import com.semestersurvival.game.activity.AttendLab;
import com.semestersurvival.game.activity.ClubActivity;
import com.semestersurvival.game.activity.Exercise;
import com.semestersurvival.game.activity.GroupStudy;
import com.semestersurvival.game.activity.LookForTuition;
import com.semestersurvival.game.activity.ScrollPhone;
import com.semestersurvival.game.activity.SelfStudy;
import com.semestersurvival.game.activity.Sleep;
import com.semestersurvival.game.activity.TimeSlot;
import com.semestersurvival.game.activity.TuitionSession;
import com.semestersurvival.game.activity.VisitDoctor;
import com.semestersurvival.game.activity.WorkOnAssignment;
import com.semestersurvival.game.assessment.Assignment;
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

    // shortcut: one assignment for the whole semester, until each course gives out its own
    private final Assignment assignment = new Assignment("OOP assignment");

    private final Random random = new Random();

    private TimeSlot slot = TimeSlot.MORNING;

    /** These activities are about one course, so the player has to pick it. */
    private static final Set<ActivityType> NEED_A_COURSE =
            EnumSet.of(ActivityType.ATTEND_CLASS, ActivityType.SELF_STUDY, ActivityType.GROUP_STUDY);

    public synchronized StudentView view() {
        List<CourseView> courses = Arrays.stream(Course.values())
                .map(course -> new CourseView(course.name(), course.code(), course.title(),
                        student.progressIn(course).getKnowledge()))
                .toList();

        return new StudentView(student.getName(), slot,
                student.get(StatType.ENERGY), student.get(StatType.STRESS),
                student.get(StatType.HEALTH), student.get(StatType.SOCIAL),
                student.getMoney(), courses, blocked());
    }

    /**
     * The activities a game rule says no to right now, with the reason. The browser shows the reason
     * before the player starts the task, so nobody plays a whole quiz for nothing.
     */
    private Map<ActivityType, String> blocked() {
        Map<ActivityType, String> blocked = new EnumMap<>(ActivityType.class);
        for (ActivityType type : ActivityType.values()) {
            if (type == ActivityType.CLUB && !student.isClubMember()) {
                continue; // not blocked: the first visit makes you a member
            }
            // Course.OOP only fills in the blank: no rule depends on which course it is
            activityFor(type, Course.OOP).problem(student, slot).ifPresent(reason -> blocked.put(type, reason));
        }
        return blocked;
    }

    /**
     * Does one activity in the current part of the day, then moves the clock on.
     * If a game rule says no (like "The club only meets in the afternoon"), nothing happens
     * and the clock stays: the reason comes back as the message for the player.
     */
    public synchronized ActionResult act(ActivityType type, Course course) {
        return act(type, course, null);
    }

    /**
     * The same, after the player's task (like the class quiz).
     *
     * @param score how well the task went, from 0 to 1; null means there was no task, which counts as fully done
     */
    public synchronized ActionResult act(ActivityType type, Course course, Double score) {
        // shortcut: the browser works out the score, so a player could cheat it; fine until there are real exams
        double taskScore = score == null ? 1.0 : score;
        if (taskScore < 0 || taskScore > 1) {
            throw new IllegalArgumentException("The task score must be between 0 and 1");
        }
        Activity activity = activityFor(type, course);
        if (type == ActivityType.CLUB) {
            student.joinClub(); // taking part in a club for the first time makes you a member
        }

        Optional<String> problem = activity.problem(student, slot);
        if (problem.isPresent()) {
            return new ActionResult(problem.get(), view());
        }

        String message = activity.perform(student, slot, taskScore);
        slot = next(slot);
        return new ActionResult(message, view());
    }

    private Activity activityFor(ActivityType type, Course course) {
        if (type == null) {
            throw new IllegalArgumentException("Please choose an activity");
        }
        if (NEED_A_COURSE.contains(type) && course == null) {
            throw new IllegalArgumentException("Please choose a course");
        }
        return switch (type) {
            case ATTEND_CLASS -> new AttendClass(course);
            case ATTEND_LAB -> new AttendLab();
            case SELF_STUDY -> new SelfStudy(course);
            case GROUP_STUDY -> new GroupStudy(course, random);
            case ASSIGNMENT -> new WorkOnAssignment(assignment);
            case TUITION -> new TuitionSession();
            case LOOK_FOR_TUITION -> new LookForTuition(random);
            case SLEEP -> new Sleep();
            case ADDA -> new Adda();
            case CLUB -> new ClubActivity();
            case EXERCISE -> new Exercise();
            case SCROLL_PHONE -> new ScrollPhone();
            case VISIT_DOCTOR -> new VisitDoctor();
        };
    }

    private static TimeSlot next(TimeSlot slot) {
        TimeSlot[] slots = TimeSlot.values();
        return slots[(slot.ordinal() + 1) % slots.length];
    }

    /** What the browser sees of the student. */
    public record StudentView(String name, TimeSlot slot, int energy, int stress, int health,
            int social, int money, List<CourseView> courses, Map<ActivityType, String> blocked) {
    }

    /** One course, with how much the student knows of it (0 to 100). */
    public record CourseView(String id, String code, String title, double knowledge) {
    }

    /** The message for the player, and how the student is doing afterwards. */
    public record ActionResult(String message, StudentView student) {
    }
}
