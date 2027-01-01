package com.semestersurvival.game.shop;

import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.Map;

import com.semestersurvival.game.student.Student;

/** What the student has bought, and how many of each. */
public class Bag {

    private final Map<Item, Integer> items = new LinkedHashMap<>();
    private final Map<Slot, Clothing> worn = new EnumMap<>(Slot.class);

    public void add(Item item) {
        items.merge(item, 1, Integer::sum);
    }

    public boolean has(Item item) {
        return items.containsKey(item);
    }

    /**
     * Uses one of this item. Food and medicine are gone after it; tools stay. Clothes are put on, or taken off
     * if they are already being worn; putting on a new cap takes the old cap off.
     */
    public String use(Item item, Student student) {
        if (!has(item)) {
            return "You don't have " + item.getName();
        }
        if (item.useLabel() == null) {
            return item.getName() + " works by itself: you don't need to use it";
        }
        if (item instanceof Clothing clothing) {
            return wearOrTakeOff(clothing);
        }
        String message = item.use(student);
        if (!item.isKept()) {
            items.computeIfPresent(item, (it, count) -> count > 1 ? count - 1 : null);
        }
        return message;
    }

    private String wearOrTakeOff(Clothing clothing) {
        if (isWorn(clothing)) {
            worn.remove(clothing.getSlot());
            return "You took off the " + clothing.getName();
        }
        worn.put(clothing.getSlot(), clothing);
        return "You put on the " + clothing.getName();
    }

    public boolean isWorn(Item item) {
        return item instanceof Clothing clothing && worn.get(clothing.getSlot()) == clothing;
    }

    /** What the student is wearing now, one thing per place on the body. */
    public Map<Slot, Clothing> worn() {
        return Collections.unmodifiableMap(worn);
    }

    /** Every item, with how many there are, in the order they were first bought. */
    public Map<Item, Integer> contents() {
        return Collections.unmodifiableMap(items);
    }
}
