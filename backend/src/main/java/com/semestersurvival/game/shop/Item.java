package com.semestersurvival.game.shop;

import com.semestersurvival.game.student.Student;

/**
 * Something the shop sells. There are three kinds, and each one behaves differently in the bag:
 * <ul>
 *   <li>{@link Consumable}: food and medicine, gone after one use</li>
 *   <li>{@link Tool}: keeps helping by itself, like a study lamp; it can't be "used"</li>
 *   <li>{@link Clothing}: a shirt to wear; it stays in the bag</li>
 * </ul>
 */
public abstract class Item {

    private final String id;
    private final String name;
    private final String description;
    private final Section section;
    private final int price;

    protected Item(String id, String name, String description, Section section, int price) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.section = section;
        this.price = price;
    }

    /** Uses the item from the bag. Only called when {@link #useLabel()} is not null. */
    public abstract String use(Student student);

    /** The button text in the bag, like "Eat" or "Wear". Null when there is nothing to press. */
    public abstract String useLabel();

    /** Food and medicine are gone after one use. Tools and clothes are kept, so you only buy them once. */
    public abstract boolean isKept();

    /** Called once, when it is bought. A tool starts helping from here. */
    public void bought(Student student) {
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public Section getSection() {
        return section;
    }

    public int getPrice() {
        return price;
    }
}
