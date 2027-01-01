package com.semestersurvival.game.shop;

import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.Map;

import com.semestersurvival.game.student.Student;

/** What the student has bought, and how many of each. */
public class Bag {

    private final Map<Item, Integer> items = new LinkedHashMap<>();

    public void add(Item item) {
        items.merge(item, 1, Integer::sum);
    }

    public boolean has(Item item) {
        return items.containsKey(item);
    }

    /** Uses one of this item. Food and medicine are gone after it; tools and clothes stay. */
    public String use(Item item, Student student) {
        if (!has(item)) {
            return "You don't have " + item.getName();
        }
        if (item.useLabel() == null) {
            return item.getName() + " works by itself: you don't need to use it";
        }
        String message = item.use(student);
        if (!item.isKept()) {
            items.computeIfPresent(item, (it, count) -> count > 1 ? count - 1 : null);
        }
        return message;
    }

    /** Every item, with how many there are, in the order they were first bought. */
    public Map<Item, Integer> contents() {
        return Collections.unmodifiableMap(items);
    }
}
