package com.semestersurvival.api;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.service.GameService;
import com.semestersurvival.service.GameService.ActionResult;
import com.semestersurvival.service.GameService.ShopView;
import com.semestersurvival.service.GameService.StudentView;

/**
 * The game's addresses. The browser asks how the student is doing,
 * and tells the server what the player chose to do.
 */
@RestController
@RequestMapping("/api")
public class GameController {

    private final GameService game;

    public GameController(GameService game) {
        this.game = game;
    }

    @GetMapping("/student")
    public StudentView student() {
        return game.view();
    }

    /**
     * For example {"activity": "ATTEND_CLASS", "course": "OOP", "score": 0.67}. Sleep needs no course.
     * The score (0 to 1) is how well the player did the task, like the class quiz. Without it, it counts as 1.
     */
    @PostMapping("/actions")
    public ActionResult act(@RequestBody ActionRequest request) {
        try {
            return game.act(request.activity(), request.course(), request.score());
        } catch (IllegalArgumentException e) {
            // The player sent something wrong: answer 400, not a server error
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
    }

    @GetMapping("/shop")
    public ShopView shop() {
        return game.shop();
    }

    /** For example {"item": "SINGARA"}. Not enough money is a normal answer; an item that doesn't exist is a 400. */
    @PostMapping("/shop/buy")
    public ActionResult buy(@RequestBody ItemRequest request) {
        try {
            return game.buy(request.item());
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
    }

    @PostMapping("/bag/use")
    public ActionResult use(@RequestBody ItemRequest request) {
        try {
            return game.use(request.item());
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        }
    }

    public record ActionRequest(ActivityType activity, Course course, Double score) {
    }

    public record ItemRequest(String item) {
    }
}
